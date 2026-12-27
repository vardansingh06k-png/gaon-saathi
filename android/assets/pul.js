// WebView में बोलने (speechSynthesis) और सुनने (SpeechRecognition) की सुविधा नहीं होती।
// यह फ़ोन की अपनी सेवाओं को उसी नाम से जोड़ता है, इसलिए वेबसाइट की app.js बिना बदले चलती है।
(()=>{
 const P=window.GSPhone;if(!P||window.gsPul)return;
 const put=(k,v)=>Object.defineProperty(window,k,{value:v,configurable:true,writable:true});
 // ---- बोलना ----
 let n=0,langs=JSON.parse(P.voices());const live=new Map();
 const fire=(u,k,x)=>{const f=u["on"+k];if(f)try{f.call(u,{type:k,utterance:u,...x})}catch(e){setTimeout(()=>{throw e})}};
 class Utterance{constructor(t=""){this.text=String(t);this.lang="";this.voice=null;this.rate=this.pitch=this.volume=1;this.onstart=this.onend=this.onerror=null}}
 put("SpeechSynthesisUtterance",Utterance);
 put("speechSynthesis",{
  get speaking(){return live.size>0},get pending(){return live.size>1},paused:false,onvoiceschanged:null,
  getVoices:()=>langs.map(l=>({lang:l,name:l,voiceURI:l,localService:true,default:false})),
  speak(u){const id="u"+ ++n;live.set(id,u);P.speak(id,u.text,(u.voice&&u.voice.lang)||u.lang||"",+u.rate||1)},
  cancel(){const all=[...live.values()];live.clear();P.hush();setTimeout(()=>all.forEach(u=>fire(u,"error",{error:"interrupted"})))},
  pause(){},resume(){}
 });
 // ---- सुनना ----
 let m=0,on=null;
 class Recognition{
  constructor(){this.lang="";this.interimResults=this.continuous=false;this.maxAlternatives=1;this.onresult=this.onerror=this.onend=this.onstart=null}
  start(){if(on)throw new DOMException("already started","InvalidStateError");on=this;this.id="r"+ ++m;P.listen(this.id,this.lang,this.maxAlternatives)}
  stop(){if(on===this)P.listenStop()}
  abort(){if(on===this){P.listenAbort();gsPul.heard(this.id,"error","aborted")}}
 }
 put("SpeechRecognition",Recognition);put("webkitSpeechRecognition",Recognition);
 put("gsPul",{
  voices(a){langs=a;const f=speechSynthesis.onvoiceschanged;if(f)f({type:"voiceschanged"})},
  spoke(id,k){const u=live.get(id);if(!u)return;if(k!=="start")live.delete(id);fire(u,k,k==="error"?{error:"synthesis-failed"}:{})},
  heard(id,k,x){
   const r=on;if(!r||r.id!==id)return;
   if(k==="partial"||k==="final"){
    if(!x.length||k==="partial"&&!r.interimResults)return;
    const one=x.map(t=>({transcript:t,confidence:0}));one.isFinal=k==="final";
    if(r.onresult)r.onresult({type:"result",resultIndex:0,results:[one]});
   }else if(k==="error"&&r.onerror)r.onerror({type:"error",error:x});
   if(k!=="partial"){on=null;if(r.onend)r.onend({type:"end"})}
  }
 });
})();
