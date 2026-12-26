// जो हिस्सा हमारी फ़ाइलों में चुनी हुई भाषा में नहीं है (सिर्फ़ अंग्रेज़ी में है), उसे इंटरनेट होने पर Google Translate का वेबसाइट टूल बदलता है।
// टूल के न खुलने पर अंग्रेज़ी ही दिखती है और ऐप पहले जैसा चलता है।
(()=>{
const TOOL="https://translate.google.com/translate_a/element.js?cb=gsAnuvaad",NO="notranslate";
const lang=()=>document.getElementById("lang").value;
// अंग्रेज़ी शब्द: दो या ज़्यादा अक्षर लगातार
const ENG=/[A-Za-z]{2}/,OWN=/[\u0600-\u06ff\u0900-\u0d7f]/;
const SKIP="script,style,svg,canvas,input,textarea,.skiptranslate,#lang,.goog-te-gadget";
// हमारी भाषा के लेख में या अनुवाद के बाद बचे छोटे अंग्रेज़ी शब्द: उन्हें उसी लिपि में लिख देते हैं
const count=(s,r)=>(s.match(r)||[]).length;
const mostlyOwn=s=>count(s,/[\u0600-\u06ff\u0900-\u0d7f]/g)>count(s,/[A-Za-z]/g);
const few=s=>s.trim().split(/\s+/).length<4;
const write=s=>akshar(s,lang());
function finish(root){
 if(lang()==="en"||!/translated-/.test(document.documentElement.className))return;
 for(const f of root.querySelectorAll("font")){if(f.closest(SKIP))continue;for(const n of f.childNodes)if(n.nodeType===3&&/[A-Za-z]/.test(n.data)&&(OWN.test(n.data)||few(n.data)||OWN.test(f.parentElement.closest("p,h3,h4,summary,span")?.textContent||""))){const x=write(n.data);if(x!==n.data)n.data=x}}
}
// जिस हिस्से में अंग्रेज़ी नहीं, उस पर टूल हाथ न लगाए: वह पहले से सही भाषा में है
function mark(root){
 if(root.nodeType!==1||root.closest(SKIP)||root.closest("font"))return;
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),texts=[];
 while(walk.nextNode())texts.push(walk.currentNode);
 for(const n of texts){
  const p=n.parentElement;
  if(!n.data.trim()||!p||p.closest(SKIP+",font"))continue;
  if(lang()!=="en"&&p.tagName!=="OPTION"&&/[A-Za-z]/.test(n.data)&&mostlyOwn(n.data)){const x=write(n.data);if(x!==n.data)n.data=x}
  if(!ENG.test(n.data)){if(p.childElementCount===0)p.classList.add(NO);continue}
  // "गेहूँ · Lokwan": सिर्फ़ अंग्रेज़ी टुकड़ा अलग करते हैं
  const bits=n.data.split(/( · |: |, | (?=[\u0600-\u06ff\u0900-\u0d7f]+$))/).filter(Boolean);
  if(bits.length>1&&OWN.test(n.data)&&p.tagName!=="OPTION")n.replaceWith(...bits.map(x=>{const e=document.createElement("span");e.textContent=x;if(!ENG.test(x))e.className=NO;return e}));
 }
}
let asked=false,ready=false;
const needed=()=>{if(lang()==="en")return false;if(document.querySelector("#list [lang=en]"))return true;for(const m of document.querySelectorAll("main,footer")){const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(ENG.test(n.data)&&!p.closest(SKIP+",[translate=no]")&&(p.offsetParent||p.tagName==="OPTION"))return true}}return false};
function pick(){
 const c=document.querySelector(".goog-te-combo");
 if(!c||c.value===lang())return;
 // टूल अंग्रेज़ी पर लौटाना नहीं जानता, इसलिए पेज दोबारा खुलता है; चुना हुआ टैब याद रहता है
 if(lang()==="en"){if(c.value){forget();try{sessionStorage.setItem("tab",document.querySelector("nav [aria-pressed=true]").dataset.tab)}catch{}location.reload()}return}
 c.value=lang();c.dispatchEvent(new Event("change"));
}
// टूल अपनी पिछली भाषा कुकी में रखता है; भाषा ऐप तय करता है, इसलिए हर बार मिटाते हैं
function forget(){const h=location.hostname;for(const d of ["",h,"."+h])document.cookie="googtrans=;path=/;max-age=0"+(d?";domain="+d:"")}
window.gsAnuvaad=()=>{
 new google.translate.TranslateElement({pageLanguage:"en",autoDisplay:false},"anuvaad");ready=true;
 let n=0;const wait=setInterval(()=>{if(document.querySelector(".goog-te-combo option")||++n>40){clearInterval(wait);pick();lists()}},250);
};
function run(){
 if(!needed()&&!ready)return;
 if(ready)return pick();
 if(asked||!navigator.onLine)return;
 asked=true;const s=document.createElement("script");s.src=TOOL;s.onerror=()=>{s.remove();asked=false};document.head.append(s);
}
// टूल सूची (select) के नाम नहीं बदलता: वही नाम पारदर्शी परत में रखते हैं और बदलने पर सूची में लिखते हैं
const known={};window.gsWord=n=>known[lang()]?.[n];let layer=null,look=0;
function lists(){
 const c=lang(),done=known[c]??={};
 const left=c==="en"?[]:[...document.querySelectorAll("main option")].filter(o=>{const w=o.textContent;if(done[w]){o.textContent=done[w];return false}return ENG.test(w)});
 layer?.remove();layer=null;clearInterval(look);
 if(!ready||!left.length)return;
 layer=document.createElement("div");layer.setAttribute("aria-hidden","true");
 layer.style.cssText="position:fixed;inset:0;opacity:0;pointer-events:none;overflow:hidden;font-size:4px;line-height:1.2;z-index:-1";
 const names=[...new Set(left.map(o=>o.textContent))];
 for(const n of names){const p=document.createElement("div");p.style.cssText="display:inline-block;margin:0 2px";p.textContent=n;p.dataset.en=n;layer.append(p)}
 document.body.append(layer);
 let n=0;look=setInterval(()=>{
  const mine=layer;if(!mine||lang()!==c)return clearInterval(look);
  for(const p of [...mine.children]){const x=p.textContent.trim();if(x!==p.dataset.en&&p.querySelector("font")){done[p.dataset.en]=write(x);p.remove()}}
  for(const o of document.querySelectorAll("main option"))if(done[o.textContent])o.textContent=done[o.textContent];
  if(!mine.children.length||++n>30){clearInterval(look);mine.remove();if(layer===mine)layer=null}
 },500);
}
// "सुनें" से पहले: टूल सिर्फ़ सामने का हिस्सा बदलता है, इसलिए नीचे के बिना बदले लेख की नक़ल पारदर्शी परत में सामने रखते हैं और बदला लेख वापस लिखते हैं
window.gsPoora=async nodes=>{
 const c=lang(),left=[...nodes].filter(e=>!e.querySelector("font")&&!OWN.test(e.textContent)&&/[A-Za-z]{3}/.test(e.textContent)&&!/^(https?:|www\.)\S+$/.test(e.textContent.trim()));
 if(c==="en"||!left.length||!navigator.onLine||!/translated-/.test(document.documentElement.className))return;
 // iPhone देर से शुरू हुई आवाज़ रोक देता है, इसलिए दबाते ही एक खाली आवाज़
 try{speechSynthesis.speak(new SpeechSynthesisUtterance(" "))}catch{}
 const box=document.createElement("div");box.setAttribute("aria-hidden","true");
 box.style.cssText="position:fixed;inset:0;opacity:0;pointer-events:none;overflow:hidden;font-size:3px;line-height:1.1;z-index:-1";
 const pairs=left.map(e=>{const p=document.createElement("div");p.textContent=e.textContent;box.append(p);return[e,p]});
 document.body.append(box);
 for(let n=0;n<16&&lang()===c&&pairs.some(([,p])=>!p.querySelector("font"));n++)await new Promise(ok=>setTimeout(ok,250));
 if(lang()===c)for(const [e,p] of pairs)if(p.querySelector("font")&&!e.querySelector("font")){const f=document.createElement("font");f.textContent=p.textContent;e.replaceChildren(f)}
 box.remove();
};
// अनुवाद आते ही बचे शब्द भी
let soon;
new MutationObserver(()=>{clearTimeout(soon);soon=setTimeout(()=>finish(document.body),150)}).observe(document.body,{childList:true,subtree:true,characterData:true});
let timer;
new MutationObserver(list=>{for(const m of list)for(const n of m.addedNodes)mark(n);clearTimeout(timer);timer=setTimeout(()=>{run();lists()},300)}).observe(document.querySelector("main"),{childList:true,subtree:true});
document.getElementById("lang").addEventListener("change",()=>setTimeout(()=>{mark(document.body);run();lists()},300));
addEventListener("online",run);
forget();mark(document.body);run();
try{const tab=sessionStorage.getItem("tab");if(tab){sessionStorage.removeItem("tab");show(tab)}}catch{/* कुछ फ़ोन याद रखने नहीं देते */}
})();
