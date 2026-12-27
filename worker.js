// बोले गए सवाल को शब्दों में बदलता है, भाषा खुद पहचानकर (Cloudflare Workers AI, Whisper)। बाकी सब फ़ाइलें सीधे 'site' से जाती हैं।
// साफ़ समझ न आए (deep) तो आवाज़ हर भाषा मानकर सुनी जाती है और एक भाषा मॉडल मतलब हिंदी की एक लाइन में देता है।
// आवाज़ और शब्द कहीं रखे या लिखे नहीं जाते। मुफ़्त सीमा ख़त्म हो या गड़बड़ हो तो ऐप ब्राउज़र का माइक इस्तेमाल करता है।
const MODEL="@cf/openai/whisper-large-v3-turbo",MAX=400000;
const OURS=new Set("hi en as bn gu kn ml mr ne pa ta te ur sa".split(" "));// ओड़िया यह मॉडल नहीं जानता
const SOCH="@cf/google/gemma-4-26b-a4b-it",BHASHA=["mr","te","ml"];
const KAAM=`You repair noisy speech-to-text from Indian villagers. They speak any Indian language (Hindi, Marathi, Bengali, Gujarati, Punjabi, Kannada, Telugu, Tamil, Malayalam, Nepali, Urdu, Odia, Assamese) or English. You get transcripts of the SAME short recording, often in the wrong script (Kannada, Telugu or Malayalam in Tamil letters, Nepali in Gujarati letters), written by sound with wrong or wrongly split letters. Read them aloud, find the language that makes sense, and work out what was said.
The app only answers (1) mandi price of a crop in a place, (2) government welfare schemes.
Reply with ONE short line in Hindi (Devanagari) and nothing else:
- price: "<जगह> में <फ़सल> का भाव" (leave out the place or crop if not said)
- scheme: "<विषय या योजना का नाम> योजना", subject in plain Hindi: विधवा पेंशन, बुढ़ापा पेंशन, विकलांग, शौचालय, घर, शादी, बेटी, बेटी की शादी, महिला, छात्रवृत्ति, फ़सल बीमा, किसान क्रेडिट कार्ड, आयुष्मान भारत, गर्भवती, रोज़गार, राशन, गैस, or the scheme's own name. Say शादी only if marriage was mentioned; "scholarship for my daughter" is छात्रवृत्ति
- anything else (greeting, weather, song, chat): "नहीं"
You also get two lists made by a program that compared sounds: "Hindi name (its name in some Indian language ~ the piece of the transcript it resembles)", closest first; places also show their state. For a price question choose the crop and the place from these lists and copy the Hindi name without the bracket. Prefer the first ones, a longer matching piece, and the piece that stands where a crop or a place belongs in the sentence; two choices cannot use the same piece. The place is usually in the state where the spoken language is used. When several places fit about equally, take one in the selected state, if one is given. A place in a far state where neither the spoken language nor the selected state fits is almost always wrong: leave the place out instead. Lower entries are often chance matches with filler words: skip those. Use a name outside the lists only if the transcript says it clearly, never one that sounds different. If only a crop or only a place can be made out, give just that one. If it is not a price question, ignore the lists.
Price words: भाव दाम रेट दर धर विलै विला बेले मूल्य भाउ. Place endings (त, ते, ला, मा, मां, लो, इल्, अल्लि, दल्लि, र, य) are not part of the name.
Scheme words: disabled विकलांग = प्रतिबन्धी अपंग. old age बुढ़ापा = बयस्क वृद्ध. house घर = इल्लु वीडु मने. toilet शौचालय, also misheard as "शहु चालय". daughter बेटी = धी/तीया मेये/मेदेर मगळु कूतुरु.
Never add a crop, place or subject that was not said.`;
// Whisper कभी एक सेकंड लेता है, कभी चार-पाँच। देर हो तो वही काम दूसरी बार भी शुरू होता है और जो पहले आए वह चलता है
const tez=(kaam,ms)=>new Promise((ok,fail)=>{
 let left=1;const go=()=>kaam().then(x=>{clearTimeout(late);ok(x)},e=>{if(!--left){clearTimeout(late);fail(e)}});
 const late=setTimeout(()=>{left++;go()},ms);go();
});
// ग़लत भाषा मानकर सुनने में Whisper 5-10 सेकंड अटकता है (सही भाषा में नहीं): RUKO तक जो आ गया वही लिया जाता है
const RUKO=2500,within=(jobs,ms)=>Promise.all(jobs.map(j=>Promise.race([j.then(x=>(x?.text||"").trim(),()=>""),new Promise(ok=>setTimeout(ok,ms,""))])));
const no=status=>new Response(null,{status});
export default {
 async fetch(req,env){
  const u=new URL(req.url);
  if(u.pathname!=="/suno")return env.ASSETS.fetch(req);
  if(req.method!=="POST")return no(405);
  if(req.headers.get("origin")!==u.origin)return no(403);
  if(env.LIMIT&&!(await env.LIMIT.limit({key:req.headers.get("cf-connecting-ip")||"x"})).success)return no(429);
  if(+req.headers.get("content-length")>MAX)return no(413);
  const b=new Uint8Array(await req.arrayBuffer());
  if(!b.length||b.length>MAX)return no(413);
  let s="";for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));
  const audio=btoa(s),run=language=>env.AI.run(MODEL,{audio,task:"transcribe",...(language&&{language})});
  const json=text=>Response.json({text},{headers:{"cache-control":"no-store"}}),deep=u.searchParams.get("deep");
  try{
   if(deep){
    const got=[...(u.searchParams.get("heard")||"").split("\n").slice(0,3).map(x=>x.trim()),...await within(BHASHA.map(run),RUKO)].filter(Boolean).map(x=>x.slice(0,200));
    if(!got.length)return no(503);
    // app.js (milte) की सूचियाँ: मिलती आवाज़ वाली फ़सलें और जगहें
    const list=k=>(u.searchParams.get(k)||"").replace(/\s+/g," ").slice(0,900),crops=list("crops"),places=list("places"),rajya=list("rajya").slice(0,60);
    const near=(rajya&&"\nSelected state: "+rajya)+(crops&&"\nCrops by sound: "+crops)+(places&&"\nPlaces by sound: "+places);
    const a=await tez(()=>env.AI.run(SOCH,{messages:[{role:"system",content:KAAM},{role:"user",content:"Transcripts:\n"+[...new Set(got)].join("\n")+near}],max_tokens:60,temperature:0,chat_template_kwargs:{enable_thinking:false}}),2500);
    const line=String(a.response??a.choices?.[0]?.message?.content??"").trim().split("\n")[0].replace(/["*]|\s*\([^)]*\)/g,"").slice(0,120);
    if(!line)return no(503);
    return json(/^नहीं/.test(line)?[]:[line]);
   }
   const r=await tez(run,1500),i=r.transcription_info||{},known=OURS.has(i.language),text=[(r.text||"").trim()];
   // पक्का न हो तो चुनी हुई भाषा और राज्य की भाषा मानकर भी; ऐप वह चुनता है जिसमें फ़सल, जगह या योजना मिले
   if(text[0]&&(!known||i.language_probability<.7)){
    const more=[...new Set([u.searchParams.get("lang"),u.searchParams.get("own")])].filter(l=>OURS.has(l)&&l!==i.language);
    const got=await within(more.map(run),RUKO);
    text[known?"push":"unshift"](...got);
   }
   return json([...new Set(text.filter(Boolean))]);
  }catch{return no(503)}
 }
};
