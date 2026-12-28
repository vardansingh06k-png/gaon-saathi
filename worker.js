// बोले गए सवाल को शब्दों में बदलता है, भाषा खुद पहचानकर (पहले Sarvam, न चले तो Cloudflare Workers AI का Whisper)। बाकी सब फ़ाइलें सीधे 'site' से जाती हैं।
// साफ़ समझ न आए तो (aur) बाकी भाषाएँ मानकर भी सुनी जाती है और (deep) एक भाषा मॉडल सुने हुए शब्दों से मतलब हिंदी की एक लाइन में देता है।
// यहाँ आवाज़ और शब्द कहीं रखे या लिखे नहीं जाते (Sarvam अपने पास 1 दिन तक रख सकता है)। मुफ़्त सीमा ख़त्म हो या गड़बड़ हो तो ऐप ब्राउज़र का माइक इस्तेमाल करता है।
const MODEL="@cf/openai/whisper-large-v3-turbo",MAX=400000;
const OURS=new Set("hi en as bn gu kn ml mr ne pa ta te ur sa".split(" "));// ओड़िया यह मॉडल नहीं जानता
const SOCH="@cf/google/gemma-4-26b-a4b-it",DAKSHIN=["te","kn","ml","ta"],UTTAR=["mr","bn","gu","pa"];
// Whisper को बोलने वाले की भाषा और आम फ़सलों के नाम पहले से बताने पर वह उसी लिपि में कहीं साफ़ सुनता है (भाषा खुद पहचानने में अक्सर ग़लत: कन्नड़ को तमिल, बांग्ला को हिंदी)
const SUCHI={
hi:"मंडी भाव: गेहूँ, धान, आलू, प्याज, सरसों, गुड़, अरहर, लौकी, चना, अदरक, बैंगन, लहसुन।",
mr:"बाजारभाव: कांदा, बटाटा, सोयाबीन, तूर, केळी, द्राक्षे, कापूस, गूळ, आले, लसूण, वांगी, गहू.",
bn:"বাজার দর: ধান, আলু, পেঁয়াজ, পাট, আদা, রসুন, বেগুন, পটল, সরষে, কলা, গম, টমেটো।",
as:"বজাৰ দাম: আলু, পিয়াজ, আদা, অমিতা, ৰঙালাও, ভেণ্ডি, ধান, কল।",
kn:"ಮಾರುಕಟ್ಟೆ ಬೆಲೆ: ಈರುಳ್ಳಿ, ಟೊಮೆಟೊ, ಅಡಿಕೆ, ಶುಂಠಿ, ರಾಗಿ, ಭತ್ತ, ಆಲೂಗಡ್ಡೆ, ಬಾಳೆ.",
ne:"बजार भाउ: आलु, अदुवा, गोलभेडा, बन्दा, काउली, धान, मकै, प्याज, लसुन, अलैंची, केरा, मुला।",
pa:"ਮੰਡੀ ਭਾਅ: ਕਣਕ, ਝੋਨਾ, ਨਰਮਾ, ਆਲੂ, ਪਿਆਜ਼, ਮੱਕੀ, ਸਰ੍ਹੋਂ, ਗੰਨਾ।",
ml:"വിപണി വില: തേങ്ങ, കുരുമുളക്, വാഴപ്പഴം, ഇഞ്ചി, റബ്ബർ, നെല്ല്.",
te:"మార్కెట్ ధర: మిర్చి, ఉల్లి, పత్తి, టమాటా, వరి, పసుపు, అల్లం, అరటి.",
ta:"சந்தை விலை: தக்காளி, வெங்காயம், வாழைப்பழம், மஞ்சள், பூண்டு, தேங்காய், நெல்.",
gu:"બજાર ભાવ: કપાસ, મગફળી, ડુંગળી, બટાકા, લસણ, લીંબુ, કેળા, ઘઉં.",
ur:"منڈی بھاؤ: گندم، دھان، آلو، پیاز، ٹماٹر، بینگن، سیب، اخروٹ، مسور۔",
en:"Mandi price: wheat, paddy, potato, onion, tomato, lemon, brinjal, banana."};
// साफ़ न सुनाई दे तो Whisper कभी यही सूची या एक ही अक्षर दोहराता है: वह जवाब नहीं गिना जाता
const saaf=(x,l)=>{const y=x.replace(/(.{1,12}?)\1{4,}/gu,"$1").trim();return(SUCHI[l]||"").split(/: |[,،] ?|[.।۔]/).slice(1).filter(c=>c&&y.includes(c)).length>2?"":y};
const KAAM=`You repair noisy speech-to-text from Indian villagers. They speak any Indian language (Hindi, Marathi, Bengali, Gujarati, Punjabi, Kannada, Telugu, Tamil, Malayalam, Nepali, Urdu, Odia, Assamese) or English. You get transcripts of the SAME short recording, often in the wrong script (Kannada, Telugu or Malayalam in Tamil letters, Nepali in Gujarati letters), written by sound with wrong or wrongly split letters. Each transcript assumed a different language, so usually one is much better than the others: trust the one that reads as a sensible sentence in its own language, most of all when it is the language of the selected state. Read them aloud, find the language that makes sense, and work out what was said.
The app only answers (1) mandi price of a crop in a place, (2) government welfare schemes.
Reply with ONE short line in Hindi (Devanagari) and nothing else:
- price: "<जगह> में <फ़सल> का भाव" (leave out the place or crop if not said)
- scheme: "<विषय या योजना का नाम> योजना", subject in plain Hindi: विधवा पेंशन, बुढ़ापा पेंशन, विकलांग, शौचालय, घर, शादी, बेटी, बेटी की शादी, महिला, छात्रवृत्ति, फ़सल बीमा, किसान क्रेडिट कार्ड, आयुष्मान भारत, गर्भवती, रोज़गार, राशन, गैस, or the scheme's own name. Say शादी only if marriage was mentioned; "scholarship for my daughter" is छात्रवृत्ति
- anything else (greeting, weather, song, chat): "नहीं"
You also get two lists made by a program that compared sounds: "Hindi name (its name in some Indian language ~ the piece of the transcript it resembles)", closest first, ✓ marks a very close match; places also show their state. For a price question choose the crop and the place from these lists and copy the Hindi name without the bracket. Prefer the first ones, a longer matching piece, and the piece that stands where a crop or a place belongs in the sentence; two choices cannot use the same piece. The place is usually in the state where the spoken language is used. When several places fit about equally, take one in the selected state, if one is given. A place in a far state where neither the spoken language nor the selected state fits is almost always wrong: leave the place out instead. Lower entries are often chance matches with filler words: skip those. Use a name outside the lists only if the transcript says it clearly, never one that sounds different. If only a crop or only a place can be made out, give just that one. If it is not a price question, ignore the lists.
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
// Sarvam (saaras:v4) 22 भारतीय भाषाएँ आधे सेकंड में साफ़ लिखता है और भाषा भी बताता है। key Cloudflare के Secret SARVAM_KEY में है।
// key न हो, पैसे ख़त्म हों (402), गड़बड़ हो या 1.5 सेकंड में जवाब न आए तो null, और Whisper सुनता है
async function sarvam(b,type,key){
 try{
  const f=new FormData(),t=type.split(";")[0]||"audio/webm";
  f.append("file",new Blob([b],{type:t}),"a."+(t.split("/")[1]||"webm"));f.append("model","saaras:v4");f.append("language_code","unknown");
  const r=await fetch("https://api.sarvam.ai/speech-to-text",{method:"POST",headers:{"api-subscription-key":key},body:f,signal:AbortSignal.timeout(1500)});
  if(!r.ok)return null;
  const x=await r.json();return{text:[(x.transcript||"").trim()].filter(Boolean),lc:(x.language_code||"").split("-")[0].replace(/^od$/,"or")};
 }catch{return null}
}
const no=status=>new Response(null,{status});
export default {
 async fetch(req,env,ctx){
  const u=new URL(req.url);
  if(u.pathname!=="/suno")return env.ASSETS.fetch(req);
  if(req.method!=="POST")return no(405);
  if(req.headers.get("origin")!==u.origin)return no(403);
  if(env.LIMIT&&!(await env.LIMIT.limit({key:req.headers.get("cf-connecting-ip")||"x"})).success)return no(429);
  if(+req.headers.get("content-length")>MAX)return no(413);
  const b=new Uint8Array(await req.arrayBuffer());
  if(!b.length||b.length>MAX)return no(413);
  let raw="";for(let i=0;i<b.length;i+=8192)raw+=String.fromCharCode(...b.subarray(i,i+8192));
  const audio=btoa(raw),run=language=>env.AI.run(MODEL,{audio,task:"transcribe",...(language&&{language,initial_prompt:SUCHI[language],condition_on_previous_text:false})});
  const sab=async(langs,ms=RUKO,mila)=>(await within(langs.map(l=>{const j=ms>RUKO?tez(()=>run(l),1500):run(l);if(mila)j.then(x=>mila(saaf((x.text||"").trim(),l)),()=>{});return j}),ms)).map((x,i)=>saaf(x,langs[i]));
  const json=text=>Response.json({text},{headers:{"cache-control":"no-store"}}),deep=u.searchParams.get("deep");
  // ओड़िया Whisper नहीं जानता, बांग्ला सबसे पास है
  const chuni=[...new Set([u.searchParams.get("lang"),u.searchParams.get("own")].map(l=>l==="or"?"bn":l))].filter(l=>OURS.has(l)&&SUCHI[l]);
  try{
   // aur: हिंदी या अंग्रेज़ी चुनी है पर बोली कोई और भाषा गई: बाकी भाषाएँ मानकर सुनना, लिपि से उत्तर या दक्षिण
   const aur=u.searchParams.get("aur");
   if(aur!==null)return json([...new Set((await sab((/[\u0b80-\u0d7f]/.test(aur)?DAKSHIN:UTTAR).filter(l=>!chuni.includes(l)))).filter(Boolean))]);
   if(deep){
    const got=(u.searchParams.get("heard")||"").split("\n").slice(0,6).map(x=>x.trim().slice(0,200)).filter(Boolean);
    if(!got.length)return no(503);
    // app.js (milte) की सूचियाँ: मिलती आवाज़ वाली फ़सलें और जगहें
    const list=k=>(u.searchParams.get(k)||"").replace(/\s+/g," ").slice(0,900),crops=list("crops"),places=list("places"),rajya=list("rajya").slice(0,60);
    const near=(rajya&&"\nSelected state: "+rajya)+(crops&&"\nCrops by sound: "+crops)+(places&&"\nPlaces by sound: "+places);
    const a=await tez(()=>env.AI.run(SOCH,{messages:[{role:"system",content:KAAM},{role:"user",content:"Transcripts:\n"+[...new Set(got)].join("\n")+near}],max_tokens:60,temperature:0,chat_template_kwargs:{enable_thinking:false}}),2500);
    const line=String(a.response??a.choices?.[0]?.message?.content??"").trim().split("\n")[0].replace(/["*✓]|\s*\([^)]*\)/g,"").slice(0,120);
    if(!line)return no(503);
    return json(/^नहीं/.test(line)?[]:[line]);
   }
   // भाषा खुद पहचानकर, और साथ ही चुनी हुई भाषा और राज्य की भाषा मानकर भी; ऐप वह चुनता है जिसमें फ़सल, जगह या योजना मिले
   const poora=async mila=>{
    const jaldi=sab(chuni,4000,mila),r=await tez(()=>run(),1500),i=r.transcription_info||{},khud=(r.text||"").trim();
    if(!khud)return[];
    mila?.(khud);
    const got=await jaldi,text=OURS.has(i.language)&&i.language_probability>=.7?[khud,...got]:[...got,khud];
    return[...new Set(text.filter(Boolean))];
   };
   if(!u.searchParams.has("dhara"))return json(await poora());// पहले से खुले पुराने पेज
   // dhara: हर अंदाज़ा आते ही एक लाइन {"ek":…} में जाता है, ताकि साफ़ मिले तो ऐप बाकी का इंतज़ार न करे; आख़िर में पूरी सूची {"text":[…]}
   const s=env.SARVAM_KEY&&await sarvam(b,req.headers.get("content-type")||"",env.SARVAM_KEY);
   if(s)return Response.json(s,{headers:{"cache-control":"no-store"}});
   const {readable,writable}=new TransformStream(),w=writable.getWriter(),enc=new TextEncoder(),line=o=>w.write(enc.encode(JSON.stringify(o)+"\n")).catch(()=>{});
   ctx.waitUntil(poora(x=>{if(x)line({ek:x})}).then(text=>line({text}),()=>line({fail:1})).then(()=>w.close()).catch(()=>{}));
   return new Response(readable,{headers:{"content-type":"application/x-ndjson","cache-control":"no-store"}});
  }catch{return no(503)}
 }
};
