// बोले गए सवाल को शब्दों में बदलता है, भाषा खुद पहचानकर (Cloudflare Workers AI, Whisper)। बाकी सब फ़ाइलें सीधे 'site' से जाती हैं।
// आवाज़ और शब्द कहीं रखे या लिखे नहीं जाते। मुफ़्त सीमा ख़त्म हो या गड़बड़ हो तो ऐप ब्राउज़र का माइक इस्तेमाल करता है।
const MODEL="@cf/openai/whisper-large-v3-turbo",MAX=400000;
const OURS=new Set("hi en as bn gu kn ml mr ne pa ta te ur sa".split(" "));// ओड़िया यह मॉडल नहीं जानता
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
  try{
   const r=await run(),i=r.transcription_info||{},known=OURS.has(i.language),text=[(r.text||"").trim()];
   // पक्का न हो तो चुनी हुई भाषा और राज्य की भाषा मानकर भी; ऐप वह चुनता है जिसमें फ़सल, जगह या योजना मिले
   if(text[0]&&(!known||i.language_probability<.7)){
    const more=[...new Set([u.searchParams.get("lang"),u.searchParams.get("own")])].filter(l=>OURS.has(l)&&l!==i.language);
    const got=(await Promise.allSettled(more.map(run))).map(x=>x.value&&(x.value.text||"").trim());
    text[known?"push":"unshift"](...got);
   }
   return Response.json({text:[...new Set(text.filter(Boolean))]},{headers:{"cache-control":"no-store"}});
  }catch{return no(503)}
 }
};
