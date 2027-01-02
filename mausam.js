// ---------- मौसम और फ़सल पर असर ----------
// app.js से पहले खुलती है, इसलिए यहाँ ऊपर सिर्फ़ परिभाषाएँ हैं; $ , el, t वगैरह app.js के हैं और बाद में चलते हैं।
// मौसम Open-Meteo से (फ़ोन सीधे पूछता है, सिर्फ़ ज़िले की जगह जाती है): 16 दिन रोज़ का, उसके बाद के हफ़्तों का सिर्फ़ रुझान (EC46)।
// रोज़ वाला पता न चले तो वही 16 दिन EC46 के औसत से आते हैं। पिछला जवाब फ़ोन में रहता है।
let ZILE=null,mrun=0;
window.GS_ZILE=x=>{ZILE={};for(const k in x)ZILE[k]=x[k].split(";").map(l=>{const [n,p]=l.split("@"),[en,hi]=n.split("="),[la,lo]=p.split(",");return{en,hi,la,lo}})};
const zileLao=()=>ZILE?Promise.resolve():script("data/zile.js",()=>ZILE);
// हमारी दो भाषाएँ; बाकी भाषाओं में अंग्रेज़ी वाला पाठ anuvaad.js बदलता है
const B=(hi,en)=>isHi()?hi:en;
const zilaNaam=z=>$("lang").value==="en"?z.en:lipi(z.hi,$("lang").value)||z.hi;
const jod=(d,n)=>{const x=new Date(d+"T00:00:00Z");x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const aajKi=()=>new Date(Date.now()+198e5).toISOString().slice(0,10);// भारत का समय
// दिनों के छोटे नाम, सोमवार से। फ़ोन के अपने नाम नहीं लेते: कई फ़ोनों में पंजाबी, असमिया वगैरह नहीं होते
const VAAR={hi:"सोम मंगल बुध गुरु शुक्र शनि रवि",en:"Mon Tue Wed Thu Fri Sat Sun",as:"সোম মঙল বুধ বৃহ শুক্ৰ শনি দেও",bn:"সোম মঙ্গল বুধ বৃহ শুক্র শনি রবি",gu:"સોમ મંગળ બુધ ગુરુ શુક્ર શનિ રવિ",kn:"ಸೋಮ ಮಂಗಳ ಬುಧ ಗುರು ಶುಕ್ರ ಶನಿ ಭಾನು",ml:"തിങ്കൾ ചൊവ്വ ബുധൻ വ്യാഴം വെള്ളി ശനി ഞായർ",mr:"सोम मंगळ बुध गुरु शुक्र शनि रवि",ne:"सोम मंगल बुध बिहि शुक्र शनि आइत",or:"ସୋମ ମଙ୍ଗଳ ବୁଧ ଗୁରୁ ଶୁକ୍ର ଶନି ରବି",pa:"ਸੋਮ ਮੰਗਲ ਬੁੱਧ ਵੀਰ ਸ਼ੁੱਕਰ ਸ਼ਨੀ ਐਤ",ta:"திங்கள் செவ்வாய் புதன் வியாழன் வெள்ளி சனி ஞாயிறு",te:"సోమ మంగళ బుధ గురు శుక్ర శని ఆది",ur:"پیر منگل بدھ جمعرات جمعہ ہفتہ اتوار"};
const vaar=i=>VAAR[$("lang").value].split(" ")[i],vaarKa=d=>(new Date(d+"T00:00:00Z").getUTCDay()+6)%7;
const din=d=>new Date(d+"T00:00:00Z").toLocaleDateString(isHi()?"hi-IN-u-nu-latn":"en-IN",{timeZone:"UTC",day:"numeric",month:"long"});
const se=(a,b)=>a===b?din(a):a.slice(0,7)===b.slice(0,7)?B(+a.slice(8)+" से "+din(b),+a.slice(8)+" to "+din(b)):din(a)+B(" से "," to ")+din(b);

const EK="temperature_2m_max,temperature_2m_min,precipitation_sum,relative_humidity_2m_mean,cloud_cover_mean,wind_gusts_10m_max,weather_code";
async function laoJson(u){
 const c=window.AbortController&&new AbortController(),n=c&&setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(u,{credentials:"omit",referrerPolicy:"no-referrer",signal:c?c.signal:undefined});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(n)}
}
// जवाब: {at, kachcha, d:[{d,max,min,rain,rh,cloud,gust,code,prob}], w:[{d,t,r,rn}]}
async function mausamLao(k,z){
 const key="mausam-"+k+"-"+z.en,aaj=aajKi();let old=null;
 try{old=JSON.parse(store.get(key)||"null")}catch{}
 if(old){old.d=old.d.filter(x=>x.d>=aaj);if(old.d.length<4)old=null}
 if(old&&old.d[0].d===aaj&&old.w.length&&Date.now()-old.at<(old.kachcha?36e5:108e5))return old;
 const q="?latitude="+z.la+"&longitude="+z.lo,S="https://seasonal-api.open-meteo.com/v1/seasonal"+q;
 const roz=(j,extra)=>{const a=j.daily;return a.time.map((d,i)=>({d,max:a.temperature_2m_max[i],min:a.temperature_2m_min[i],rain:a.precipitation_sum[i]||0,rh:a.relative_humidity_2m_mean[i],cloud:a.cloud_cover_mean[i],gust:a.wind_gusts_10m_max[i],code:a.weather_code[i],prob:extra?a.precipitation_probability_max[i]:null})).filter(x=>x.d>=aaj&&x.max!=null&&x.min!=null).slice(0,16)};
 const hafta=laoJson(S+"&weekly=temperature_2m_anomaly,precipitation_mean,precipitation_anomaly").then(j=>{const a=j.weekly;return a.time.map((d,i)=>({d,t:a.temperature_2m_anomaly[i],r:a.precipitation_anomaly[i],rn:a.precipitation_mean[i]})).filter(x=>x.t!=null&&x.r!=null)}).catch(()=>[]);
 let d,kachcha=false;
 try{d=roz(await laoJson("https://api.open-meteo.com/v1/forecast"+q+"&daily="+EK+",precipitation_probability_max&forecast_days=16&timezone=Asia%2FKolkata"),true);if(d.length<4)throw 0}
 catch{try{d=roz(await laoJson(S+"&daily="+EK+"&forecast_days=18&models=ecmwf_ec46_ensemble_mean"));kachcha=true;if(d.length<4)throw 0}catch{if(old){old.purana=true;return old}throw Error("mausam")}}
 const x={at:Date.now(),kachcha,d,w:await hafta};
 store.set(key,JSON.stringify(x));return x;
}

