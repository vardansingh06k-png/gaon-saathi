// APK की असली जाँच Android emulator पर (.github/workflows/apk-jaanch.yml): node android/jaanch.mjs <apk>
// WebView को उसके devtools socket से चलाता है, इसलिए APK बिना KEY वाला (debuggable) होना चाहिए।
import {execFileSync} from "node:child_process";
import {mkdirSync,writeFileSync} from "node:fs";
const PKG="com.gaonsaathi.app",apk=process.argv[2];
const adb=(...a)=>execFileSync("adb",a,{maxBuffer:1<<26}).toString().trim(),sh=c=>{try{return adb("shell",c)}catch(e){return String(e.stdout||"")}};
const wait=ms=>new Promise(ok=>setTimeout(ok,ms));
let bad=0;const all=[],tell=(ok,name,info="")=>{if(!ok)bad++;all.push(`${ok?"OK":"FAIL"} ${name}: ${String(info).replace(/\s+/g," ").slice(0,500)}`);console.log(all.at(-1))};
// GitHub एक step से 10 ही सूचनाएँ रखता है, इसलिए सारे नतीजे एक में
const note=(title,s)=>console.log(`::notice title=${title}::${s.replaceAll("%","%25").replaceAll("\n","%0A")}`);
const end=()=>{note("log",sh("logcat -d -s GaonSaathi AndroidRuntime:E chromium:E cr_media:E").slice(-3000));note("nateeja",all.join("\n"));process.exit(bad?1:0)};
process.on("uncaughtException",e=>{tell(false,"jaanch ruk gayi",e.stack);end()});
mkdirSync("jaanch",{recursive:true});
const shot=n=>writeFileSync(`jaanch/${n}.png`,execFileSync("adb",["exec-out","screencap","-p"],{maxBuffer:1<<27}));
const front=()=>(sh("dumpsys activity activities").match(/(?:topResumedActivity|mResumedActivity|ResumedActivity)[:=].*?(\S+\/\S+)/)||[])[1]||"?";
let ws,seq=0,calls=new Map();
async function connect(){
 for(let i=0;i<60;i++){
  const pid=sh("pidof "+PKG);
  if(pid)try{
   adb("forward","tcp:9333","localabstract:webview_devtools_remote_"+pid);
   const p=(await(await fetch("http://127.0.0.1:9333/json")).json()).find(x=>x.type==="page");
   if(p){ws=new WebSocket(p.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});
    ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){calls.get(d.id)?.(d);calls.delete(d.id)}};return}
  }catch{}
  await wait(1000);
 }
 throw Error("WebView nahi mila");
}
const js=async code=>{const id=++seq,r=await Promise.race([new Promise(ok=>{calls.set(id,ok);ws.send(JSON.stringify({id,method:"Runtime.evaluate",params:{expression:`(async()=>{${code}})()`,awaitPromise:true,returnByValue:true,userGesture:true}}))}),wait(60000).then(()=>({late:1}))]);return r.late?"TIMEOUT":r.result?.exceptionDetails?"ERR "+JSON.stringify(r.result.exceptionDetails.exception?.description):r.result?.result?.value};
const until=async(code,n=40)=>{for(let i=0;i<n;i++){const v=await js(code);if(v&&!/^(ERR|TIMEOUT)/.test(v))return v;await wait(500)}return ""};
const open=async()=>{sh(`am start -W -n ${PKG}/.MainActivity`);await connect();return until(`return document.readyState==="complete"&&(location.href!=="about:blank"||document.links.length)&&(document.title||"apna panna")`,80)};

