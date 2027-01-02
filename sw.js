// बिना इंटरनेट भी चलाने के लिए: पहले इंटरनेट से, न मिले तो फ़ोन में रखी पिछली कॉपी।
// इसलिए नया बदलाव तुरंत दिखता है और कोई संस्करण संख्या बदलनी नहीं पड़ती।
const BOX="gaon-saathi",CORE=["./","gaon-saathi.html","app.js","mausam.js","data/zile.js","anuvaad.js","scene.js","lang/bol.js","lang/lipi.js","lang/khoj.js","data/aur.js","data/msp.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 const q=e.request;
 if(q.method!=="GET"||!q.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open(BOX);
  try{
   const r=await fetch(q);
   if(r.ok&&!r.redirected)e.waitUntil(c.put(q,r.clone()).catch(()=>{}));
   return r;
  }catch(x){
   const old=await c.match(q,{ignoreSearch:true})||q.mode==="navigate"&&(await c.match("gaon-saathi.html")||await c.match("./"));
   if(old)return old;throw x;
  }
 })());
});