// ---------- एक दिन कैसा है ----------
const barish=(x,m)=>x.rain>=(m.kachcha?2.5:1)&&(x.prob==null||x.prob>=30);
const kaisa=(x,m)=>[71,73,75,77,85,86].includes(x.code)?"snow":x.code>=95?"storm":barish(x,m)?"rain":x.code===45||x.code===48?"fog":x.cloud>70?"cloud":x.cloud>30?"part":"sun";
const NISHAN={
 sun:'<circle cx="24" cy="24" r="10" fill="#f6a81c"/><g stroke="#f6a81c" stroke-width="3.5" stroke-linecap="round"><path d="M24 5v4M24 39v4M5 24h4M39 24h4M10.5 10.5l3 3M34.5 34.5l3 3M37.5 10.5l-3 3M13.5 34.5l-3 3"/></g>',
 part:'<circle cx="18" cy="17" r="9" fill="#f6a81c"/><path d="M14 39a8 8 0 0 1 1-16 11 11 0 0 1 21 2 7 7 0 0 1-1 14z" fill="#a9bccb"/>',
 cloud:'<path d="M13 37a9 9 0 0 1 1-18 12 12 0 0 1 23 2 8 8 0 0 1-1 16z" fill="#8fa5b6"/>',
 rain:'<path d="M13 29a8 8 0 0 1 1-16 12 12 0 0 1 23 2 7 7 0 0 1-1 14z" fill="#7d95a8"/><g stroke="#3d8fe0" stroke-width="3.6" stroke-linecap="round"><path d="M16 34l-2 7M25 34l-2 7M34 34l-2 7"/></g>',
 storm:'<path d="M13 29a8 8 0 0 1 1-16 12 12 0 0 1 23 2 7 7 0 0 1-1 14z" fill="#657c8f"/><path d="M26 27l-8 11h6l-3 8 10-12h-6l4-7z" fill="#f6a81c"/>',
 snow:'<path d="M13 29a8 8 0 0 1 1-16 12 12 0 0 1 23 2 7 7 0 0 1-1 14z" fill="#8fa5b6"/><g fill="#7fb4e6"><circle cx="15" cy="37" r="3"/><circle cx="25" cy="41" r="3"/><circle cx="34" cy="36" r="3"/></g>',
 fog:'<path d="M14 24a7 7 0 0 1 1-14 11 11 0 0 1 20 2 6 6 0 0 1 0 12z" fill="#b4c3ce"/><g stroke="#7f95a5" stroke-width="3.6" stroke-linecap="round"><path d="M8 31h30M13 38h28"/></g>',
 drop:'<path d="M24 6q13 17 13 25a13 13 0 0 1-26 0q0-8 13-25z" fill="#3d8fe0"/>',
 spray:'<path d="M16 20h14v22H16z" fill="#2f9a69"/><path d="M19 11h9v9h-9z" fill="#1f7a51"/><g fill="#3d8fe0"><circle cx="36" cy="12" r="2.4"/><circle cx="42" cy="8" r="2.4"/><circle cx="42" cy="16" r="2.4"/></g>',
 cut:'<path d="M12 38C2 20 16 5 34 9 20 11 14 22 20 34z" fill="#8c9ca6"/><path d="M14 33l8 9-5 4-8-9z" fill="#a06a3c"/>'};
const nishan=(n,s)=>{const e=el("span","","wi");e.setAttribute("aria-hidden","true");e.innerHTML='<svg viewBox="0 0 48 48" width="'+s+'" height="'+s+'">'+NISHAN[n]+"</svg>";return e};
const SHABD={sun:["धूप","Sunny"],part:["धूप और बादल","Sun and clouds"],cloud:["बादल","Cloudy"],rain:["बारिश","Rain"],storm:["गरज के साथ बारिश","Thunderstorm"],snow:["बर्फ़","Snow"],fog:["कोहरा","Fog"]};
const shabd1=(x,m)=>{const k=kaisa(x,m),s=B(...SHABD[k]);return k==="rain"?(x.rain>=64.5?B("बहुत तेज़ बारिश","Very heavy rain"):x.rain>=15?B("अच्छी बारिश","Good rain"):B("हल्की बारिश","Light rain")):k==="storm"||k==="snow"?s:s+B(", बारिश नहीं",", no rain")};

// ---------- खेत का काम ----------
function kaam1(m){
 const [a,b={rain:0},c={rain:0}]=m.d,aage=a.rain+b.rain+c.rain,bheega=barish(a,m)||a.rain>=1,kal=b.d&&barish(b,m);
 return[
  ["drop",B("सिंचाई","Irrigation"),...aage>=10||bheega?[0,B("अभी रुकें","Wait")]:[1,B("कर सकते हैं","Can do")]],
  ["spray",B("दवा छिड़काव","Spraying"),...bheega||kal||a.gust>=30?[0,B("अभी रुकें","Wait")]:kaisa(a,m)==="fog"?[1,B("धूप निकलने पर","After the sun is out")]:[1,B("कर सकते हैं","Can do")]],
  ["cut",B("कटाई","Harvesting"),...bheega||kal?[0,B("अभी रुकें","Wait")]:[1,B("कर सकते हैं","Can do")]]];
}
function chetavni(m){
 const k=m.d.findIndex(x=>x.rain>=64.5),i=k>=0?k:m.d.findIndex(x=>barish(x,m)&&x.rain>=5);
 if(i>=0){let j=i;while(m.d[j+1]&&barish(m.d[j+1],m))j++;
  return["rain",se(m.d[i].d,m.d[j].d)+(k>=0?B(" को बहुत तेज़ बारिश",": very heavy rain"):B(" को बारिश",": rain")),k>=0?B("खेत से पानी निकलने का रास्ता बना लें","Make a way for water to drain from the field"):i>1?B("उससे दो दिन पहले सिंचाई रोक दें","Stop irrigation two days before it"):B("सिंचाई, खाद और दवा अभी रोक दें","Hold irrigation, fertiliser and spraying for now")]}
 const g=m.d.findIndex(x=>x.max>=40);if(g>=0)return["sun",din(m.d[g].d)+B(" से तेज़ गर्मी, ",": strong heat, ")+Math.round(m.d[g].max)+"°",B("शाम को हल्की सिंचाई करें, दोपहर में खेत में न रहें","Irrigate lightly in the evening, avoid the field at noon")];
 const c=m.d.findIndex(x=>x.min<=4);if(c>=0)return["cloud",din(m.d[c].d)+B(" को कड़ी ठंड, ",": severe cold, ")+Math.round(m.d[c].min)+"°",B("शाम को हल्की सिंचाई करें, नर्सरी को ढकें","Irrigate lightly in the evening, cover the nursery")];
 return["sun",B("अगले "+m.d.length+" दिन तेज़ बारिश नहीं","No strong rain in the next "+m.d.length+" days"),B("ज़रूरत के हिसाब से सिंचाई करते रहें","Keep irrigating as needed")];
}

