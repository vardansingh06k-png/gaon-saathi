// जगहों के नाम: हिंदी नाम को चुनी हुई भाषा की लिपि में लिखना, बिना इंटरनेट के। यह अनुवाद नहीं, सिर्फ़ लिपि बदलना है।
// भारतीय लिपियों के अक्षर यूनिकोड में एक ही क्रम में हैं, इसलिए ज़्यादातर अक्षर दूरी जोड़ने से बन जाते हैं; बाकी FIX में हैं।
const lipi=(()=>{
const LIPI={bn:0x80,as:0x80,pa:0x100,gu:0x180,or:0x200,ta:0x280,te:0x300,kn:0x380,ml:0x400};
const LIPIFIX={
 bn:{"व":"ব","ळ":"ল","ॉ":"া","ऑ":"অ","ॅ":"ে","ऍ":"এ"},
 as:{"व":"ৱ","र":"ৰ","ळ":"ল","ॉ":"া","ऑ":"অ","ॅ":"ে","ऍ":"এ"},
 pa:{"ष":"ਸ਼","श":"ਸ਼","ळ":"ਲ਼","ॉ":"ੌ","ऑ":"ਔ","ॅ":"ੈ","ऍ":"ਐ","ृ":"੍ਰਿ","ऋ":"ਰਿ","ँ":"ਂ","ः":""},
 gu:{},
 or:{"व":"ୱ","ॉ":"ା","ऑ":"ଅ","ॅ":"େ","ऍ":"ଏ"},
 ta:{"ख":"க","ग":"க","घ":"க","छ":"ச","झ":"ஜ","ठ":"ட","ड":"ட","ढ":"ட","थ":"த","द":"த","ध":"த","फ":"ப","ब":"ப","भ":"ப","श":"ஷ","ॉ":"ா","ऑ":"ஆ","ॅ":"ே","ऍ":"ஏ","ृ":"்ரி","ऋ":"ரி","ः":""},
 te:{"ॉ":"ా","ऑ":"ఆ","ॅ":"ే","ऍ":"ఏ","ँ":"ం"},
 kn:{"ॉ":"ಾ","ऑ":"ಆ","ॅ":"ೇ","ऍ":"ಏ","ँ":"ಂ"},
 ml:{"ॉ":"ാ","ऑ":"ആ","ॅ":"േ","ऍ":"ഏ","ँ":"ം"}
};
const URDU={"क":"ک","ख":"کھ","ग":"گ","घ":"گھ","ङ":"ن","च":"چ","छ":"چھ","ज":"ج","झ":"جھ","ञ":"ن","ट":"ٹ","ठ":"ٹھ","ड":"ڈ","ढ":"ڈھ","ण":"ن","त":"ت","थ":"تھ","द":"د","ध":"دھ","न":"ن","प":"پ","फ":"پھ","ब":"ب","भ":"بھ","म":"م","य":"ی","र":"ر","ल":"ل","ळ":"ل","व":"و","श":"ش","ष":"ش","स":"س","ह":"ہ",
 "अ":"ا","आ":"آ","इ":"ا","ई":"ای","उ":"ا","ऊ":"او","ए":"ای","ऐ":"ای","ओ":"او","औ":"او","ऑ":"آ","ऋ":"ر","ा":"ا","ि":"","ी":"ی","ु":"","ू":"و","ृ":"ر","े":"ی","ै":"ی","ो":"و","ौ":"و","ॉ":"ا","ॅ":"ی","ं":"ن","ँ":"ں","्":"","ः":""};
const URDUDOT={"क":"ق","ख":"خ","ग":"غ","ज":"ز","फ":"ف","ड":"ڑ","ढ":"ڑھ"};
const CONS=/[क-ह]/,SIGN=/[ा-ौृॅॉ]/;
// बोलने में न आने वाला "अ" हटाना: "कानपुर" = कान्पुर्। दक्षिण की लिपियों में हलंत न हो तो "कानापुरा" जैसा पढ़ा जाता है
function lipiTight(w){
 const u=w.match(/[क-ह]़?(?:्[क-ह]़?)*[ा-ौृॅॉ]?[ंँः]?|[^क-ह]/gu)||[],bare=x=>/^[क-ह]़?$/u.test(x);
 for(let i=u.length-1;i>0;i--){
  if(!bare(u[i]))continue;
  if(i===u.length-1||i>1&&CONS.test(u[i+1][0])&&!u[i+1].endsWith("्")&&!bare(u[i-1])||i===1&&u.length>2&&CONS.test(u[2][0])&&!bare(u[2])&&(SIGN.test(u[0])||/[अ-औ]/.test(u[0])))u[i]+="्";
 }
 return u.join("");
}
function lipiWord(w,code){
 w=w.normalize("NFD");
 if(code==="ur")return w.replace(/([क-ह]़?)्\1/g,"$1").replace(/े$/,"ے").replace(/([क-ह])़/g,(m,c)=>URDUDOT[c]||URDU[c]).replace(/./gsu,c=>URDU[c]??c);
 const fix=LIPIFIX[code],by=LIPI[code];
 if(/ta|te|kn|ml/.test(code))w=lipiTight(w);
 if(code==="pa")w=w.replace(/([क-ह])्\1/g,"ੱ$1").replace(/(.)्(?=[क-ह])/g,(m,c,i)=>i?c:m);
 if(code==="pa")w=w.replace(/([^ाीेैोौआईऊएऐओऔ])ं/g,"$1ੰ");
 // बिंदी को अगले अक्षर के वर्ग का नासिक्य: "चंडीगढ़" = चण्डीगढ़
 if(/bn|as|or|ta|ml/.test(code))for(const [set,n] of [["क-घ","ङ"],["च-झ","ञ"],["ट-ढ","ण"],["त-ध","न"],["प-भ","म"]])w=w.replace(RegExp("[ंँ](?=["+set+"])","g"),n+"्");
 if(code==="ta")w=w.replace(/[ंँ]/g,"न्").replace(/(.)न(?!्[तथदध])/g,"$1ऩ");
 // नुक्ता: बांग्ला, असमिया और ओड़िया में सिर्फ़ ड़/ढ़ का, पंजाबी में अलग अक्षर
 w=code==="pa"?w.replace(/[डढ]़/g,"ੜ").replace(/क़/g,"क"):/bn|as|or/.test(code)?w.replace(/([^डढ])़/g,"$1"):code==="ta"?w.replace(/([^न])़/g,"$1"):w.replace(/़/g,"");
 if(/bn|as/.test(code))w=w.replace(/(.)य/g,(m,c)=>c==="्"?m:c+"য়");
 w=w.replace(/[\u0900-\u0963]/g,c=>fix[c]??String.fromCharCode(c.charCodeAt(0)+by)).normalize("NFC");
 if(code==="ta")w=w.replace(/ந\u0bbc/g,"ன");
 return code==="ml"?w.replace(/(?<!്)([രനലളണ])്(?![യരലവ]|\1)/g,(m,c)=>({"ര":"ർ","ന":"ൻ","ല":"ൽ","ള":"ൾ","ണ":"ൺ"})[c]):w;
}
const LIPISEEN={};
// हिंदी, मराठी और नेपाली की लिपि एक ही है
return (text,code)=>{
 if(/^(hi|mr|ne|en)$/.test(code))return text;
 return LIPISEEN[code+text]??=text.replace(/[\u0900-\u0963]+/g,w=>lipiWord(w,code));
}
})();