for(let i=0;i<60&&!/ 0% packet loss/.test(sh("ping -c1 -W2 8.8.8.8"))&&!/VALIDATED/.test(sh("dumpsys connectivity | grep -m1 VALIDATED"));i++)await wait(2000);// phone ka internet
sh("settings put global hide_error_dialogs 1");// dheeme emulator mein doosre app ke sandesh beech mein na aayen
adb("install","-r",apk);
const naam=await open();
if(+(await js("return navigator.userAgent")).match(/Chrome\/(\d+)/)[1]<92){// बहुत पुराना WebView: अपडेट का पन्ना
 const x=await js("return document.body.innerText+' '+document.links[0].href");tell(/अपडेट/.test(x)&&/market:/.test(x),"purana WebView: update ka sandesh",x);shot("1-purana");end();
}
await until("return typeof ask==='function'&&'haan'",120);await wait(6000);shot("1-khula");tell(/गाँव साथी/.test(naam),"app khula",await js("return location.href+' '+navigator.userAgent"));
tell(front().startsWith(PKG),"apni khidki mein, Chrome mein nahi",front());
tell(await js("return !!window.gsPul&&SR===window.SpeechRecognition&&!!SUNO")===true,"mic aur awaaz ke pul app.js se pehle lage",await js("return [!!window.gsPul,SR===window.SpeechRecognition,!!SUNO].join()"));
const v=await until("const v=speechSynthesis.getVoices().map(x=>x.lang);return v.length&&v.join()");tell(v,"awaaz ki bhashayen",v);
const spoken=await js(`return await new Promise(ok=>{const u=new SpeechSynthesisUtterance("Hello from Gaon Saathi"),l=[];u.lang="en-IN";u.onstart=()=>l.push("start");u.onend=()=>ok(l+",end");u.onerror=e=>ok(l+",error "+e.error);speechSynthesis.speak(u);setTimeout(()=>ok(l+",late"),25000)})`);
tell(/start,end/.test(spoken),"bolna shuru aur khatm",spoken);
const cut=await js(`return await new Promise(ok=>{const u=new SpeechSynthesisUtterance("one two three four five six seven eight nine ten eleven twelve");u.lang="en-IN";u.onstart=()=>setTimeout(()=>{speechSynthesis.cancel();setTimeout(()=>ok("speaking="+speechSynthesis.speaking),500)},300);u.onend=u.onerror=()=>{};speechSynthesis.speak(u);setTimeout(()=>ok("late"),20000)})`);
tell(cut==="speaking=false","sunna band karein",cut);
// माइक: पहली बार फ़ोन अनुमति पूछता है
await js("window.log=[];new MutationObserver(()=>log.push($('micmsg').textContent)).observe($('micmsg'),{childList:true,characterData:true,subtree:true});$('mic').click()");
await wait(4000);shot("2-anumati");
sh("uiautomator dump /sdcard/u.xml");
const b=sh("cat /sdcard/u.xml").match(/resource-id="[^"]*permission_allow(?:_foreground_only)?_button"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
tell(b,"mic ki anumati ka sawaal aaya");
if(b)sh(`input tap ${(+b[1]+ +b[3])/2} ${(+b[2]+ +b[4])/2}`);
await wait(2500);shot("3-sun-raha");await wait(16000);
const log=await js("return log.join(' | ')"),hear=await js("return t('hear')+' ## '+t('micdeny')");
tell(log.includes(hear.split(" ## ")[0])&&!log.includes(hear.split(" ## ")[1]),"mic ne recording ki",log);
const sr=await js(`return await new Promise(ok=>{const r=new SpeechRecognition(),l=[];r.lang="hi-IN";r.interimResults=true;r.onresult=e=>l.push("result");r.onerror=e=>l.push(e.error);r.onend=()=>ok(l+",end");r.start();setTimeout(()=>r.stop(),6000);setTimeout(()=>ok(l+",late"),25000)})`);
tell(/end$/.test(sr),"doosra tareeka (phone ki apni pehchaan) latakta nahi",sr);
await js("$('ask').value='शामली में गुड़ का भाव';$('askf').requestSubmit()");
const ans=await until("return !$('ans').hidden&&/₹|\\d{3}/.test($('ans').innerText)&&$('ans').innerText",60);tell(ans,"likhkar sawaal ka jawaab",ans);shot("4-jawaab");
// बाहर का लिंक ब्राउज़र में, ऐप वहीं रहे
await js("const a=document.createElement('a');a.href='https://www.myscheme.gov.in/';a.target='_blank';document.body.append(a);a.click()");
await wait(6000);const f=front();shot("5-bahar");tell(!f.startsWith(PKG),"bahar ka link browser mein",f);
sh(`am start -n ${PKG}/.MainActivity`);await wait(2500);tell(/workers\.dev/.test(await js("return location.href")),"app apni jagah par raha",await js("return location.href"));
// बिना इंटरनेट
await wait(3000);tell(true,"sw.js ki haalat",await js("const g=await navigator.serviceWorker.getRegistration(),c=await caches.open('gaon-saathi');return [g?.active?.state,g?.installing?.state,!!navigator.serviceWorker.controller,(await c.keys()).map(x=>new URL(x.url).pathname).join(' ')].join(' | ')"));
sh(`am force-stop ${PKG}`);sh("svc wifi disable");sh("svc data disable");await wait(4000);
tell(/गाँव साथी/.test(await open())&&await until("return typeof ask==='function'&&'haan'"),"bina internet khula",await js("return location.href+' online='+navigator.onLine"));shot("6-bina-internet");
sh(`pm clear ${PKG}`);await open();await wait(3000);const none=await js("return document.body.innerText");tell(/इंटरनेट/.test(none),"pehli baar bina internet: apna sandesh",none);shot("7-pehli-baar");
sh("svc wifi enable");sh("svc data enable");
tell(await until("return typeof ask==='function'&&location.href",80),"internet aate hi apne aap khula",await js("return location.href"));shot("8-net-aaya");
end();