// ---------- फ़सलें ----------
// महीने और राज्य: मोटा हिसाब, बुआई की तारीख नहीं पता। sahi: दिन का सही तापमान और जोखिम की शर्तें IMD की कानपुर इकाई के
// Crop Weather Calendar 2025 से; आलू का झुलसा CPRI से; गेहूँ की गर्मी TNAU से; भारी बारिश, ठंड और गर्मी की सलाह IMD के बुलेटिन से।
// रोग का ख़तरा पहले 10 दिन में ही देखते हैं, आगे का मौसम उतना पक्का नहीं। halki: इतने मिमी बारिश से फ़ायदा।
// जिन फ़सलों का sahi नहीं लिखा, उनमें सिर्फ़ भारी बारिश, ठंड, गर्मी और कटाई की बारिश देखी जाती है।
const DAKSHINI="tamil-nadu kerala karnataka andhra-pradesh telangana puducherry".split(" "),PURVI="west-bengal odisha assam tripura manipur mizoram nagaland meghalaya arunachal-pradesh sikkim".split(" ");
const UTTARI="uttar-pradesh uttarakhand bihar jharkhand haryana punjab delhi chandigarh rajasthan madhya-pradesh chhattisgarh gujarat maharashtra himachal-pradesh jammu-and-kashmir".split(" ");
const S=s=>s.split(" "),lagatar=(m,n,f)=>{let c=0;for(let i=0;i<Math.min(10,m.d.length);i++){c=f(m.d[i])?c+1:0;if(c>=n)return m.d[i-n+1]}return null};
const pakne=["पकी फ़सल बारिश में भीग सकती है","The ripe crop can get wet in rain","बारिश से पहले काट लें। कटी फ़सल को तिरपाल से ढकें।","Harvest before the rain. Cover the cut crop with a tarpaulin."];
const FASAL=[
 {n:"Wheat",e:"🌾",k:[...UTTARI,"west-bengal","assam","karnataka"],mah:[11,12,1,2,3,4],pak:[3,4],sahi:[20,28],halki:[5,30],r:[
  [[2,3],m=>lagatar(m,2,x=>x.max>=32),"तेज़ गर्मी से दाना पतला रह सकता है","Strong heat can leave the grain thin","हल्की सिंचाई करें, खेत में नमी बनाए रखें।","Irrigate lightly and keep the soil moist."],
  [[12,1,2],m=>lagatar(m,4,x=>x.max>=10&&x.max<=20&&x.min>=7&&x.min<=10&&x.rh>85),"ठंड और नमी से पीला रतुआ रोग का ख़तरा","Cold and damp days: risk of yellow rust","पत्तियाँ रोज़ देखें। पीली धारी दिखे तो तुरंत सलाह लें।","Check the leaves daily. If you see yellow stripes, ask for advice at once."]]},
 {n:"Mustard",e:"🌼",k:[...UTTARI,"west-bengal","assam"],mah:[10,11,12,1,2,3],pak:[2,3],sahi:[20,25],r:[
  [[12,1,2],m=>lagatar(m,2,x=>x.max>=20&&x.max<=25&&x.rh>=70&&x.cloud>=60),"बादल और नमी से माहू कीट का ख़तरा","Clouds and damp: risk of aphids","पौधे रोज़ देखें। माहू दिखे तो सलाह लेकर दवा डालें।","Check the plants daily. If you see aphids, ask which spray to use."],
  [[11,12,1,2],m=>lagatar(m,3,x=>x.min>=10&&x.min<=15&&x.rh>=90),"नमी से सफ़ेद रतुआ रोग का ख़तरा","Damp days: risk of white rust","पत्तियों के नीचे सफ़ेद दाने देखें। दिखें तो सलाह लें।","Look for white spots under the leaves. If you see them, ask for advice."]]},
 {n:"Potato",e:"🥔",k:[...UTTARI,...PURVI],mah:[10,11,12,1,2,3],pak:[2,3],sahi:[18,26],r:[
  [[11,12,1,2],m=>lagatar(m,2,x=>x.rain>=.1&&x.rh>=85&&(x.max+x.min)/2>=7.2&&(x.max+x.min)/2<=26.6),"नमी और बारिश से झुलसा रोग का ख़तरा","Damp and rain: risk of blight disease","रोग दिखने से पहले बचाव वाली दवा छिड़कें। सिंचाई रोक दें।","Spray a protective fungicide before signs appear. Stop irrigation."]]},
 {n:"Bengal Gram(Gram)(Whole)",e:"🫘",k:[...UTTARI,"karnataka","andhra-pradesh","telangana"],mah:[10,11,12,1,2,3],pak:[2,3],sahi:[20,30],r:[
  [[1,2,3],m=>lagatar(m,3,x=>x.min>=12&&x.min<=20&&x.rh>=90),"नमी से फफूँद रोग का ख़तरा","Damp days: risk of grey mould","खेत में पानी न रुकने दें। फूल और फली रोज़ देखें।","Do not let water stand. Check the flowers and pods daily."]]},
 {n:"Paddy(Common)",e:"🌾",k:[...UTTARI,...PURVI,...DAKSHINI,"goa"],mah:[6,7,8,9,10,11],pak:[10,11],sahi:[28,35],pani:25,r:[
  [[8,9,10],m=>lagatar(m,3,x=>x.min>=20&&x.min<=25&&x.rh>90&&x.rain>=1),"लगातार नमी से झुलसा रोग का ख़तरा","Long damp spell: risk of sheath blight","खेत का पानी एक बार निकालें। यूरिया अभी न डालें।","Drain the field once. Do not add urea now."]]},
 {n:"Paddy(Common)",e:"🌾",k:[...PURVI,...DAKSHINI],mah:[12,1,2,3,4],pak:[4],sahi:[28,35],r:[]},
 {n:"Maize",e:"🌽",k:UTTARI,mah:[6,7,8,9],pak:[9],sahi:[30,35],pani:25,r:[]},
 {n:"Maize",e:"🌽",k:UTTARI,mah:[2,3,4,5],pak:[],sahi:[28,35],r:[]},
 {n:"Groundnut",e:"🥜",k:S("uttar-pradesh gujarat rajasthan madhya-pradesh maharashtra karnataka andhra-pradesh telangana tamil-nadu"),mah:[6,7,8,9,10],pak:[10],sahi:[24,32],pani:15,r:[
  [[8,9,10],m=>lagatar(m,3,x=>x.max>=26&&x.max<=30&&x.rh>85),"नमी से टिक्का रोग का ख़तरा","Damp days: risk of leaf spot","पत्तियों पर काले धब्बे देखें। दिखें तो सलाह लें।","Look for dark spots on the leaves. If you see them, ask for advice."]]},
 {n:"Black Gram(Urd Beans)(Whole)",e:"🫘",k:[...UTTARI,"andhra-pradesh","telangana","tamil-nadu","karnataka"],mah:[7,8,9,10],pak:[10],sahi:[25,32],pani:15,r:[
  [[8,9],m=>lagatar(m,3,x=>x.max>=26&&x.max<=30&&x.rh>85),"नमी से पत्ती के धब्बे वाले रोग का ख़तरा","Damp days: risk of leaf spot","खेत में पानी न रुकने दें। पत्तियाँ रोज़ देखें।","Do not let water stand. Check the leaves daily."]]},
 {n:"Green Gram(Moong)(Whole)",e:"🫛",k:UTTARI,mah:[7,8,9],pak:[9],sahi:[26,34],pani:15,r:[]},
 {n:"Green Gram(Moong)(Whole)",e:"🫛",k:UTTARI,mah:[3,4,5],pak:[5],sahi:[30,38],r:[
  [[3,4,5],m=>lagatar(m,4,x=>x.max>=32&&x.max<=38&&x.rh<=60),"सूखी गर्मी से सफ़ेद मक्खी का ख़तरा","Dry heat: risk of whitefly","पीली पत्ती वाले पौधे उखाड़ दें। सलाह लेकर दवा डालें।","Pull out plants with yellow leaves. Ask which spray to use."]]},
 {n:"Sesamum(Sesame,Gingelly,Til)",e:"🌱",k:S("uttar-pradesh rajasthan madhya-pradesh gujarat maharashtra"),mah:[7,8,9,10],pak:[10],sahi:[28,38],r:[]},
 {n:"Cotton",e:"☁️",k:S("punjab haryana rajasthan gujarat maharashtra madhya-pradesh telangana andhra-pradesh karnataka tamil-nadu odisha"),mah:[5,6,7,8,9,10,11,12,1],pak:[10,11,12,1],r:[]},
 {n:"Soyabean",e:"🫘",k:S("madhya-pradesh maharashtra rajasthan karnataka telangana gujarat"),mah:[6,7,8,9,10],pak:[10],r:[]},
 {n:"Bajra(Pearl Millet/Cumbu)",e:"🌾",k:S("rajasthan uttar-pradesh haryana gujarat maharashtra madhya-pradesh karnataka tamil-nadu"),mah:[7,8,9,10],pak:[9,10],r:[]},
 {n:"Sugarcane",e:"🎋",k:S("uttar-pradesh uttarakhand haryana punjab bihar maharashtra karnataka tamil-nadu gujarat andhra-pradesh telangana"),mah:[1,2,3,4,5,6,7,8,9,10,11,12],pak:[],r:[]},
 {n:"Onion",e:"🧅",k:S("maharashtra karnataka madhya-pradesh gujarat rajasthan bihar uttar-pradesh haryana andhra-pradesh telangana tamil-nadu west-bengal odisha"),mah:[11,12,1,2,3,4,5],pak:[4,5],r:[]},
 {n:"Tomato",e:"🍅",k:null,mah:[1,2,3,4,5,6,7,8,9,10,11,12],pak:[],naram:true,r:[]}];