// रोमन में बचे छोटे शब्द चुनी हुई लिपि में, उच्चारण के हिसाब से: "DOB" = "डीओबी", "Patran" = "पत्रन"। वेब पते और ईमेल वैसे ही रहते हैं।
const akshar=(()=>{
const NAAM={a:"ए",b:"बी",c:"सी",d:"डी",e:"ई",f:"एफ",g:"जी",h:"एच",i:"आई",j:"जे",k:"के",l:"एल",m:"एम",n:"एन",o:"ओ",p:"पी",q:"क्यू",r:"आर",s:"एस",t:"टी",u:"यू",v:"वी",w:"डब्ल्यू",x:"एक्स",y:"वाई",z:"ज़ेड"};
const KHAAS={medium:"मीडियम",market:"मार्केट",yard:"यार्ड",mandi:"मंडी",subzi:"सब्ज़ी",sabzi:"सब्ज़ी",union:"यूनियन",vegetable:"वेजिटेबल",vegetables:"वेजिटेबल",fruit:"फ्रूट",grain:"ग्रेन",main:"मेन",new:"न्यू",old:"ओल्ड",city:"सिटी",sub:"सब",nrega:"नरेगा",mgnrega:"मनरेगा",google:"गूगल",apmc:"एपीएमसी",pan:"पैन",sim:"सिम",kisan:"किसान",aadhaar:"आधार",aadhar:"आधार",yojana:"योजना",rs:"रु",km:"किमी",kg:"किलो",cm:"सेमी",and:"और",online:"ऑनलाइन",mobile:"मोबाइल",app:"ऐप",portal:"पोर्टल",website:"वेबसाइट",agmarknet:"एगमार्कनेट"};
const VYANJAN={chh:"छ",ch:"च",sh:"श",th:"थ",dh:"ध",kh:"ख",gh:"घ",ph:"फ",bh:"भ",jh:"झ",ck:"क",b:"ब",c:"क",d:"द",f:"फ",g:"ग",h:"ह",j:"ज",k:"क",l:"ल",m:"म",n:"न",p:"प",q:"क",r:"र",s:"स",t:"त",v:"व",w:"व",x:"क्स",y:"य",z:"ज़"};
const SWAR={aa:["आ","ा"],ai:["ऐ","ै"],au:["औ","ौ"],ee:["ई","ी"],oo:["ऊ","ू"],a:["अ",""],e:["ए","े"],i:["इ","ि"],o:["ओ","ो"],u:["उ","ु"]};
function sound(w){
 let out="",open=false;// open: पिछला व्यंजन है और उस पर अभी मात्रा नहीं लगी
 for(let i=0;i<w.length;){
  const c=[3,2,1].map(n=>w.slice(i,i+n)).find(x=>VYANJAN[x]);
  if(c){out+=(open?"्":"")+VYANJAN[c];open=true;i+=c.length;continue}
  const v=[2,1].map(n=>w.slice(i,i+n)).find(x=>SWAR[x]);
  if(!v){i++;continue}
  i+=v.length;
  const end=i===w.length;
  out+=open?(end&&v==="a"?"ा":end&&v==="i"?"ी":SWAR[v][1]):SWAR[v][0];open=false;
 }
 return out;
}
// बड़े अक्षरों वाला छोटा रूप एक-एक अक्षर करके बोला जाता है; स्वर वाला लंबा शब्द ("KISAN") पूरा
const short=w=>/^(?!dr|mr|st|sh)[^aeiou\W\d_]{2,3}$/i.test(w)||/^[A-Z]+s?$/.test(w)&&(w.length<5||w.replace(/[^AEIOU]/g,"").length/w.length<.3);
const word=w=>KHAAS[w.toLowerCase()]||(w.length===1||short(w)?[...w.toLowerCase()].map(c=>NAAM[c]).join(""):sound(w.toLowerCase()));
return (text,code)=>code==="en"?text:text.replace(/\bF ?& ?V\b/gi,lipi("फल-सब्ज़ी",code)).replace(/(?:https?:\/\/|www\.)\S+|\S+@\S+|[\w-]+(?:\.[\w-]+)*\.(?:com|org|net|in)\b\S*|[A-Za-z]+/gi,m=>/^[A-Za-z]+$/.test(m)?lipi(word(m),code):m);
})();