// हर फ़सल: [फ़सल, 1 फ़ायदा / -1 नुकसान / 0 खास असर नहीं, वजह, क्या करें]
function asar(m,k){
 const mah=+m.d[0].d.slice(5,7),n=m.d.length,garam=m.d.filter(x=>x.max>=40).length,pani=m.d.slice(0,7).reduce((a,x)=>a+x.rain,0);
 return FASAL.filter(f=>(!f.k||f.k.includes(k))&&f.mah.includes(mah)).map(f=>{
  const bad=(a,b,c,d,x)=>[f,-1,B(a,b),B(c,d),x&&x.d];
  const tez=m.d.find(x=>x.rain>=64.5);if(tez)return bad("भारी बारिश से खेत में पानी भर सकता है","Heavy rain can flood the field","पानी निकलने की नाली बनाएँ। खाद और दवा अभी न डालें।","Make a drain. Do not add fertiliser or spray now.",tez);
  const pk=f.pak.includes(mah)&&m.d.find(x=>barish(x,m)&&x.rain>=5);if(pk)return bad(...pakne,pk);
  for(const [ms,test,...s] of f.r){const x=ms.includes(mah)&&test(m);if(x)return bad(...s,x)}
  const th=f.n!=="Wheat"&&m.d.find(x=>x.min<=4);if(th)return bad("कड़ी ठंड से पौधे झुलस सकते हैं","Severe cold can burn the plants","शाम को हल्की सिंचाई करें। छोटे पौधे पुआल से ढकें।","Irrigate lightly in the evening. Cover small plants with straw.",th);
  if(garam>=2)return bad("तेज़ गर्मी से पौधे सूख सकते हैं","Strong heat can dry the plants","शाम को हल्की और जल्दी-जल्दी सिंचाई करें। ज़मीन को पुआल से ढकें।","Irrigate lightly and often in the evening. Cover the soil with straw.",m.d.find(x=>x.max>=40));
  const ok=f.sahi&&m.d.filter(x=>x.max>=f.sahi[0]-.5&&x.max<=f.sahi[1]+.5).length>=n*.6;
  if(f.halki&&!f.pak.includes(mah)&&pani>=f.halki[0]&&pani<=f.halki[1])return[f,1,B("हल्की बारिश से एक सिंचाई बच सकती है","Light rain can save one irrigation"),B("बारिश से पहले सिंचाई न करें। बाद में नमी देखकर यूरिया डालें।","Do not irrigate before the rain. Add urea afterwards if the soil is moist.")];
  if(ok&&f.pani&&pani>=f.pani)return[f,1,B("दिन की गर्मी सही है और अच्छी बारिश मिलेगी","Day temperature is right and good rain is coming"),B("बारिश का पानी खेत में रोकें, पर ज़्यादा भरने न दें।","Keep the rain in the field, but do not let it flood.")];
  if(ok)return[f,1,B("दिन का तापमान इस फ़सल के लिए सही है","Day temperature is right for this crop"),m.d.slice(0,5).some(x=>barish(x,m))?B("बारिश आने वाली है, सिंचाई अभी न करें।","Rain is coming, do not irrigate now."):f.pani?B("बारिश कम है, नमी देखकर सिंचाई करें।","Little rain is expected, check the soil and irrigate."):B("मिट्टी सूखी लगे तो हल्की सिंचाई करें।","If the soil feels dry, irrigate lightly.")];
  return[f,0];
 });
}
// 16 दिन के बाद, 30 दिन पूरे होने तक
function aageKe(m){
 const last=m.d[m.d.length-1].d,end=jod(m.d[0].d,29),out=[];
 for(const w of m.w){
  const b=jod(w.d,6);if(b<=last)continue;
  const a=w.d>last?w.d:jod(last,1);if(a>end)break;
  const aam=w.rn-w.r,r=Math.abs(w.r)>=5&&Math.abs(w.r)>=aam*.3?Math.sign(w.r):0,g=w.t>=1?1:w.t<=-1?-1:0;
  out.push([r>0?"rain":g>0?"sun":g<0?"cloud":"part",se(a,b<end?b:end),[B("गर्मी-ठंड आम दिनों जैसी","Temperature as usual"),B("आम दिनों से ज़्यादा गर्म","Warmer than usual"),B("आम दिनों से ज़्यादा ठंड","Colder than usual")][g<0?2:g]+", "+[B("बारिश भी आम जैसी","rain as usual"),B("बारिश ज़्यादा हो सकती है","more rain possible"),B("बारिश कम हो सकती है","less rain possible")][r<0?2:r]]);
 }
 return out;
}

// ---------- पन्ना ----------
let abhi=null;
function navMausam(){const a=abhi&&abhi.k===slug($("state").value)&&abhi.m.d[0];$("navtemp").textContent=a?Math.round(a.max)+"° / "+Math.round(a.min)+"°":""}
function zilaChuna(k){return store.get("zila-"+k)}
async function showMausam(){
 const me=++mrun,k=slug($("state").value),box=$("mausam"),upar=$("wupar"),sel=$("wdist");$("wpriv").textContent=B("मौसम देखने पर आपके चुने ज़िले की जगह और फ़ोन का आईपी पता Open-Meteo को जाता है, आपका नाम या खेत की जगह नहीं।","When you open the weather, the position of the district you chose and your phone's IP address go to Open-Meteo, not your name or the position of your field.");
 const bolo=(x,again)=>{const p=el("p",x,"wkhabar");box.replaceChildren();upar.replaceChildren(p);if(again){const b=el("button",B("फिर से देखें","Try again"),"go alt");b.type="button";b.onclick=showMausam;upar.append(b)}};
 if(!abhi||abhi.k!==k)bolo(t("loading"));
 if(!CROPS.Wheat)await script("lang/crops.js",()=>CROPS.Wheat).catch(()=>{});
 try{await zileLao()}catch{if(me===mrun)bolo(t("fail"),true);return}
 if(me!==mrun)return;
 const all=(ZILE[k]||[]).map(z=>[z,zilaNaam(z)]).sort((a,b)=>a[1].localeCompare(b[1]));
 sel.replaceChildren(new Option(t("choose"),""),...all.map(([z,l])=>{const o=new Option(l,z.en);return o}));
 const z=all.length===1?all[0][0]:(all.find(x=>x[0].en===zilaChuna(k))||[])[0];
 sel.value=z?z.en:"";
 if(!z){abhi=null;navMausam();bolo(B("अपना ज़िला चुनिए, आज का और पूरे महीने का मौसम दिखेगा।","Choose your district to see today's weather and the whole month."));return}
 if(!abhi||abhi.k!==k||abhi.z.en!==z.en)bolo(t("loading"));
 let m;try{m=await mausamLao(k,z)}catch{if(me===mrun){abhi=null;navMausam();bolo(B("मौसम अभी नहीं मिला। इंटरनेट देखकर फिर कोशिश करें।","Could not get the weather. Check the internet and try again."),true)}return}
 if(me!==mrun)return;
 abhi={k,z,m};navMausam();banao(box,k,z,m);
}
function sunne(nodes,hi){
 const r=el("div","","row"),b=el("button",t("listen"));b.type="button";
 b.onclick=async()=>{if(isHi())return say(hi());const me=++turn,n=nodes();await window.gsPoora?.(n);if(b.isConnected&&me===turn)say(onScreen(n))};
 r.append(b,stopper());return r;
}
function banao(box,k,z,m){
 const a=m.d[0],deg=n=>Math.round(n)+"°",pahar='<svg class="pahar" viewBox="0 0 390 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22q100-30 200 0t190-8v50H0z" fill="#8fc08a"/><path d="M0 40q120-26 220-4t170-10v40H0z" fill="#418c57"/></svg>';
 const sec=(title,cls)=>{const d=el("div","",cls||"");if(title)d.append(el("h3",title,"wsir"));return d};
 // आज
 const aaj=el("div","","asman"),l=el("div"),bada=el("div","","wbada"),tarikh=el("p");tarikh.append(el("span",vaar(vaarKa(a.d))),el("span",din(a.d)));
 l.append(el("strong",zilaNaam(z),"wzila"),tarikh,el("div",deg(a.max),"wdeg"),el("strong",B("रात में ","Night ")+deg(a.min)));
 bada.append(l,nishan(kaisa(a,m),116));aaj.append(bada,el("strong",shabd1(a,m),"wek"));aaj.insertAdjacentHTML("beforeend",pahar);
 // खेत
 const khet=sec(B("आज खेत में क्या करें","What to do in the field today")),teen=el("div","","teen"),kaam2=kaam1(m);
 for(const [i,n,ok,s] of kaam2){const e=el("div","",ok?"upar":"neeche");e.append(nishan(i,42),el("span",n),el("strong",(ok?"✓ ":"✕ ")+s));teen.append(e)}
 const c=chetavni(m),pat=el("div","","wpatti"),pt=el("div");pt.append(el("strong",c[1]),el("p",c[2]));pat.append(nishan(c[0],48),pt);khet.append(teen,pat);
 // फ़सल
 const fas=sec(""),list=asar(m,k),naam=f=>crop(f.n).replace(/\s*\(.*$/,"");
 const card=([f,w,why,karo,d])=>{const e=el("div","","wfasal "+(w>0?"upar":"neeche")),h=el("div","","wf"),x=el("div"),p=el("p","","karo");const em=el("span",f.e,"wemo");em.setAttribute("aria-hidden","true");
  x.append(el("strong",naam(f)),el("p",why));if(d&&d>a.d)x.append(el("small",B(din(d)+" के आसपास","Around "+din(d))));h.append(em,x);p.append(el("strong",B("क्या करें: ","What to do: ")),el("span",karo));e.append(h,p);return e};
 const fay=list.filter(x=>x[1]>0),nuk=list.filter(x=>x[1]<0),kuch=list.filter(x=>!x[1]);
 if(fay.length)fas.append(el("h3",B("इन फ़सलों को फ़ायदा","Good for these crops"),"mspsir upar"),...fay.map(card));
 if(nuk.length)fas.append(el("h3",B("इन फ़सलों को नुकसान का ख़तरा","Risk for these crops"),"mspsir neeche"),...nuk.map(card));
 if(!fay.length)fas.prepend(el("p",B("अभी के मौसम से किसी फ़सल को खास फ़ायदा नहीं दिख रहा।","Right now the weather does not clearly help any crop."),"wkuch"));
 if(kuch.length){const p=el("p","","wkuch");p.append(el("strong",B("इन पर खास असर नहीं: ","No big effect on: ")),...[...new Set(kuch.map(x=>naam(x[0])))].map(x=>el("span",x)));fas.append(p)}
 const salah=el("p","","hint small");salah.append(el("span",B("यह मौसम से निकला अंदाज़ा है, आपके खेत की जाँच नहीं। दवा से पहले किसान कॉल सेंटर से पूछें (मुफ़्त): ","This is an estimate from the weather, not a check of your field. Before spraying, ask the Kisan Call Centre (free): ")));
 const tel=el("a","1800-180-1551");tel.href="tel:18001801551";salah.append(tel);fas.append(salah);
 // 16 दिन
 const rozana=sec(B("अगले "+m.d.length+" दिन","Next "+m.d.length+" days")),lo=Math.min(...m.d.map(x=>x.min)),hi=Math.max(...m.d.map(x=>x.max)),sp=Math.max(1,hi-lo),din1=el("div"),aur=el("button",B("बाकी दिन देखें","Show the other days"),"go alt");
 m.d.forEach((x,i)=>{const e=el("div","","wdin"),s=el("span","","wbar"),j=el("i"),nami=x.prob!=null?x.prob+"%":barish(x,m)?Math.round(x.rain)+B(" मिमी"," mm"):"–";
  j.style.setProperty("--a",(x.min-lo)/sp*100+"%");j.style.setProperty("--z",(hi-x.max)/sp*100+"%");
  s.append(el("span",deg(x.min)),j,el("span",deg(x.max)));
  e.append(el("strong",i?vaar(vaarKa(x.d))+" "+ +x.d.slice(8):B("आज","Today")),nishan(kaisa(x,m),36),el("span","💧"+nami,barish(x,m)?"wpani":"wsukha"),s);e.hidden=i>7;din1.append(e)});
 aur.type="button";aur.onclick=()=>{[...din1.children].forEach(x=>x.hidden=false);aur.hidden=true};aur.hidden=m.d.length<9;rozana.append(din1,aur);
 // महीना
 const mahina=sec(B("पूरे महीने का मौसम","The whole month")),cal=el("div","","wcal");
 for(let i=0;i<7;i++)cal.append(el("small",vaar(i)));
 const khali=vaarKa(a.d);for(let i=0;i<khali;i++)cal.append(el("span"));
 m.d.forEach((x,i)=>{const e=el("div","",(barish(x,m)?"geela":"")+(i?"":" aaj"));e.append(el("span",String(+x.d.slice(8))),nishan(kaisa(x,m),30),el("span",deg(x.max)));cal.append(e)});
 const aage=aageKe(m);mahina.append(cal);
 for(const [i,d,s] of aage){const e=el("div","","wandaz"),x=el("div");x.append(el("strong",d),el("p",s));e.append(nishan(i,42),x);mahina.append(e)}
 const note=el("div","","card wnote");note.append(el("p",B(din(m.d[m.d.length-1].d)+" तक हर दिन का मौसम है, पर आख़िरी दिनों में बदल सकता है।","Daily weather until "+din(m.d[m.d.length-1].d)+". The last days can still change.")));
 if(aage.length)note.append(el("p",B("उसके बाद सिर्फ़ अंदाज़ा है: इतनी दूर का रोज़ का मौसम कोई पक्का नहीं बता सकता।","After that it is only an estimate: nobody can give sure daily weather so far ahead.")));mahina.append(note);
 const src=el("p","","credit");src.append(el("span",B("मौसम देखा गया: ","Weather checked: ")+new Date(m.at).toLocaleString((isHi()?"hi":"en")+"-IN-u-nu-latn",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Kolkata"})+(m.purana?B(" (इंटरनेट नहीं, पुराना)"," (no internet, older)"):"")+". "));
 const ln=(x,u)=>{const e=el("a",x);e.href=u;e.target="_blank";e.rel="noopener";e.translate=false;e.className="notranslate";return e};src.append(ln("Open-Meteo.com","https://open-meteo.com/")," (CC BY 4.0), ",ln("ECMWF","https://www.ecmwf.int/"),", ",ln("GeoNames","https://www.geonames.org/"));
 const bolAaj=()=>[zilaNaam(z)+" का मौसम। आज "+shabd1(a,m)+"। दिन में "+Math.round(a.max)+" डिग्री, रात में "+Math.round(a.min)+" डिग्री।",...kaam2.map(x=>x[1]+": "+x[3]+"।"),c[1]+"। "+c[2]+"।"].join(" ");
 const bolFasal=()=>[...fay.map(x=>[x,"को फ़ायदा। "]),...nuk.map(x=>[x,"को ख़तरा। "])].map(([x,s])=>naam(x[0])+" "+s+x[2]+"। "+x[3]).join(" ")||"अभी किसी फ़सल पर खास असर नहीं।";
 const bolMahina=()=>{const g=m.d.filter(x=>barish(x,m)).map(x=>din(x.d));return(g.length?"अगले "+m.d.length+" दिन में बारिश: "+g.join(", ")+"। ":"अगले "+m.d.length+" दिन बारिश नहीं। ")+aage.map(x=>x[1]+": "+x[2]+"।").join(" ")};
 khet.append(sunne(()=>document.querySelectorAll("#wupar .wek,.teen span:not(.wi),.teen strong,.wpatti strong,.wpatti p"),bolAaj));
 if(fay.length+nuk.length)fas.append(sunne(()=>fas.querySelectorAll(".mspsir,.wf strong,.wf p,.karo"),bolFasal));
 mahina.append(sunne(()=>mahina.querySelectorAll(".wandaz strong,.wandaz p,.wnote p"),bolMahina));
 $("wupar").replaceChildren(aaj);box.replaceChildren(khet,fas,rozana,mahina,src);
}

// ---------- बोलकर या लिखकर पूछना ----------
const MAUSAM=RegExp("मौसम|मौसमाचा|हवामान|बारिश|बरसात|वर्षा|पाऊस|पावसा|तापमान|कोहरा|कोहरे|पाला |झड़ी|(^|\\s)(mausam|mosam|weather|barish|baarish|barsat|rain|temperature|tapman|kohra|fog)(\\s|$|\\?)|আবহাওয়া|বৃষ্টি|বতৰ|বৰষুণ|હવામાન|વરસાદ|ಹವಾಮಾನ|ಮಳೆ|കാലാവസ്ഥ|മഴ|ପାଣିପାଗ|ବର୍ଷା|ਮੌਸਮ|ਮੀਂਹ|ਬਾਰਿਸ਼|வானிலை|மழை|వాతావరణ|వర్షం|వాన|موسم|بارش".normalize("NFC"),"i");
const mausamKaSawal=q=>MAUSAM.test(q.normalize("NFC"))&&!PLAN.test(q)&&!HELP.test(q);
// "पुण्यात", "மதுரையில்", "বর্ধমানে": ज़िले के नाम में प्रत्यय जुड़ा है। उसे हटाकर उसी भाषा के राज्यों के ज़िलों में सबसे पास वाला नाम
const LIPI=[[/[\u0980-\u09ff]/,"bn"],[/[\u0a00-\u0a7f]/,"pa"],[/[\u0a80-\u0aff]/,"gu"],[/[\u0b00-\u0b7f]/,"or"],[/[\u0b80-\u0bff]/,"ta"],[/[\u0c00-\u0c7f]/,"te"],[/[\u0c80-\u0cff]/,"kn"],[/[\u0d00-\u0d7f]/,"ml"]];
function zilaMool(ws,rajya,now){
 // "বর্ধমানে আজ" को मशीन "বর্তমানে" (अभी) लिख देती है; साथ में आज/कल हो तो शहर ही है
 if(ws.some(w=>/^(আজ|আজকে|কাল|কালকে|আগামীকাল)$/.test(w)))ws=ws.map(w=>w==="বর্তমানে"?"বর্ধমানে":w);
 else ws=ws.filter(w=>w!=="বর্তমানে");
 const q=ws.join(" ");let l=(LIPI.find(([r])=>r.test(q))||[])[1];
 if(l==="bn"&&/[ৰৱ]/.test(q))l="as";
 if(!l)l=/हवामान|पाऊस|पावसा|आहे|उद्या|पडेल/.test(q)?"mr":/(^| )(छ|कस्तो|पर्छ|हुन्छ|भोलि)( |$)/.test(q)?"ne":"";
 if(!l)return null;
 const dhwani=f=>l==="ta"?f.replace(/g/g,"k").replace(/d/g,"t").replace(/b/g,"p"):f,tukde=new Set();
 for(let i=0;i<ws.length;i++)for(let n=1;n<4&&i+n<=ws.length;n++){
  if(ws.slice(i,i+n).some(w=>MAUSAM.test(w)||STOP.has(w)||w==="पानी"))continue;
  const x=ws.slice(i,i+n).join("");
  for(const y of[x,x.replace(JUDA[l],""),x.replace(/த்தில்$/,"ம்").replace(/ത്ത(ിൽ|്)$/,"ം"),...l==="mr"?["े","ा"].map(y=>x.replace(/्या(त|चा|ची|चे|ला)?$/,y)):[]]){const f=dhwani(fold(y).replace(/[^a-z]/g,""));if(f.length>2)tukde.add(f)}
 }
 let hit=null,kam=.13;
 for(const k of rajya?[rajya]:Object.keys(STATES))for(const z of ZILE[slug(k)]||[])for(const v of[z.en,z.hi,...z.en==="Purba Bardhaman"?["Bardhaman"]:[]].flatMap(variants)){
  const n=dhwani(fold(v).replace(/[^a-z]/g,""));if(n.length<3)continue;
  for(const f of tukde){if(Math.abs(f.length-n.length)>3)continue;const d=doori(ank(n),ank(f),.13)+Math.abs(f.length-n.length)*.01+(STATES[k][1]===l||(PADOS[l]||[]).includes(k)?0:.05);const e=d-(k===now?.01:0)-n.length*.002;if(d<.13&&e<kam){kam=e;hit=[k,z,d]}}
 }
 return hit;
}
async function mausamAnswer(text,u){
 try{await zileLao()}catch{answer("",[t("fail")]);return}
 const ws=text.normalize("NFC").split(/[\s,.?!।;:"“”]+/).filter(Boolean),bits=[];
 for(let n=4;n;n--)for(let i=0;i+n<=ws.length;i++){if(!ws.slice(i,i+n).some(w=>MAUSAM.test(w)||n<2&&STOP.has(w.toLowerCase())))bits.push(fold(ws.slice(i,i+n).join("")))}
 let mool=zilaMool(ws,u.state,u.state||$("state").value);
 // राज्य का नाम सिर्फ़ मिलती आवाज़ से पकड़ा गया हो और ज़िला हूबहू मिले तो ज़िला सही ("આણંદ" अंडमान नहीं)
 if(u.state&&!(mool&&mool[2]<.045)){const x=zilaMool(ws,null,$("state").value);if(x&&x[2]<.045){mool=x;u={...u,state:null}}}
 const now=u.state||$("state").value,sl=k=>slug(k),khojo=(k,test)=>(ZILE[sl(k)]||[]).find(z=>[z.en,z.hi].some(x=>variants(x).some(v=>fold(v).length>2&&test(fold(v)))));
 // मौसम वाला शब्द किसी जगह जैसा न लगे ("ପାଣିପାଗ" पानीपत नहीं)
 {const saf=ws.filter(w=>!MAUSAM.test(w));if(saf.length<ws.length)try{const v=understand(saf.join(" "),await names());u={...u,spots:v.spots,rest:v.rest}}catch{}}
 let hit=mool&&mool[2]<.045?mool:null;// उसी भाषा के राज्य में लगभग हूबहू मिला ज़िला सबसे पहले
 // ज़िले का पूरा नाम हूबहू बोला गया हो तो वही, उसी नाम का कस्बा या पुराना ज़िला नहीं ("सुल्तानपुर" अमेठी नहीं)
 const order=u.state?[u.state]:[now,...Object.keys(STATES).filter(k=>k!==now)];
 const dhundo=test=>{for(const b of bits){if(hit||b.length<3)continue;for(const k of order){const z=khojo(k,test(b));if(z){hit=[k,z];break}}}};
 if(!hit)dhundo(b=>f=>f===b);
 // पहले पहचानी हुई जगह (मंडी का नाम भी ज़िला बता देता है), फिर ज़िलों की पूरी सूची
 if(!hit)for(const p of u.spots){const z=(!u.state||p.k===u.state)&&khojo(p.k,f=>f===fold(p.d)||f===fold(p.d.replace(/\(.*/,"")));if(z&&(!hit||p.k===now))hit=[p.k,z]}
 if(!hit)dhundo(b=>f=>f.length>4&&loose(f)===loose(b));
 if(!hit)hit=mool;
 // दूसरी लिपि में स्वर बदल जाते हैं ("কলকাতা"): वही व्यंजन वाले नामों में सबसे मिलता-जुलता
 if(!hit){let kam=1.3;for(const b of bits){const h=hal(b);if(h.length<4)continue;for(const k of order)khojo(k,f=>{if(hal(f)!==h)return false;const x=doori(ank(b),ank(f),2);if(x<kam){kam=x;hit=[k,(ZILE[sl(k)]||[]).find(z=>[z.en,z.hi].some(y=>variants(y).some(v=>fold(v)===f)))]}return false})}}
 // जगह समझ में न आए तो वह शब्द बताते हैं, चुपचाप दूसरे ज़िले का मौसम नहीं
 const aam=/^(आज|कल|परसों|अभी|कब|क्या|कैसा|कैसी|कितना|कितनी|कितने|होगा|होगी|रहेगा|रहेगी|आएगी|आयेगी|पड़ेगी|पड़ेगा|हफ़्ते|हफ्ते|महीने|महीना|दिन|दिनों|अगले|यहाँ|यहां|मेरे|हमारे|ज़िले|जिले|गाँव|गांव|हाल|ठंड|गर्मी|धूप|aaj|kal|kab|kya|kaisa|kaisi|hogi|hoga|rahega|aayegi|today|tomorrow|week|month|will|it|the|is|what|how|in|of|next)$/i,chhuta=hit||u.state?[]:u.rest.filter(w=>!MAUSAM.test(w)&&!aam.test(w)&&w.length>2);
 if(chhuta.length&&/^(hi|en)$/.test($("lang").value)||chhuta.length&&!abhi){await show("mausam");answer('"'+chhuta.join(" ")+'"',[B("यह ज़िला नहीं मिला। ऊपर से अपना ज़िला चुनिए।","This district was not found. Choose your district above.")]);return}
 const k=hit?hit[0]:u.state;if(k&&k!==$("state").value)toState(k);
 if(hit)store.set("zila-"+slug(hit[0]),hit[1].en);
 await show("mausam");
 if(!abhi){answer("",[$("wupar").querySelector("p")?.textContent||t("wdist")]);return}
 const {z,m}=abhi,a=m.d[0],c=chetavni(m),kal=m.d[1];
 answer(zilaNaam(z)+", "+stateName($("state").value),[B("आज: ","Today: ")+shabd1(a,m)+", "+Math.round(a.max)+"° / "+Math.round(a.min)+"°",B("कल: ","Tomorrow: ")+shabd1(kal,m)+", "+Math.round(kal.max)+"° / "+Math.round(kal.min)+"°",c[1]+". "+c[2]],[],isHi()?zilaNaam(z)+" में आज "+shabd1(a,m)+", "+Math.round(a.max)+" डिग्री। कल "+shabd1(kal,m)+", "+Math.round(kal.max)+" डिग्री। "+c[1]+"। "+c[2]+"।":"");
}
addEventListener("DOMContentLoaded",()=>{$("wdist").onchange=()=>{hush();$("ans").hidden=true;store.set("zila-"+slug($("state").value),$("wdist").value);showMausam()}});
