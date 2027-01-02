const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem("gs-"+k)||""}catch{return""}},set(k,v){try{localStorage.setItem("gs-"+k,v)}catch{}}};
function el(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}

// ---------- भाषा ----------
// हर भाषा की फ़ाइल (lang/<code>.js) में इसी क्रम में एक-एक लाइन है। क्रम बदलें तो सब फ़ाइलें बदलें।
const KEYS=`app sub state lang t1 t2 t3 h1 priv choose yes no age sex f m o income i1 i2 i3 i4 widow dis d0 d1 d2 d3 land l1 l2 preg gas toilet craft house girl work go found nomatch ok may papers listen site seeall novoice enhint search about all forwhom whose both onlyst onlyc more none loading fail center open b e d seesite credit m1 m2 foot
c0 c1 c2 c3 c4 c5 c6 c7 c8 c9 c10 c11 c12 c13 c14 c15 women old_ dis_ sc lab
photo aadhaar agep inc bank_ death discert bpl landp leasep jobc sow birth affi mcp ration family mobile
vay.n vay.g old.n wid.n dis.n up.g wid.w1 dis.w1 old.g wid.g dis.g topup old.w wid.w dis.w kis.n kis.g kis.w awas.n awas.g awas.w kanya.n kanya.g kanya.w job.n job.g job.h kcc.n kcc.g kcc.w fas.n fas.g fas.w mat.n mat.g mat.h mat.w ujj.n ujj.g ujj.h ujj.w rat.n rat.g rat.h rat.w toi.n toi.g toi.w vis.n vis.g vis.w sym.n sym.g sym.w apy.n apy.g apy.w sur.n sur.g jee.n jee.g bank gp csc help mdist alld mcrop allc usual range perq asof msrc nomk nocr map ask askeg speak askgo hear micnote micno micdeny micfail noprice others which tell notgot items perkg unitno theme th1 th2 th3 th4 th5 visits today apply howap offl formpg noap aboutapp privnote source madad madadt madadb fbq fbpart fbother fbdist fbphone fbsend fbok fbfail vari allv kother stop load mspt mspup mspeq mspmid mspdn mspno mspto mspfrom mspm mspl mspq mspnote gcom ga ghyb gmal gmed glong mausam yoj wdist`.split(/\s+/);
const LANGS={hi:"हिन्दी",en:"English",as:"অসমীয়া",bn:"বাংলা",gu:"ગુજરાતી",kn:"ಕನ್ನಡ",ml:"മലയാളം",mr:"मराठी",ne:"नेपाली",or:"ଓଡ଼ିଆ",pa:"ਪੰਜਾਬੀ",ta:"தமிழ்",te:"తెలుగు",ur:"اردو"};
const TEXT={};
window.GS_LANG=(code,text)=>{const a=text.trim().split("\n");if(a.length!==KEYS.length)throw Error(code+": "+a.length+" lines, expected "+KEYS.length);TEXT[code]=Object.fromEntries(KEYS.map((k,i)=>[k,a[i].trim()]))};
GS_LANG("hi",`गाँव साथी
सरकारी योजनाएँ और मंडी भाव
आपका राज्य
भाषा
मेरी योजना
सभी योजनाएँ
मंडी भाव
आपके लिए कौन सी योजना है?
जवाब सिर्फ़ इसी फ़ोन में रहते हैं।
चुनें
हाँ
नहीं
उम्र (साल)
महिला या पुरुष
महिला
पुरुष
अन्य
परिवार की साल भर की कमाई
₹46,080 तक
₹46,080 से ₹2 लाख
₹2 लाख से ₹3 लाख
₹3 लाख से ज़्यादा
क्या पति का देहांत हो चुका है?
विकलांगता (प्रमाण पत्र के हिसाब से)
नहीं है
40% से कम
40% से 79%
80% या ज़्यादा
क्या आप खेती करते हैं?
हाँ, ज़मीन मेरे नाम है
हाँ, बटाई या किराए की ज़मीन पर
क्या आप गर्भवती हैं या अभी बच्चा हुआ है?
क्या घर में गैस कनेक्शन है?
क्या घर में शौचालय है?
क्या हाथ का हुनर वाला काम करते हैं? (बढ़ई, लोहार, दर्ज़ी, कुम्हार, राजमिस्त्री, नाई जैसे)
क्या पक्का घर है?
क्या घर में बेटी पढ़ रही है या अभी पैदा हुई है?
क्या मज़दूरी का काम चाहिए?
योजनाएँ देखें
मिली योजनाएँ:
इन जवाबों से कोई योजना नहीं मिली
पात्र लगते हैं
हो सकता है मिले
कागज़
सुनें
सरकारी साइट
अपने राज्य और केंद्र की सभी योजनाएँ देखें
इस फ़ोन में हिंदी आवाज़ नहीं मिली। फ़ोन की सेटिंग में जोड़ें।
उत्तर प्रदेश की और केंद्र की बड़ी योजनाएँ पूरी हिंदी में हैं। बाकी की पूरी जानकारी अभी अंग्रेज़ी में है।
खोजें
किस बारे में
सब
किसके लिए
किसकी योजना
राज्य और केंद्र, दोनों
सिर्फ़ मेरे राज्य की
सिर्फ़ केंद्र सरकार की
और दिखाएँ
कोई योजना नहीं मिली। दूसरा शब्द लिखें।
सूची खुल रही है…
सूची नहीं खुली। इंटरनेट देखें।
केंद्र
फ़ायदा, शर्तें और कागज़
क्या मिलेगा
किसको मिलेगा
कौन से कागज़
सरकारी साइट पर देखें।
कुछ योजनाएँ बदल या बंद हो चुकी हो सकती हैं।
इस राज्य के भाव अभी नहीं आए हैं। सरकारी साइट पर देखें।
किसान हेल्पलाइन
यह सरकारी ऐप नहीं है। यह पहला नमूना है। रकम और शर्तें बदल सकती हैं, इसलिए आवेदन से पहले सरकारी साइट या जन सेवा केंद्र पर ज़रूर पूछ लें।
खेती, पशु और गाँव
पेंशन और समाज कल्याण
पढ़ाई और छात्रवृत्ति
महिला और बच्चे
इलाज और सेहत
घर
हुनर और रोज़गार
धंधा और कारोबार
बैंक, कर्ज़ और बीमा
पानी, बिजली और सफ़ाई
सड़क और सवारी
कानून और सुरक्षा
खेल और संस्कृति
कंप्यूटर और इंटरनेट
विज्ञान
यात्रा और पर्यटन
महिला
बुज़ुर्ग
विकलांग
अनुसूचित जाति, जनजाति और पिछड़ा वर्ग
मज़दूर
फ़ोटो
आधार
उम्र का प्रमाण
आय प्रमाण पत्र
बैंक पासबुक
पति का मृत्यु प्रमाण पत्र
विकलांगता प्रमाण पत्र
बीपीएल कार्ड
ज़मीन के कागज़
ज़मीन या बटाई के कागज़
जॉब कार्ड
बुवाई का प्रमाण
बेटी का जन्म प्रमाण पत्र
शपथ पत्र
जच्चा-बच्चा कार्ड
राशन कार्ड
परिवार के सभी लोगों का आधार
मोबाइल नंबर
आयुष्मान वय वंदना कार्ड
साल में ₹5 लाख तक का मुफ़्त इलाज। कमाई की कोई शर्त नहीं।
वृद्धावस्था पेंशन
विधवा पेंशन
दिव्यांग पेंशन
₹1,000 महीना। ₹1,500 करने की घोषणा की खबर है, लागू हुआ या नहीं यह साइट पर देखें।
60 साल के बाद वृद्धावस्था पेंशन लागू हो सकती है।
कमाई की सीमा पूछ लें। दूसरी पेंशन मिल रही हो तो यह नहीं मिलती।
केंद्र सरकार से ₹200 महीना, 80 साल के बाद ₹500।
केंद्र सरकार से ₹300 महीना।
केंद्र सरकार से ₹300 महीना, 80 साल के बाद ₹500।
राज्य सरकार इसमें अपना पैसा जोड़ती है, इसलिए रकम ज़्यादा हो सकती है।
परिवार गरीबी रेखा से नीचे (बीपीएल) होना चाहिए। अपने राज्य की शर्त भी देखें।
केंद्र का हिस्सा 40 से 79 साल की बीपीएल महिला को मिलता है। राज्य की शर्त अलग हो सकती है।
केंद्र का हिस्सा 80% विकलांगता और बीपीएल परिवार पर मिलता है। कई राज्य 40% पर भी देते हैं।
पीएम किसान
साल में ₹6,000, तीन किस्तों में।
इनकम टैक्स देने वाले और सरकारी नौकरी वाले परिवार को नहीं मिलता।
पीएम आवास योजना (ग्रामीण)
पक्का घर बनाने के लिए ₹1.20 लाख। पहाड़ी इलाके में ₹1.30 लाख।
नाम सरकारी सूची में होना चाहिए। ग्राम पंचायत में पूछें।
मुख्यमंत्री कन्या सुमंगला योजना
बेटी के जन्म से पढ़ाई तक कुल ₹25,000, छह किस्तों में।
परिवार में दो से ज़्यादा बच्चे नहीं होने चाहिए। हर किस्त की अपनी शर्त है।
रोज़गार गारंटी (वीबी-जी राम जी, पहले मनरेगा)
परिवार को साल में 125 दिन तक काम।
आवेदन अपनी ग्राम पंचायत में करें।
किसान क्रेडिट कार्ड
खेती के लिए ₹5 लाख तक का कर्ज़। समय पर चुकाने पर ब्याज 4% साल।
कर्ज़ देना या न देना बैंक तय करता है।
पीएम फसल बीमा योजना
फसल खराब होने पर बीमा का पैसा। किसान को खरीफ में 2% और रबी में 1.5% प्रीमियम देना होता है।
आपकी फसल और ज़िला सूची में होना चाहिए। आखिरी तारीख से पहले कराएँ।
पीएम मातृ वंदना योजना
पहले बच्चे पर ₹5,000। दूसरा बच्चा बेटी हो तो ₹6,000।
आंगनवाड़ी या आशा दीदी से मिलें।
बच्चा होने के 270 दिन के अंदर आवेदन करें।
उज्ज्वला योजना
बिना जमा राशि के गैस कनेक्शन।
पास की गैस एजेंसी पर आवेदन करें।
गरीब परिवार की महिला को मिलता है, जिसके घर में पहले से कनेक्शन न हो।
राशन कार्ड
सरकारी राशन की दुकान से अनाज।
राशन दुकान या जन सेवा केंद्र पर पूछें।
अगर कार्ड नहीं है तो आवेदन करें। कमाई की सीमा हर राज्य में अलग है।
शौचालय के लिए मदद (स्वच्छ भारत मिशन)
शौचालय बनाने के लिए ₹12,000।
पहले शौचालय का सरकारी पैसा मिल चुका हो तो दोबारा नहीं मिलता।
पीएम विश्वकर्मा
कारीगरों को औज़ार के लिए ₹15,000 तक, ट्रेनिंग और सस्ता कर्ज़।
30 लाख का लक्ष्य पूरा हो चुका है। नए आवेदन खुले हैं या नहीं, पहले पूछ लें।
पीएम श्रम योगी मानधन
60 साल के बाद ₹3,000 महीना पेंशन। हर महीने ₹55 से ₹200 जमा करना होता है, उतना ही सरकार डालती है।
महीने की कमाई ₹15,000 तक होनी चाहिए।
अटल पेंशन योजना
60 साल के बाद ₹1,000 से ₹5,000 महीना पेंशन। हर महीने पैसा जमा करना होता है।
इनकम टैक्स देने वाले इसमें शामिल नहीं हो सकते।
पीएम सुरक्षा बीमा
साल में ₹20 देकर दुर्घटना में मौत या पूरी विकलांगता पर ₹2 लाख का बीमा।
पीएम जीवन ज्योति बीमा
साल में ₹436 देकर किसी भी वजह से मौत पर परिवार को ₹2 लाख।
अपने बैंक में कराएँ।
ग्राम पंचायत में पूछें।
जन सेवा केंद्र पर कराएँ।
हेल्पलाइन
ज़िला
सभी ज़िले
फ़सल
सभी फ़सलें
आम भाव
कम से ज़्यादा
क्विंटल
तारीख
भाव सरकारी साइट एगमार्कनेट के हैं। मंडी में भाव अलग हो सकता है।
इस मंडी से हाल में भाव नहीं आया।
इस मंडी से इस चीज़ का भाव नहीं आया।
नक्शे पर देखें
बोलकर या लिखकर पूछें
जैसे: शामली में गुड़ का भाव
बोलें
पूछें
बोलिए, सुन रहे हैं…
बोलने पर आपकी आवाज़ समझने के लिए Sarvam AI / Cloudflare / ब्राउज़र की कंपनी (जैसे गूगल) के पास जाती है। Sarvam आवाज़ को 1 दिन तक रख सकता है।
यहाँ बोलना नहीं चल रहा। क्रोम में खोलें या लिखकर पूछें।
माइक की इजाज़त नहीं मिली। इजाज़त दें या लिखकर पूछें।
आवाज़ समझ नहीं आई। दोबारा बोलें।
यहाँ से इस चीज़ का भाव नहीं आया।
इस राज्य की दूसरी मंडियाँ
यह नाम एक से ज़्यादा राज्यों में है। राज्य चुनें।
ये भी बताइए
समझ नहीं आया। फ़सल और जगह का नाम, या योजना का नाम बताइए।
मंडियाँ
किलो
यह भाव किलो का है, क्विंटल का या एक नग का, यह सरकारी डेटा में नहीं लिखा
रंग चुनें
हरा
नीला
केसरिया
गुलाबी
काला
कुल विज़िट
आज
अप्लाई करें
अप्लाई कैसे करें
इसका फ़ॉर्म दफ़्तर में जमा होता है, ऑनलाइन नहीं।
फ़ॉर्म या सरकारी पेज
आवेदन का तरीका सरकारी साइट पर देखें।
ऐप के बारे में
यह ऐप आपका नाम, नंबर या आधार नहीं माँगती, और आपके जवाब कहीं नहीं भेजती। अनुवाद के लिए पेज का लिखा हुआ गूगल को जाता है। विज़िट गिनने वाली सेवा को आपका इंटरनेट पता दिख सकता है।
योजनाओं और भाव की जानकारी यहाँ से ली गई है:
मदद और सुझाव
कुछ समझ न आए, गलत दिखे या सुझाव हो तो यहाँ लिखें। जवाब गूगल फ़ॉर्म से ऐप बनाने वाले के पास जाता है। आधार नंबर, बैंक जानकारी, ओटीपी या पासवर्ड न लिखें।
गूगल फ़ॉर्म में खोलें
आपकी समस्या या सुझाव
किस हिस्से की बात है?
कुछ और
आपका ज़िला (चाहें तो)
जवाब चाहिए तो फ़ोन या ईमेल (चाहें तो)
भेजें
भेज दिया। धन्यवाद!
नहीं भेज पाए। इंटरनेट देखकर दोबारा भेजें।
किस्म चुनें
सभी किस्में
अन्य किस्म
सुनना बंद करें
लोड हो रहा है, ज़रा रुकिए…
सरकारी दाम (एमएसपी)
सरकारी दाम से ज़्यादा
सरकारी दाम के बराबर या ज़्यादा
दोनों सरकारी दामों के बीच
सरकारी दाम से कम
इनकी तुलना सरकारी दाम से नहीं हो सकती
{d} तक
{d} से {p}
{p} ज़्यादा
{p} कम
बराबर
यह दाम सरकारी खरीद में, तय गुणवत्ता की फ़सल पर मिलता है। व्यापारी का भाव अलग हो सकता है।
सामान्य
ग्रेड ए
संकर
मालदंडी
मध्यम रेशा
लंबा रेशा
मौसम
योजनाएँ
अपना ज़िला चुनें`);
let L=TEXT.hi;
const t=k=>L[k]??TEXT.hi[k];

// राज्य: [अपनी भाषा में नाम, पहली भाषा]
const STATES={"Uttar Pradesh":["उत्तर प्रदेश","hi"],"Andaman and Nicobar Islands":["अंडमान और निकोबार","hi"],"Andhra Pradesh":["ఆంధ్రప్రదేశ్","te"],"Arunachal Pradesh":["Arunachal Pradesh","en"],"Assam":["অসম","as"],"Bihar":["बिहार","hi"],"Chandigarh":["चंडीगढ़","hi"],"Chhattisgarh":["छत्तीसगढ़","hi"],"Dadra & Nagar Haveli and Daman & Diu":["દાદરા નગર હવેલી, દમણ દીવ","gu"],"Delhi":["दिल्ली","hi"],"Goa":["गोवा","mr"],"Gujarat":["ગુજરાત","gu"],"Haryana":["हरियाणा","hi"],"Himachal Pradesh":["हिमाचल प्रदेश","hi"],"Jammu and Kashmir":["جموں و کشمیر","ur"],"Jharkhand":["झारखंड","hi"],"Karnataka":["ಕರ್ನಾಟಕ","kn"],"Kerala":["കേരളം","ml"],"Ladakh":["लद्दाख","hi"],"Lakshadweep":["ലക്ഷദ്വീപ്","ml"],"Madhya Pradesh":["मध्य प्रदेश","hi"],"Maharashtra":["महाराष्ट्र","mr"],"Manipur":["Manipur","en"],"Meghalaya":["Meghalaya","en"],"Mizoram":["Mizoram","en"],"Nagaland":["Nagaland","en"],"Odisha":["ଓଡ଼ିଶା","or"],"Puducherry":["புதுச்சேரி","ta"],"Punjab":["ਪੰਜਾਬ","pa"],"Rajasthan":["राजस्थान","hi"],"Sikkim":["सिक्किम","ne"],"Tamil Nadu":["தமிழ்நாடு","ta"],"Telangana":["తెలంగాణ","te"],"Tripura":["ত্রিপুরা","bn"],"Uttarakhand":["उत्तराखंड","hi"],"West Bengal":["পশ্চিমবঙ্গ","bn"]};
for(const k in STATES){const n=STATES[k][0];$("state").append(new Option(n===k?k:n+" · "+k,k))}
if(STATES[store.get("state")])$("state").value=store.get("state");
for(const k in LANGS)$("lang").append(new Option(LANGS[k],k));

// ---------- हिंदी में नाम ----------
const HISTATE={"Goa":"गोवा","Maharashtra":"महाराष्ट्र","Sikkim":"सिक्किम","Andhra Pradesh":"आंध्र प्रदेश","Arunachal Pradesh":"अरुणाचल प्रदेश","Assam":"असम","Dadra & Nagar Haveli and Daman & Diu":"दादरा नगर हवेली और दमन दीव","Gujarat":"गुजरात","Jammu and Kashmir":"जम्मू और कश्मीर","Karnataka":"कर्नाटक","Kerala":"केरल","Lakshadweep":"लक्षद्वीप","Manipur":"मणिपुर","Meghalaya":"मेघालय","Mizoram":"मिज़ोरम","Nagaland":"नागालैंड","Odisha":"ओडिशा","Puducherry":"पुडुचेरी","Punjab":"पंजाब","Tamil Nadu":"तमिलनाडु","Telangana":"तेलंगाना","Tripura":"त्रिपुरा","West Bengal":"पश्चिम बंगाल"};
const HILANG={en:"अंग्रेज़ी",as:"असमिया",bn:"बांग्ला",gu:"गुजराती",kn:"कन्नड़",ml:"मलयालम",mr:"मराठी",ne:"नेपाली",or:"ओड़िया",pa:"पंजाबी",ta:"तमिल",te:"तेलुगु",ur:"उर्दू"};
const isHi=()=>$("lang").value==="hi";
// राज्य का नाम चुनी हुई भाषा में
const stateName=k=>{const c=$("lang").value;return c==="en"?k:STATES[k][1]===c?STATES[k][0]:HISTATE[k]||STATES[k][1]==="hi"?lipi(HISTATE[k]||STATES[k][0],c):STATES[k][0]};
function nameOptions(){
 $("q").placeholder=isHi()?"पेंशन, शादी, बीमा":[...new Set(["पेंशन","शादी","बीमा"].map(h=>lipiWord(h,$("lang").value)))].join(", ");
 for(const o of $("state").options){const n=stateName(o.value);o.textContent=n}
 for(const o of $("lang").options){const h=HILANG[o.value];o.textContent=isHi()&&h&&h!==LANGS[o.value]?h+" ("+LANGS[o.value]+")":LANGS[o.value]}
}

// ---------- मेरी योजना ----------
const SSPY="https://sspy-up.gov.in/",NSAP="https://nsap.nic.in/";
// n नाम, g फ़ायदा, w शर्त, h कहाँ जाएँ, d कागज़ (सब KEYS के नाम)। when() लौटाता है "yes", "maybe" या null
const SCHEMES=[
 {n:"vay.n",g:"vay.g",d:"aadhaar",url:"https://beneficiary.nha.gov.in/",when:p=>p.age>=70?"yes":null},
 {n:"old.n",g:"up.g",d:"photo aadhaar agep inc bank_",url:SSPY,when:p=>p.up&&p.age>=60&&p.income<=46080?"yes":null},
 {n:"wid.n",g:"up.g",w:"wid.w1",d:"photo aadhaar death agep inc bank_",url:SSPY,when:p=>!(p.up&&p.sex==="f"&&p.widow&&p.age>=18&&p.income<=200000)?null:p.age<60?"yes":"maybe"},
 {n:"dis.n",g:"up.g",w:"dis.w1",d:"photo aadhaar discert agep inc bank_",url:SSPY,when:p=>!(p.up&&p.dis>=40&&p.age>=18)?null:p.income<=46080?"yes":p.income<=200000?"maybe":null},
 {n:"old.n",g:"old.g topup",w:"old.w",d:"photo aadhaar agep bpl bank_",url:NSAP,when:p=>!p.up&&p.age>=60&&p.income<=200000?"maybe":null},
 {n:"wid.n",g:"wid.g topup",w:"wid.w",d:"death aadhaar agep bpl bank_",url:NSAP,when:p=>!p.up&&p.sex==="f"&&p.widow&&p.age>=18&&p.income<=200000?"maybe":null},
 {n:"dis.n",g:"dis.g topup",w:"dis.w",d:"discert aadhaar agep bpl bank_",url:NSAP,when:p=>!p.up&&p.dis>=40&&p.age>=18&&p.income<=200000?"maybe":null},
 {n:"kis.n",g:"kis.g",w:"kis.w",d:"aadhaar landp bank_ mobile",url:"https://pmkisan.gov.in/",when:p=>p.land&&p.age>=18?"maybe":null},
 {n:"awas.n",g:"awas.g",w:"awas.w",d:"aadhaar jobc bank_",url:"https://pmayg.nic.in/",when:p=>p.nohouse&&p.age>=18?"maybe":null},
 {n:"kanya.n",g:"kanya.g",w:"kanya.w",d:"photo birth inc affi bank_",url:"https://www.mksy.up.gov.in/",when:p=>p.up&&p.girl&&p.income<=300000?"maybe":null},
 {n:"job.n",g:"job.g",h:"job.h",d:"jobc aadhaar bank_",when:p=>p.work&&p.age>=18?"yes":null},
 {n:"kcc.n",g:"kcc.g",w:"kcc.w",h:"bank",d:"photo aadhaar leasep bank_",when:p=>p.farm&&p.age>=18?"maybe":null},
 {n:"fas.n",g:"fas.g",w:"fas.w",tel:"14447",d:"photo aadhaar leasep sow bank_",url:"https://pmfby.gov.in/",when:p=>p.farm&&p.age>=18?"maybe":null},
 {n:"mat.n",g:"mat.g",w:"mat.w",h:"mat.h",d:"aadhaar mcp bank_",url:"https://pmmvy.wcd.gov.in/",when:p=>p.preg&&p.age>=19?"maybe":null},
 {n:"ujj.n",g:"ujj.g",w:"ujj.w",h:"ujj.h",d:"aadhaar ration bank_",url:"https://pmuy.gov.in/",when:p=>p.sex==="f"&&p.age>=18&&p.nogas&&p.income<=200000?"maybe":null},
 {n:"rat.n",g:"rat.g",w:"rat.w",h:"rat.h",d:"family photo inc bank_",url:p=>p.up?"https://fcs.up.gov.in/":"https://nfsa.gov.in/",when:p=>p.income<=200000&&p.age>=18?"maybe":null},
 {n:"toi.n",g:"toi.g",w:"toi.w",h:"gp",d:"photo aadhaar bank_",when:p=>p.notoilet&&p.age>=18?"maybe":null},
 {n:"vis.n",g:"vis.g",w:"vis.w",h:"csc",d:"aadhaar mobile bank_ ration",url:"https://pmvishwakarma.gov.in/",when:p=>p.craft&&p.age>=18?"maybe":null},
 {n:"sym.n",g:"sym.g",w:"sym.w",h:"csc",d:"aadhaar bank_ mobile",url:"https://maandhan.in/",when:p=>(p.work||p.craft||p.farm)&&p.age>=18&&p.age<=40&&p.income<=200000?"maybe":null},
 {n:"apy.n",g:"apy.g",w:"apy.w",h:"bank",d:"aadhaar bank_",when:p=>p.age>=18&&p.age<=40?"maybe":null},
 {n:"sur.n",g:"sur.g",h:"bank",d:"aadhaar bank_",when:p=>p.age>=18&&p.age<=70?"yes":null},
 {n:"jee.n",g:"jee.g",h:"bank",d:"aadhaar bank_",when:p=>p.age>=18&&p.age<=50?"yes":null}
];

// uttered: बोलते समय वाक्य याद में रहें, नहीं तो कुछ ब्राउज़र बीच में रुक जाते हैं
let saying="",uttered=[];
// "सुनना बंद करें": हर "सुनें" के बगल में। turn: अनुवाद का इंतज़ार कर रही आवाज़ भी रुके
let turn=0;
function hush(){turn++;saying="";if(window.speechSynthesis)speechSynthesis.cancel()}
function stopper(cls=""){const b=el("button",t("stop"),cls);b.type="button";b.onclick=hush;return b}
function say(text){
 const s=window.speechSynthesis,code=$("lang").value,v=s&&s.getVoices().find(x=>x.lang.toLowerCase().replace("_","-").split("-")[0]===code);
 $("voice").hidden=!!v;
 if(!v){$("voice").textContent=t("novoice");$("voice").scrollIntoView({block:"center"});return}
 // "/" और "=" बोलने में अटपटे लगते हैं
 text=text.replaceAll(" / ",{hi:" प्रति ",en:" per "}[code]||", ").replaceAll(" = ",", ");
 // वही "सुनें" दोबारा दबाने पर आवाज़ रुक जाती है
 const again=s.speaking&&saying===text;s.cancel();saying=again?"":text;if(again)return;
 uttered=bolParts(text).map(x=>{const u=new SpeechSynthesisUtterance(x);u.voice=v;u.lang=v.lang;u.rate=.9;s.speak(u);return u});
}
if(window.speechSynthesis)speechSynthesis.getVoices();
function site(url){const a=el("a",t("site"));a.href=url;a.target="_blank";a.rel="noopener";return a}

$("sex").onchange=()=>{const f=$("sex").value==="f";$("widowBox").hidden=$("pregBox").hidden=!f;if(!f)$("widow").value=$("preg").value="n"};
let answers=null;
function results(){
 const p=answers,out=$("out");out.replaceChildren();if(!p)return;
 p.up=$("state").value==="Uttar Pradesh";
 const list=SCHEMES.map(s=>({...s,status:s.when(p)})).filter(s=>s.status).sort((a,b)=>(a.status==="maybe")-(b.status==="maybe"));
 const h=el("h2",list.length?t("found")+" "+list.length:t("nomatch"));h.style.marginTop="24px";h.tabIndex=-1;out.append(h);
 const join=ks=>ks.split(" ").map(t).join(" ");
 for(const s of list){
  const c=el("div","","card"),r=el("div","","row"),b=el("button",t("listen")),gain=join(s.g),docs=t("papers")+": "+s.d.split(" ").map(t).join(", ");
  c.append(el("span",t(s.status==="yes"?"ok":"may"),"tag"+(s.status==="maybe"?" maybe":"")),el("h3",t(s.n)),el("p",gain),el("p",docs));
  const extra=[s.status==="maybe"&&s.w&&t(s.w),s.h&&t(s.h),s.tel&&t("help")+": "+s.tel].filter(Boolean).join(" ");if(extra)c.append(el("p",extra));
  b.type="button";b.onclick=()=>say(bolCard(s));r.append(b,stopper());
  if(s.url){const a=site(typeof s.url==="function"?s.url(p):s.url);a.textContent=t("apply");a.className="apply";r.prepend(a)}
  c.append(r);out.append(c);
 }
 const m=el("button",t("seeall"),"go alt");m.type="button";m.onclick=()=>{show("all");front($("all"))};out.append(m);
 return h;
}
$("form").onsubmit=e=>{
 e.preventDefault();
 const yes=(id,v="y")=>$(id).value===v;
 answers={age:+$("age").value,sex:$("sex").value,income:+$("income").value,widow:yes("widow"),preg:yes("preg"),dis:+$("dis").value,land:yes("land"),farm:!yes("land","n"),nogas:yes("gas","n"),notoilet:yes("toilet","n"),craft:yes("craft"),nohouse:yes("house","n"),girl:yes("girl"),work:yes("work")};
 const h=results();h.focus({preventScroll:true});h.scrollIntoView({block:"start"});
};

// ---------- सभी योजनाएँ ----------
const CATS=["Agriculture,Rural & Environment","Social welfare & Empowerment","Education & Learning","Women and Child","Health & Wellness","Housing & Shelter","Skills & Employment","Business & Entrepreneurship","Banking,Financial Services and Insurance","Utility & Sanitation","Transport & Infrastructure","Public Safety,Law & Justice","Sports & Culture","IT & Communications","Science","Travel & Tourism"];
const WHO={
 women:s=>s.g==="f"||/\bwom[ae]n\b|widow|pregnant|\bgirls?\b|\bmothers?\b/i.test(s.n),
 old_:s=>s.lo>=55||/old age|senior citizen|elderly|\baged\b|vridh/i.test(s.n),
 dis_:s=>s.x||/disab|divyang|handicap|blind|\bdeaf\b/i.test(s.n),
 sc:s=>s.k||/\b(SC|ST|OBC)s?\b|scheduled (caste|tribe)|backward/i.test(s.n),
 lab:s=>/construction worker|labou?r|shramik|unorgani[sz]ed|\bworkers?\b/i.test(s.n+" "+s.e.slice(0,400))};
function fill(id,items){const v=$(id).value;$(id).replaceChildren(...items.map(([x,k])=>new Option(t(k),x)));$(id).value=v||""}
// "पढ़ाई" जैसे शब्द दो तरह से लिखे जाते हैं, और बोलने पर नुक्ता या चंद्रबिंदु अक्सर नहीं आता: मिलाते समय दोनों हटा देते हैं
const soft=w=>w.normalize("NFD").replace(/\u093c/g,"").replace(/\u0901/g,"\u0902").normalize("NFC");
// खोज के डिब्बे का नमूना: वही विषय चुनी हुई भाषा की लिपि में
const RANGE={bn:0x980,as:0x980,pa:0xa00,gu:0xa80,or:0xb00,ta:0xb80,te:0xc00,kn:0xc80,ml:0xd00,ur:0x600};
const lipiWord=(h,c)=>{const l=c==="en"?0:RANGE[c],x=l&&KHOJ.filter(([w,k])=>k===h&&w.codePointAt(0)>=l&&w.codePointAt(0)<l+256&&(l===0x600||w.codePointAt(0)<l+128)).pop();return c==="en"?{"पेंशन":"pension","शादी":"marriage","बीमा":"insurance"}[h]:x?x[0]:h};
const topic=w=>WORDS.find(x=>x[0].test(soft(khoj(w))));
const WORDS=[[/^(पेंशन|पेन्शन)/,"pension"],[/^(शादी|विवाह|ब्याह|निकाह|shaadi|shadi|vivah)/,"marriage|vivah|wedding|kanyadan"],[/^(छात्रवृत्ति|वज़ीफ़ा|वजीफा|स्कॉलरशिप)/,"scholarship|stipend"],[/^(पढ़ाई|पढ़ाई|शिक्षा|स्कूल|padhai)/,"educat|scholar|school|student"],[/^(घर|मकान|आवास|ghar|makaan|makan)/,"hous|awas|awaas|home"],[/^(किसान|खेती|फसल|फ़सल|kheti|fasal)/,"farmer|kisan|krishi|agricultur|crop"],[/^(पशु|गाय|भैंस|डेयरी|दूध|pashu|gaay|bhains)/,"animal|cattle|dairy|cow|buffalo|milk|livestock|pashu"],[/^(बकरी|bakri)/,"goat|sheep"],[/^(मछली|मत्स्य|machhli)/,"fish"],[/^(मुर्गी|murgi)/,"poultry"],[/^(इलाज|बीमारी|अस्पताल|दवा|ilaaj|ilaj)/,"medical|health|treatment|hospital|arogya"],[/^(विकलांग|बिकलांग|विक्लांग|दिव्यांग|दिव्यंग|अपंग|अपाहिज|लंगड़|लूला|लाचार|अंधा$|अंधे|अंधी|अंधो|नेत्रहीन|दृष्टिहीन|बहर[ाे]|बहरी|बहरों|गूंग|मूक|बधिर|हैंडी?कै?प|viklang|viklaang|divyang|apang|apahij|handica|disab|andh[ae]$|behr[ae]|langd|goong)/,"disab|divyang|handicap|विकलांग|दिव्यांग"],[/^(विधवा|बेवा|vidhwa|vidhva)/,"widow|vidhva|destitute wom"],[/^(बेटी|बेटिय|बिटिया|बच्ची|कन्या|लड़की|लड़किय|beti|ladki)/,"girl|kanya|daughter|balika|ladli|beti"],[/^(बुज़ुर्ग|वृद्ध|बूढ़|बुढ़|बुड्ढ|सीनियर|buzurg|bujurg|budh[ae]$|budhape|boodh)/,"old age|senior citizen|elderly|vridh"],[/^(मज़दूर|मजदूर|श्रमिक|mazdoor|majdoor)/,"labour|labor|worker|shramik"],[/^(महिला|औरत|स्त्री|mahila|aurat)/,"wom[ae]n|mahila"],[/^(कर्ज़|कर्ज|लोन|ऋण|karz|karj)/,"loan|credit"],[/^(बीमा|bima)/,"insurance|bima"],[/^(बिजली|bijli)/,"electric|solar|power"],[/^(सोलर|पंप|सिंचाई|sinchai)/,"solar|pump|irrigat|tube ?well"],[/^(ट्रैक्टर|मशीन|औज़ार)/,"tractor|machin|equipment|implement"],[/^(मौत|मृत्यु|अंतिम)/,"death|funeral|antyesti|ex-?gratia"],[/^(गर्भ|प्रसव|जच्चा)/,"pregnan|maternity|matru|delivery"],[/^(साइकिल|साईकिल|cycle)/,"cycle"],[/^(बेरोज़गार|berozgar|berojgar)/,"unemploy|berojgar|berozgar|rozgar|बेरोज"],[/^(गरीब|बीपीएल|garib|gareeb|bpl)/,"\\bpoor|\\bbpl\\b|below poverty|गरीब"],[/^(छात्र|विद्यार्थी|student|chhatr)/,"student|scholar|छात्र"],[/^(दुकान|धंधा|कारोबार|व्यापार|बिज़नेस|dukan|dukaan|business)/,"shop|business|entrepreneur|enterprise|दुकान"],[/^(दलित|एससी|dalit)/,"scheduled caste|अनुसूचित जाति"],[/^(रोज़गार|रोजगार|नौकरी|rozgar|rojgar|naukri)/,"employ|rozgar|rojgar|job"],[/^(राशन|अनाज)/,"ration|food|grain"],[/^(शौचालय)/,"toilet|sanita|shauchalaya"],[/^(कारीगर|बुनकर)/,"artisan|weaver|craft|handloom"],[/^(अनाथ)/,"orphan"],[/^(खेल)/,"sport"]].map(([a,b])=>[RegExp(soft(a.source)),b]);
// बोलचाल में पूछी जाने वाली बड़ी योजनाएँ: ये सबसे ऊपर आती हैं, चाहे असली नाम कुछ और हो
const POPULAR=[["सीएम कमल|कमल योजना|cm kamal|kamal yoj","cm-kamal"],["सीएम युवा|युवा उद्यमी|cm yuva|yuva udyami","cm-yuva"],["सुकन्या|sukanya","ssy"],["नंदिनी|नन्दिनी|nandini","nandini-up mini-nandini-up"],["श्रम सम्मान|shram samman","vssy-up"],["आयुष्मान|आरोग्य|गोल्डन कार्ड|इलाज|ayushman|golden card","ab-pmjay"],["उज्ज्वला|उज्जवला|गैस|सिलेंडर|सिलिंडर|ujjwala|ujjawala|gas |cylinder|silindar","pmuy2 pmuy"],["किसान सम्मान|पीएम किसान|प्रधानमंत्री किसान|^किसान|सम्मान निधि|kisan samman|pm kisan|^kisan","pm-kisan kcc pmfby"],["किसान क्रेडिट|केसीसी|kisan credit|kcc","kcc"],["फसल बीमा|fasal bima","pmfby"],["आवास|घर बन|मकान|पक्का घर|^घर|awas yoj|awaas|ghar ban|makan","pmay-g pmay-u"],["विश्वकर्मा|सिलाई|vishwakarma|vishvakarma|silai","pmv"],["मुद्रा|mudra","pmmy"],["जन ?धन|jan ?dhan","pmjdy"],["सूर्य ?घर|सोलर|मुफ्त बिजली|बिजली|surya ?ghar|solar|bijli|bijlee","pmsgmb"],["अटल पेंशन|atal pension","apy"],["मातृ वंदना|मातृत्व|गर्भवती|matru vandana|garbhvati","pmmvy jsy1 jssk"],["जननी|janani","jsy1 jssk"],["जीवन ज्योति|jeevan jyoti","pmjjby"],["सुरक्षा बीमा|suraksha bima","pmsby"],["स्वनिधि|रेहड़ी|ठेला|ठेले|svanidhi|swanidhi","pm-svanidhi"],["मनरेगा|नरेगा|जॉब कार्ड|nrega|job card","mgnrega"],["राशन|अनाज|अन्न|ration|rashan","pm-gkay"],["शौचालय|स्वच्छ भारत|shauchalay|sauchalay|toilet","sbm-g-ii sbm-g-i"],["श्रम योगी|मानधन|shram yogi|maandhan","pm-sym pmkmdy"],["विधवा पेंशन|vidhwa pension|widow pension","ignwps"],["वृद्धावस्था|बुढ़ापा|वृद्ध पेंशन|बुजुर्ग|vridha","nsap-ignoaps"],["टीबी|क्षय|निक्षय|nikshay","nikshay"]].map(([a,b])=>[RegExp(soft(a),"i"),b.split(" ")]);
// दूसरी लिपि में लिखा "पीएम किसान" भी
const sounds=q=>roman(q.toLowerCase()).replace(/(^|\s)p[a-z]{0,3}\s?[ae]*m\s+ki(s|c)[a-z]*n/,"$1pm kisan");
const popular=q=>[...new Set(POPULAR.flatMap(([r,s])=>r.test(soft(q.trim()))||r.test(soft(q.trim().split(/\s+/).map(khoj).join(" ")))||r.test(sounds(q))?s:[]))];
// हिंदी में बोला नाम अंग्रेज़ी में लिखे नाम से मिलाना: "आयुष्मान" और "Ayushman"
const nameFold={};
const heard=(name,w)=>{const f=fold(w);return f.length>3&&(nameFold[name]??=name.split(/[^\p{L}\p{M}\p{N}]+/u).map(fold).filter(x=>x.length>3)).some(n=>n===f||f.length>4&&loose(n)===loose(f)&&loose(f).length>2||f.length>5&&n.length>5&&near1(n,f))};
let spokenPins=["",[]];// [खोज के शब्द, केंद्र की योजनाओं के slug, दूसरे राज्य में मिली योजना के नाम]
function terms(q){return q.trim().toLowerCase().split(/\s+/).filter(Boolean).map(w=>{const m=topic(w);const own=w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(m?m[1]+"|"+own:own,"i")})}

// भाव आने तक हेडर में बैलगाड़ी चलती है (scene.js; न हो तो कुछ नहीं)
function cart(on){if(window.gsScene)gsScene.load(on)}
function script(src,ready){const go=/^mandi\/(?!index)/.test(src);if(go)cart(true);return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=()=>ready()?ok():no();s.onerror=()=>{s.remove();no()};document.head.append(s)}).finally(()=>go&&cart(false))}
const DATA={},wait={};
// data/aur.js की योजनाएँ जुड़ती हैं; एक ही slug हो तो वहाँ वाली सही मानी जाती है
window.GS_LOAD=(k,rows)=>{const more=AUR[k]||[];DATA[k]=[...rows.filter(r=>!more.some(x=>x.s===r.s)),...more]};
// आवेदन: data/apply/<राज्य>.js में {slug:[ऑनलाइन आवेदन की साइट, फ़ॉर्म या सरकारी पेज]}, data/kaise/<राज्य>.js में तरीका (सिर्फ़ माँगने पर खुलता है)
const APPLY={},KAISE={};
window.GS_APPLY=o=>Object.assign(APPLY,o);
window.GS_KAISE=o=>Object.assign(KAISE,o);
function side(dir,k){const f="data/"+dir+"/"+slug(k)+".js";return wait[f]||(wait[f]=script(f,()=>true).catch(()=>{delete wait[f]}))}
function load(k){return Promise.all([loadData(k),k==="Central"&&isHi()&&centralHindi()])}
// केंद्र की योजनाओं के हिंदी नाम और अनुवाद; न खुलें तो सूची अंग्रेज़ी में चलती है
function centralHindi(){return wait.hiCentral||(wait.hiCentral=Promise.all(["naam","laabh","yojana"].map(f=>script("lang/"+f+"-central.js",()=>true))).catch(()=>{delete wait.hiCentral}))}
function loadData(k){
 if(DATA[k])return Promise.resolve();
 return wait[k]||(wait[k]=script("data/"+k.toLowerCase().replace(/[^a-z]+/g,"-")+".js",()=>DATA[k]).catch(e=>{delete wait[k];throw e}));
}
// जिन राज्यों की योजनाएँ हिंदी में हैं
const HINDI={},LAABH={},HINDISTATES=["Uttar Pradesh"];
window.GS_HINDI=o=>Object.assign(HINDI,o);
window.GS_LAABH=text=>text.trim().split("\n").forEach(l=>{const i=l.indexOf("|");LAABH[l.slice(0,i)]=l.slice(i+1)});
// [नाम, फ़ायदा, शर्तें, कागज़]; जिसका पूरा अनुवाद नहीं हुआ उसमें नाम और, जहाँ लिखा है, एक लाइन का फ़ायदा
const hindiScheme=s=>{const h=isHi()&&HINDI[s.s];return h&&!h[1]?[h[0],LAABH[s.s]||""]:h};
const inHindi=h=>!!h&&h.length>2;
let hits=[],shown=0,run=0;
let rajyaPucha=null;// सवाल में राज्य बोला गया हो तो खोज के वे शब्द जिनमें उस राज्य की योजनाएँ केंद्र वाली से पहले आती हैं
async function search(){
 const me=++run,st=$("state").value,lvl=$("lvl").value,need=lvl==="state"?[st]:lvl==="central"?["Central"]:[st,"Central"];
 if(need.some(k=>!DATA[k])){$("count").textContent=t("loading");$("list").replaceChildren();$("more").hidden=true}
 // एक फ़ाइल न खुले तो भी दूसरी की योजनाएँ दिखती हैं
 await Promise.allSettled(need.flatMap(k=>[load(k),side("apply",k)]));
 if(!need.some(k=>DATA[k])){if(me===run){hits=[];$("count").textContent=t("fail")}return}
 if(isHi()&&HINDISTATES.includes(st)&&!wait["hi "+st]){
  const f=st.toLowerCase().replace(/[^a-z]+/g,"-")+".js";
  // बोलचाल वाला रूप (bol-) न मिले तो भी सूची चलती है
  wait["hi "+st]=Promise.all([script("lang/yojana-"+f,()=>true),script("lang/bol-"+f,()=>true).catch(()=>{})]);
 }
 await (isHi()&&wait["hi "+st]||Promise.resolve()).catch(()=>{delete wait["hi "+st]});
 if(me!==run)return;
 let typed=$("q").value,naam="";
 // डिब्बे में राज्य का नाम भी लिखा हो तो वह योजना के नाम में नहीं खोजा जाता: राज्य ऊपर चुना जा चुका है
 if(book&&rajyaMein(shabd(typed),book)){naam=st;typed=planWords(typed).join(" ")}
 if(rajyaPucha===typed)naam=st;
 const said=typed.trim().split(/\s+/),q=terms(typed),c=$("cat").value,w=$("who").value,pins=[...popular(typed),...(spokenPins[0]===typed?spokenPins[1]:[])];
 hits=[];
 for(const k of need)for(const s of DATA[k]||[]){
  if(c&&!s.c.includes(c)||w&&!WHO[w](s))continue;
  let score=0,sirf=false;// sirf: सिर्फ़ मशहूर नाम (popular) से मिली, सारे शब्द इसमें नहीं हैं
  if(q.length){const x=hindiScheme(s)||["","",""],name=s.n+" "+x[0],all=name+" "+s.b+" "+s.e+" "+x[1]+" "+(x[2]||""),pin=k==="Central"?pins.indexOf(s.s):-1,mera=naam&&k===naam?200:0,yahi=mera&&spokenPins[0]===$("q").value&&spokenPins[2]?.includes(s.n),inName=q.map((r,i)=>r.test(name)||heard(name,said[i]));if(pin<0&&!yahi&&!q.every((r,i)=>inName[i]||r.test(all)))continue;score=inName.filter(Boolean).length+(pin<0?0:100-pin);score+=mera*(yahi?2:score?1:.7);sirf=pin>=0&&!q.every((r,i)=>inName[i]||r.test(all))}
  hits.push({s,central:k==="Central",score,sirf});
 }
 // एक जैसे मेल में पहले वे जो पूरी हिंदी में हैं
 const ready=h=>+inHindi(hindiScheme(h.s));
 hits.sort((a,b)=>b.score-a.score||a.central-b.central||ready(b)-ready(a));
 $("count").textContent=hits.length?t("found")+" "+hits.length.toLocaleString("en-IN"):t("none");
 $("list").replaceChildren();shown=0;more();
}
// अंग्रेज़ी पाठ की हर लाइन अलग, क्योंकि अनुवाद वाला विजेट लाइनें जोड़ देता है
function lines(text){const x=el("div","","en");x.lang="en";x.dir="ltr";text.split("\n").filter(l=>l.trim()).forEach(l=>x.append(el("p",l)));return x}
// "अप्लाई करें": ऑनलाइन वाली योजना में सीधे आवेदन की साइट, बाकी में इसी कार्ड पर तरीका
function applyTo(c,r,s,k){
 const [go,form]=s.a||s.h?[s.a]:APPLY[s.s]||[],box=el("div","","how");
 box.hidden=true;
 const open=async()=>{
  await side("kaise",k);
  const steps=!s.a&&!s.h&&KAISE[s.s];
  box.hidden=!!go&&!steps&&!form;
  if(box.firstChild&&box.firstChild.done)return;
  const top=el("h4",t("howap"));top.done=!!steps||!!s.h;box.replaceChildren(top);
  // तरीके में वेबसाइट या ऑनलाइन की बात हो तो "ऑनलाइन नहीं" नहीं कहते
  if(!go&&!s.h&&!steps)box.append(el("p",t("noap")));
  if(!go&&steps&&!/online|portal|website|e-?mail|https?:|www\./i.test(steps))box.append(el("p",t("offl")));
  if(s.h)box.append(el("p",t(s.h==="post"?"bank":"gp")));
  if(steps)box.append(lines(steps))
  if(form){const a=site(form);a.textContent=t("formpg");const q=el("div","","row");q.append(a);box.append(q)}
  // अनुवाद वाला विजेट नया पाठ अगले बदलाव पर ही देखता है
  setTimeout(()=>box.append(el("span")),700);
 };
 const b=go?site(go):el("button",t("apply"));
 b.textContent=t("apply");b.className="apply";
 if(!go){b.type="button";b.onclick=async()=>{if(box.hidden)await open();else box.hidden=true;b.setAttribute("aria-expanded",!box.hidden)};b.setAttribute("aria-expanded","false")}
 r.prepend(b);
 return {box,open};
}
// myScheme इन भाषाओं में साइट देता है
const MS=["hi","or","as","bn","gu","kn","ml","mr","pa","ta","te","ur"];
function more(){
 const code=$("lang").value,base="https://www.myscheme.gov.in/"+(MS.includes(code)?code+"/":"")+"schemes/";
 for(const {s,central} of hits.slice(shown,shown+20)){
  const hin=hindiScheme(s),full=inHindi(hin),name=hin?hin[0]:s.n,[ben,eli,doc]=full?hin.slice(1):[s.b,s.e,s.d];
  const c=el("div","","card"),h=el("h3",name),d=el("details"),r=el("div","","row"),i=CATS.indexOf(s.c[0]);
  const eng=(e,ok=full)=>{if(!ok){e.lang="en";e.dir="ltr"}return e},body=full?"txt":"en",noHindi=isHi()&&!full;
  c.append(el("span",central?t("center"):stateName($("state").value),"tag"));
  if(i>=0)c.append(el("span",t("c"+i),"tag"));
  c.append(eng(h,hin));
  if(noHindi&&hin&&hin[1])c.append(el("p",hin[1],"txt short"));
  if(noHindi)c.append(el("p","इसकी पूरी जानकारी अभी हिंदी में नहीं है।","txt short ifraw"));
  if(ben&&!(noHindi&&hin&&hin[1]))c.append(eng(el("p",ben.replace(/\n/g," "),body+" short"+(noHindi?" iftr":""))));
  const sm=el("summary");d.append(sm);
  if(noHindi)sm.append(el("span","अंग्रेज़ी में पढ़ें","ifraw"),el("span",t("open"),"iftr"));else sm.textContent=t("open");
  for(const [k,x] of [["b",ben],["e",eli],["d",doc]])d.append(el("h4",t(k)),!x?el("p",t("seesite")):full?el("p",x,body):lines(x));
  if(full||hin&&hin[1]){const b=el("button",t("listen"));b.type="button";b.onclick=()=>say(bolScheme(s.s,hin));r.append(b,stopper())}
  else{const b=el("button",t("listen"),$("lang").value==="en"?"":"iftr");b.type="button";b.onclick=async()=>{const me=++turn,n=c.querySelectorAll("h3,p.short:not(.ifraw)"+(d.open?",details h4,details p":""));await window.gsPoora?.(n);if(b.isConnected&&me===turn)say(onScreen(n))};r.append(b,stopper(b.className))}
  r.append(site(s.w||base+encodeURIComponent(s.s)));
  const how=applyTo(c,r,s,central?"Central":$("state").value);
  // ऑनलाइन वाली योजना का तरीका "फ़ायदा, शर्तें और कागज़" खोलने पर दिखता है
  d.addEventListener("toggle",()=>{if(d.open)how.open()});
  c.append(d,r,how.box);$("list").append(c);
 }
 shown=Math.min(shown+20,hits.length);$("more").hidden=shown>=hits.length;
}
$("more").onclick=more;
// लिखते-लिखते राज्य का नाम पूरा हो (उसके बाद और कुछ लिखा हो) तो वही राज्य चुना जाता है; "goa" से "goat" भी बन सकता है, इसलिए आख़िरी शब्द पर नहीं
async function rajyaChuno(q){const b=book||await names().catch(()=>null),x=b&&rajyaMein(shabd(q),b);if(x&&x.k!==$("state").value)toState(x.k)}
let timer;$("q").oninput=()=>{clearTimeout(timer);timer=setTimeout(async()=>{const q=$("q").value;if(/\S\s+\S/.test(q.trim()))await rajyaChuno(q.trim().replace(/\s+\S+$/,""));if($("q").value===q)search()},250)};
// योजना खोजने वाले डिब्बे में भाव पूछ लिया ("गुड़ का भाव") या कोई योजना न मिली: Enter दबाने पर वही जवाब जो ऊपर वाला डिब्बा देता है
$("q").onchange=async()=>{const q=$("q").value.trim();if(!q||!$("q").offsetParent)return;clearTimeout(timer);const b=await names().catch(()=>null);if(!b)return;if(!understand(q,b).price){await rajyaChuno(q);await search();if(hits.length||$("q").value.trim()!==q)return}ask(q)};
["cat","who","lvl"].forEach(k=>$(k).onchange=search);

// ---------- मंडी भाव ----------
// update-mandi.ps1 रोज़ mandi/<राज्य>.js लिखता है: [ज़िला, मंडी, फ़सल, किस्म, कम, ज़्यादा, आम, तारीख]
// फ़ाइल में: m [ज़िला, मंडी], c फ़सल, v किस्म, d तारीख, r [m, c, v, कम, ज़्यादा, आम, d]
const MANDI={},MARKETS={},CROPS={};
window.GS_MANDI=(k,x)=>{MARKETS[k]=x.m||[];MANDI[k]=(x.r||[]).map(([m,c,v,lo,hi,mid,d])=>[x.m[m][0],x.m[m][1],x.c[c],x.v[v],lo,hi,mid,x.d[d]]).filter(r=>r[6]>0)};
window.GS_CROPS=text=>text.trim().split("\n").forEach(l=>{const [names,...tr]=l.split("|");names.split(";").forEach(n=>CROPS[n]=tr)});
const CROPLANG=["hi","as","bn","gu","kn","ml","mr","ne","or","pa","ta","te","ur"];
const crop=n=>{const x=(CROPS[n]||[])[CROPLANG.indexOf($("lang").value)];return x||($("lang").value==="en"?n:(x=>window.gsWord?.(x)||x)(n.replace(/(\S)\(/g,"$1 (")))};
const PLACES={},KINDS={},KINDWORDS={},HINAME={};
window.GS_PLACES=(p,k,w)=>[[p,PLACES],[k,KINDS],[w,KINDWORDS]].forEach(([text,to])=>text.trim().split("\n").forEach(l=>{const i=l.lastIndexOf("=");to[l.slice(0,i)]=l.slice(i+1)}));
// मंडी का नाम वैसा ही जैसा सरकारी डेटा में है; हिंदी में सिर्फ़ हिंदी नाम, जहाँ पता है
const bare=n=>n.replace(/\s*\bAPMC$/i,"");
function hindiName(n){if(!HINAME.agra)for(const k in PLACES)HINAME[k.toLowerCase()]=PLACES[k];return HINAME[n.toLowerCase()]}
const local=n=>{const c=$("lang").value,h=c!=="en"&&hindiName(n);return h?lipi(h,c):""};
const place=n=>local(n)||akshar(n,$("lang").value);
const market=n=>{const h=local(bare(n));return h?h+(bare(n)===n?"":" "+lipi("एपीएमसी",$("lang").value)):akshar(n,$("lang").value)};
const slug=k=>k.toLowerCase().replace(/[^a-z]+/g,"-");
const day=d=>d.split("/").reverse().join("");
const newest=rows=>rows.reduce((a,r)=>day(r[7])>day(a)?r[7]:a,"01/01/2000");
function mapLink(m,d){const a=el("a",t("map"));a.target="_blank";a.rel="noopener";a.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([bare(m)+" Mandi",d,$("state").value].join(", "));return a}
// किस्म का हिंदी नाम: पूरा नाम पता हो तो वही, नहीं तो एक-एक शब्द (lang/places.js), बचा हुआ शब्द उच्चारण से
const hiKind=v=>KINDS[v]||(CROPS[v]||[])[0]||v.replace(/[A-Za-z]+/g,w=>KINDWORDS[w.toLowerCase()]||akshar(w,"hi")).replace("नंबर.","नंबर");
const letters=s=>s.toLowerCase().replace(/[^a-z]/g,"");
const noBracket=s=>s.replace(/\s*\(.*$/,"");
// किस्म का नाम चुनी हुई भाषा में; जहाँ किस्म की जगह फ़सल का ही नाम लिखा हो वहाँ खाली
const kind=(v,c)=>{
 if(/^other$/i.test(v)&&/basmati/i.test(c))v="Basmati";
 if(!v||v===c||/^(other|local)$/i.test(v))return"";
 const lang=$("lang").value,h=hiKind(v),own=CROPS[v]&&crop(v);
 if(noBracket(h)===noBracket((CROPS[c]||[])[0]||"")||!KINDS[v]&&letters(v).length>2&&letters(c).includes(letters(v)))return"";
 if(lang==="hi")return h;
 if(lang==="en")return v;
 if(own)return own===crop(c)?"":own;
 // "लोकवान" जैसा नाम अनुवाद नहीं माँगता, बस लिपि बदलती है; "Red" जैसे शब्द का अनुवाद anuvaad.js करता है
 return !/[a-z]{2}/.test(v)||loose(fold(h))===loose(fold(v))?lipi(h,lang):window.gsWord?.(v)||v;
};
// सूची में दिखने वाला नाम: यह कभी खाली नहीं होता
const kindName=(v,c)=>kind(v,c)||(!v||/^other$/i.test(v)?t("kother"):/^local$/i.test(v)?isHi()?"देसी":"Local":crop(c));
const rs=n=>"₹"+n.toLocaleString("en-IN");
// सरकारी डेटा में इकाई का खाना नहीं है। तौल वाली चीज़ों का भाव क्विंटल का होता है; जानवर, अंडे, नारियल, पान, फूल और
// ₹100 से कम वाले भाव की इकाई पक्की नहीं, इसलिए वहाँ इकाई नहीं लिखते।
const NOUNIT=/^(cow|bull|ox|calf|(she )?goat|sheep|ram|pigs?|hen|cock|duck|egg|(she|he) buffalo|betal leaves|(tender )?coconut|coconut seed|bamboo|lotus|lilly|orchid|tulip|carnation|anthorium|kakada|kankambra|raibel|delha|patti calcutta|bop)$|^(rose|marigold|jasmine|tube|chrysanthemum|gladiolus)|\bflower\b/i;
const sure=(n,c)=>n>=100&&!NOUNIT.test(c);
const perQ=(n,c)=>rs(n)+(sure(n,c)?" / "+t("perq"):"");
const perKg=n=>rs(n/100)+" / "+t("perkg");
const qkg=()=>"1 "+t("perq")+" = 100 "+t("perkg");
const span=(lo,hi,mid,c)=>rs(lo)+" – "+perQ(hi,mid<100?"egg":c);
let prices=[],pshown=0,prun=0;
// want: पूछने वाले डिब्बे से चुना हुआ ज़िला और फ़सल
let want=null;
function options(id,first,items){let v=$(id).value;if(want)v=(items.find(([x,l])=>id==="dist"?x===want.dist:id==="vari"?l===want.kind:want.crops.some(c=>crop(c)===l))||[""])[0];$(id).replaceChildren(new Option(first,""),...items.map(([x,l])=>new Option(l,x)));$(id).value=items.some(i=>i[0]===v)?v:""}
async function showMandi(){
 const me=++prun,k=slug($("state").value);
 $("mlist").replaceChildren();$("mmore").hidden=true;$("mmsg").textContent=t("loading");
 if(!CROPS.Wheat)await script("lang/crops.js",()=>CROPS.Wheat).catch(()=>{});
 if(!PLACES.Agra)await script("lang/places.js",()=>PLACES.Agra).catch(()=>{});
 if(!MSP)await script("data/msp.js",()=>MSP).catch(()=>{});
 if(!MANDI[k])await script("mandi/"+k+".js",()=>MANDI[k]).catch(()=>{});
 if(me!==prun)return;
 const all=MANDI[k]||[],ms=MARKETS[k]||[];
 $("mform").hidden=!all.length||$("mandi").hidden;
 if(!all.length){$("varibox").hidden=true;$("mmsg").textContent=t("m1");return}
 const uniq=a=>[...new Set(a)].sort();
 options("dist",t("alld"),uniq(ms.map(r=>r[0])).map(x=>[x,place(x)]).sort((a,b)=>a[1].localeCompare(b[1])));
 const near=all.filter(r=>!$("dist").value||r[0]===$("dist").value);
 // एक ही हिंदी नाम वाली फ़सलें सूची में एक बार आती हैं
 options("crop",t("allc"),[...new Map(uniq(near.map(r=>r[2])).map(x=>[crop(x),x]))].map(([l,x])=>[x,l]).sort((a,b)=>a[1].localeCompare(b[1])));
 const one=$("crop").value,rows=near.filter(r=>!one||crop(r[2])===crop(one)),label=r=>kindName(r[3],r[2]);
 // किस्म की सूची तभी, जब फ़सल चुनी हो और उसकी एक से ज़्यादा किस्में हों। दो सरकारी नामों का एक ही नाम बने तो एक बार
 const kinds=one?[...new Map(rows.map(r=>[label(r),r[3]+"|"+r[2]]).sort((a,b)=>a[1]<b[1]?1:-1))].map(([l,x])=>[x,l]).sort((a,b)=>a[1].localeCompare(b[1])):[];
 options("vari",t("allv"),kinds.length>1?kinds:[]);$("varibox").hidden=kinds.length<2||$("mandi").hidden;
 want=null;
 const only=(kinds.find(x=>x[0]===$("vari").value)||[])[1];
 prices=oneEach(rows).filter(r=>!only||label(r)===only).sort((a,b)=>crop(a[2]).localeCompare(crop(b[2]))||b[6]-a[6]);
 const here=ms.filter(m=>m[0]===$("dist").value);
 $("mmsg").textContent=(here.length?t("items")+": "+here.length+" · ":"")+(prices.length?t("asof")+": "+newest(prices):"");
 queue=[];pshown=prices.length;
 const daam=one&&sarkari(one);
 if(daam&&prices.length){patti(daam);return}
 if(here.length)byMarket(here);
 else if(one)byMarket([...new Map(prices.map(r=>[r[0]+"|"+r[1],[r[0],r[1]]])).values()]);
 else{pshown=0;moreMandi()}
}
// ज़िला या फ़सल चुनने पर: हर मंडी का अलग कार्ड, उसके अपने भाव के साथ। फ़सल चुनी हो तो कार्ड में उसकी सारी किस्में
let queue=[];
function byMarket(here){
 const one=$("crop").value,rowsOf={};for(const r of prices)(rowsOf[r[0]+"|"+r[1]]??=[]).push(r);
 queue=here.map(([d,m])=>({d,m,rows:rowsOf[d+"|"+m]||[]}));
 queue.sort((a,b)=>!a.rows.length-!b.rows.length||(one&&a.rows.length?b.rows[0][6]-a.rows[0][6]:b.rows.length-a.rows.length)||a.m.localeCompare(b.m));
 // ज़िले की सारी मंडियाँ एक साथ, पूरे राज्य की बीस-बीस
 moreMarkets($("dist").value?queue.length:20);
}
function moreMarkets(count){
 const one=$("crop").value;
 for(const {d,m,rows} of queue.splice(0,count)){
  const e=el("div","","card"),r=el("div","","row");
  e.append(el("h3",market(m)),el("p",place(d)+", "+stateName($("state").value)));
  if(!rows.length)e.append(el("p",t(one?"nocr":"nomk"),"note"));
  else{
   if(one){const h=el("h4");h.append(pic(one),el("span",crop(one)));e.append(h)}
   e.append(el(one?"p":"h4",t("usual")+(rows.some(x=>sure(x[6],x[2]))?" ("+qkg()+")":"")));
   const box=el("div"),b=el("button",t("more"),"go alt");let n=0;
   const add=()=>{for(const x of rows.slice(n,n+10))box.append(one?kindItem(x):item(x));n+=10;b.hidden=n>=rows.length};
   b.type="button";b.onclick=add;add();e.append(box,b);
   const s=el("button",t("listen"));s.type="button";
   s.onclick=()=>say(rows.length>1?bolMarketList(m,rows.slice(0,10),rows.length>10):bolPrice(rows[0]));
   r.append(s,stopper());
  }
  r.append(mapLink(m,d));e.append(r);$("mlist").append(e);
 }
 $("mmore").hidden=!queue.length;
}
// एक मंडी में एक ही चीज़ कई बार आए तो हर किस्म का नाम साथ आता है; नाम भी एक जैसे हों तो सबसे नया भाव
function oneEach(rows){
 const count={},best=new Map(),name=r=>r[0]+"|"+r[1]+"|"+crop(r[2]);
 for(const r of rows)count[name(r)]=(count[name(r)]||0)+1;
 for(const r of rows){
  const known=kind(r[3],r[2]),full=kindName(r[3],r[2]),raw=count[name(r)]>1&&!known&&full!==crop(r[2])?full:"",id=name(r)+"|"+(known||raw),x=[...r.slice(0,8),raw],old=best.get(id);
  if(!old||day(r[7])>day(old[7]))best.set(id,x);
 }
 return[...best.values()];
}
// सरकारी दाम (data/msp.js)। फ़सल का वही दाम जिसका साल अभी चल रहा है; साल निकल जाए और नया न हो तो कुछ नहीं दिखता।
// फ़ोन की घड़ी पीछे हो तो सबसे नए भाव की तारीख मानी जाती है
let MSP=null;
window.GS_MSP=x=>MSP=x;
const ulti=d=>d.split("-").reverse().join("/");
function sarkari(c){
 const x=(MSP||[]).find(m=>m.c.includes(c));if(!x)return null;
 const d=new Date(),p=n=>String(n).padStart(2,"0"),phone=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()),all=MANDI[slug($("state").value)]||[],data=all.length?newest(all).split("/").reverse().join("-"):"",aaj=phone>data?phone:data;
 const now=x.s.find(s=>s[0]<=aaj&&aaj<=s[1]);
 return now?{x,rates:now.slice(2),to:now[1],next:x.s.find(s=>s[0]>now[1])}:null;
}
const bhar=(k,o)=>t(k).replace(/\{(\w)\}/g,(_,c)=>o[c]);
const naapo=(r,m)=>m.x.c.includes(r[2])&&!m.x.no?.test(r[3])&&sure(r[6],r[2]);
const farak=(mid,rate)=>mid===rate?t("mspq"):bhar(mid>rate?"mspm":"mspl",{p:rs(Math.abs(mid-rate))});
const daamNaam=(m,i)=>m.x.g?t(m.x.g[i])+": ":"";
const agla=m=>m.next&&bhar("mspfrom",{d:ulti(m.next[0]),p:m.next.slice(2).map(rs).join(", ")});
const daamLine=m=>t("mspt")+": "+m.rates.map((p,i)=>daamNaam(m,i)+rs(p)).join(", ")+" / "+t("perq")+" ("+bhar("mspto",{d:ulti(m.to)})+")";
// एक भाव की पट्टी; छूने पर कम-ज़्यादा, किलो का भाव, सरकारी दाम से फ़र्क, सुनना और नक्शा खुलता है
function tile(r,m,cls){
 const [d,n,c,v,lo,hi,mid,date,raw]=r,e=el("details","","tile "+cls),s=el("summary"),a=el("span"),k=kind(v,c)||raw,b=el("button",t("listen")),w=el("div","","row"),small=el("small");
 a.append(el("strong",market(n)));if(!$("dist").value)a.append(el("small",place(d)));
 if(k)small.append(el("span",k),el("span"," · "));small.append(el("span",date));a.append(small);
 s.append(a,el("strong",rs(mid),"bhav"));e.append(s);
 if(cls!=="alag")for(const [i,p] of m.rates.entries())e.append(el("p",t("mspt")+(m.x.g?", "+t(m.x.g[i]):"")+" "+rs(p)+": "+farak(mid,p)));
 if(lo!==hi)e.append(el("p",t("range")+": "+span(lo,hi,mid,c)));
 e.append(el("p",sure(mid,c)?perKg(mid)+" ("+qkg()+")":t("unitno")));
 b.type="button";b.onclick=()=>say(bolPrice(r));w.append(b,stopper(),mapLink(n,d));e.append(w);return e;
}
// भाव ऊपर से नीचे, बीच में सरकारी दाम की पट्टी। दो दाम वाली फ़सल में दोनों के बीच के भाव अलग दिखते हैं: किस्म का अंदाज़ा नहीं लगाते
function patti(m){
 const list=$("mlist"),ok=prices.filter(r=>naapo(r,m)).sort((a,b)=>b[6]-a[6]),low=Math.min(...m.rates),top=Math.max(...m.rates);
 const up=ok.filter(r=>r[6]>=top),mid=ok.filter(r=>r[6]<top&&r[6]>=low),down=ok.filter(r=>r[6]<low),odd=prices.filter(r=>!naapo(r,m));
 const group=(rows,title,cls)=>{
  if(!rows.length)return;
  const box=el("div"),b=el("button",t("more"),"go alt");let n=0;
  // ऊपर बहुत भाव हों तो पहले पाँच, ताकि सरकारी दाम की पट्टी जल्दी दिखे
  const add=()=>{const k=!n&&cls==="upar"&&rows.length>10?5:10;box.append(...rows.slice(n,n+k).map(r=>tile(r,m,cls)));n+=k;b.hidden=n>=rows.length};
  b.type="button";b.onclick=add;add();list.append(el("h3",t(title)+" ("+rows.length+")","mspsir "+cls),box,b);
 };
 const band=ids=>{
  const e=el("div","","mspband"),a=el("div"),p=el("div","","rate");
  a.append(el("strong",t("mspt")),el("small",bhar("mspto",{d:ulti(m.to)})));
  if(m.next)a.append(el("small",agla(m)));
  for(const i of ids){const x=el("span");if(m.x.g)x.append(el("small",t(m.x.g[i])));x.append(el("strong",rs(m.rates[i])));p.append(x)}
  e.append(a,p);list.append(e);
 };
 const order=m.rates.map((_,i)=>i).sort((a,b)=>m.rates[b]-m.rates[a]);
 const h=el("h3");const hs=el("span");h.className="mspfasal";hs.append(el("span",crop($("crop").value)),el("small",qkg()));h.append(pic($("crop").value),hs);list.append(h);
 group(up,up.some(r=>r[6]===top)?"mspeq":"mspup","upar");
 if(mid.length){band(order.slice(0,1));group(mid,"mspmid","beech");band(order.slice(1))}else band(order);
 group(down,"mspdn","neeche");
 const r=el("div","","row"),b=el("button",t("listen"));b.type="button";b.onclick=()=>say(bolPatti(m,up,mid,down));r.append(b,stopper());
 list.append(el("p",t("mspnote"),"hint"),r);
 group(odd,"mspno","alag");
 $("mmore").hidden=true;
}
function bolPatti(m,...groups){
 const out=[bolName(crop($("crop").value))+", "+t("mspt")+": "+m.rates.map((p,i)=>daamNaam(m,i)+bolRs(p)).join(", ")+", "+bhar("mspto",{d:bolDate(ulti(m.to))})+"."];
 groups.forEach((g,i)=>{if(g.length)out.push(t(i===0&&g.some(r=>r[6]===Math.max(...m.rates))?"mspeq":["mspup","mspmid","mspdn"][i])+": "+g.length+".",...g.slice(0,2).map(r=>bolRow(r)))});
 return [...out,t("mspnote")].join(" ");
}
// हर फ़सल के आगे छोटा चित्र: पहला मेल जीतता है, न मिले तो पौधा
const PICS=[
 [/^gur\b|jaggery/i,"gur"],[/^cotton(?! seed)|^kapas/i,"kapas"],
 [/sugarcane/i,"🎋"],[/^sugar/i,"🍬"],[/\boil\b|ghee/i,"🥫"],
 [/sweet potato/i,"🍠"],[/potato/i,"🥔"],[/onion/i,"🧅"],[/garlic/i,"🧄"],[/tomato/i,"🍅"],[/brinjal/i,"🍆"],
 [/chil|capsicum|pepper/i,"🌶️"],[/carrot/i,"🥕"],[/cauliflower|broc/i,"🥦"],[/cabbage|spinach|lea(f|ves)|methi|saag/i,"🥬"],
 [/pumpkin/i,"🎃"],[/water ?melon/i,"🍉"],[/melon|papaya/i,"🍈"],[/cucum|gourd|kheera|squash|bhindi|tinda|tori/i,"🥒"],
 [/lemon|^lime/i,"🍋"],[/banana/i,"🍌"],[/pineapple/i,"🍍"],[/apple$|^apple/i,"🍎"],[/mango/i,"🥭"],[/grapes/i,"🍇"],
 [/orange|mousambi|kinnow/i,"🍊"],[/pear|marasebu|guava/i,"🍐"],[/peach/i,"🍑"],
 [/coconut/i,"🥥"],[/groundnut/i,"🥜"],[/mushroom/i,"🍄"],[/fish/i,"🐟"],[/^egg$/i,"🥚"],
 [/^cow$|calf/i,"🐄"],[/^(bull|ox)$/i,"🐂"],[/buffalo/i,"🐃"],[/goat/i,"🐐"],[/sheep|^ram$/i,"🐑"],[/^pigs?$/i,"🐖"],[/^(hen|cock)$/i,"🐔"],[/^duck$/i,"🦆"],
 [/rose/i,"🌹"],[/flower|marigold|jasmine|chrys|lily|lotus|orchid|mustard|sunflower/i,"🌼"],
 [/^(fire)?wood|bamboo/i,"🌳"],[/\brice/i,"🍚"],[/wheat|paddy|bajra|jowar|barley|millet|ragi/i,"🌾"],[/maize/i,"🌽"],
 [/dal\b|gram|arhar|lentil|masur|urd|moong|beans?|soyabean|lobia/i,"🥣"]
];
const DRAWN={
 gur:'<path d="M3 11l9-5 9 5v7l-9 4-9-4z" fill="#8a5317"/><path d="M3 11l9 4 9-4-9-5z" fill="#c9862b"/><path d="M12 15v7" stroke="#6b3f10"/>',
 kapas:'<path d="M12 22v-8M12 18l-6-4M12 18l6-4" stroke="#6b4a2b" stroke-width="2" fill="none"/><g fill="#fff" stroke="#8a9a90"><circle cx="8" cy="10" r="4.5"/><circle cx="16" cy="10" r="4.5"/><circle cx="12" cy="6.5" r="4.5"/></g>'
};
function pic(name){
 const e=el("span","","pic"),p=(PICS.find(x=>x[0].test(name))||[0,"🌱"])[1];
 e.setAttribute("aria-hidden","true");
 if(DRAWN[p])e.innerHTML='<svg viewBox="0 0 24 24" width="1em" height="1em">'+DRAWN[p]+'</svg>';else e.textContent=p;
 return e;
}

function item([,,c,v,lo,hi,mid,date,raw]){
 const e=el("div","","item"),a=el("span",crop(c)),k=kind(v,c)||raw;
 const amt=el("span","","amt"),ok=sure(mid,c);amt.append(el("strong",perQ(mid,c)));if(ok)amt.append(el("small",perKg(mid)));
 if(k)a.append(el("small",k));
 if(lo!==hi)a.append(el("small",span(lo,hi,mid,c)));
 a.append(el("small",t("asof")+": "+date));
 if(!ok)a.append(el("small",t("unitno")));
 e.append(pic(c),a,amt);return e;
}
// एक किस्म की लाइन: कम, ज़्यादा और आम भाव, अपनी तारीख के साथ
function kindItem([,,c,v,lo,hi,mid,date]){
 const e=el("div","","item"),a=el("span",""),amt=el("span","","amt"),ok=sure(mid,c);
 a.append(el("strong",kindName(v,c)),el("small",t("range")+": "+rs(lo)+" – "+rs(hi)),el("small",t("asof")+": "+date));
 amt.append(el("strong",perQ(mid,c)));if(ok)amt.append(el("small",perKg(mid)));else a.append(el("small",t("unitno")));
 e.append(a,amt);return e;
}
function moreMandi(){
 if(queue.length)return moreMarkets(20);
 for(const [d,m,c,v,lo,hi,mid,date,raw] of prices.slice(pshown,pshown+20)){
  const e=el("div","","card"),b=el("button",t("listen")),r=el("div","","row"),where=market(m),k=kind(v,c)||raw;
  const p=el("p"),big=el("strong",rs(mid),"price");p.append(big,sure(mid,c)?" / "+t("perq"):"");
  const h=el("h3");h.append(pic(c),el("span",crop(c)+(k?" · ":"")));if(k)h.append(el("span",k));
  e.append(h,el("p",where),el("p",place(d)+", "+stateName($("state").value)),el("p",t("usual")),p,el("p",sure(mid,c)?perKg(mid)+" ("+qkg()+")":t("unitno")));
  p.style.margin="0";
  if(lo!==hi)e.append(el("p",t("range")+": "+span(lo,hi,mid,c)));
  e.append(el("p",t("asof")+": "+date));
  b.type="button";b.onclick=()=>say(bolPrice([d,m,c,v,lo,hi,mid,date,raw]));
  r.append(b,stopper(),mapLink(m,d));e.append(r);$("mlist").append(e);
 }
 pshown=Math.min(pshown+20,prices.length);$("mmore").hidden=pshown>=prices.length;
}
$("mmore").onclick=moreMandi;
// खाने बदलने पर पुराने सवाल का जवाब नतीजों के ऊपर नहीं रहता। Chrome छिपते हुए डिब्बे पर भी change भेजता है, वह नहीं गिनते
for(const id of ["sform","mform","varibox"])for(const e of ["input","change"])$(id).addEventListener(e,x=>{if(x.target.offsetParent&&!$("ans").hidden){$("ans").hidden=true;hush()}});
$("dist").onchange=showMandi;
// खाने ऊपर हैं और भाव नीचे: फ़सल या किस्म चुनते ही भाव सामने लाते हैं। एक से ज़्यादा किस्में हों तो "किस्म चुनें" भी सामने रहता है
$("crop").onchange=async()=>{await showMandi();if($("crop").value)front($($("varibox").hidden?"mmsg":"varibox"))};
$("vari").onchange=async()=>{await showMandi();front($("mmsg"))};

// उदाहरण सिर्फ़ हिंदी में; "सभी योजनाएँ" पर नहीं, वहाँ पूछने के ठीक नीचे खोजने के खाने हैं
function examples(){$("egs").hidden=!isHi()||!$("all").hidden}
function show(tab){
 hush();
 $("voice").hidden=true;
 if(window.gsScene)gsScene.tab(tab);
 // "yojana" (मेरी योजना) और "all" (सभी योजनाएँ) एक ही पन्ने पर हैं; "yojana" माँगने पर उसका फ़ॉर्म खुल जाता है
 const page=tab==="yojana"?"all":tab;if(tab==="yojana")$("mere").open=true;
 document.querySelectorAll("nav button").forEach(x=>{const on=x.dataset.tab===page;x.setAttribute("aria-pressed",on);$(x.dataset.tab).hidden=!on});
 $("yojana").hidden=page!=="all";$("wform").hidden=$("wupar").hidden=tab!=="mausam";
 if(tab!=="mandi")$("mform").hidden=$("varibox").hidden=true;
 $("sform").hidden=page!=="all";examples();
 if(tab==="yojana"){search();return Promise.resolve()}
 return tab==="all"?search():tab==="mandi"?showMandi():showMausam();
}
const front=e=>e.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
// बटन सबसे ऊपर हैं और उनका पन्ना नीचे, इसलिए दबाने पर पन्ना सामने लाते हैं
document.querySelectorAll("nav button").forEach(b=>b.onclick=async()=>{
 khatam(kaam);$("ans").hidden=true;const tab=b.dataset.tab,done=show(tab);
 if(tab!=="mandi"){front($(tab==="all"?"yojana":"wupar"));return}
 await done;
 if(!$("mandi").hidden)front($($("mform").hidden?"mandi":"mform"));
});

// ---------- मदद और सुझाव ----------
// सवाल यहाँ चुनी हुई भाषा में दिखते हैं और जवाब गूगल फ़ॉर्म में जाता है; नए जवाब की मेल फ़ॉर्म खुद भेजता है।
// PARTS के शब्द फ़ॉर्म के विकल्पों से हूबहू मिलने चाहिए ("आवाज़," में कॉमा फ़ॉर्म में ही है)। फ़ॉर्म के सवाल बदलें तो यहाँ भी बदलें,
// वरना जवाब चुपचाप खो जाएगा: गूगल यहाँ यह नहीं बताता कि जवाब दर्ज हुआ या नहीं।
const MADAD="https://docs.google.com/forms/d/e/1FAIpQLSdG_BRBUq7GIYwoxcitY47cYsp0HQ_RyXFBm1kvHGy-eshQPw/";
const PARTS=[["मंडी भाव","t3"],["योजना","t2"],["आवाज़,","speak"],["भाषा","lang"],["अप्लाई लिंक","apply"],["कुछ और","fbother"]];
$("madadlink").href=MADAD+"viewform";
$("fb").onsubmit=async e=>{
 e.preventDefault();
 const q=$("fbq").value.trim(),out=$("fbout");if(!q)return $("fbq").focus();
 $("fbsend").disabled=true;out.textContent="";
 try{
  await fetch(MADAD+"formResponse",{method:"POST",mode:"no-cors",credentials:"omit",referrerPolicy:"no-referrer",body:new URLSearchParams({"entry.662257197":q,"entry.768032870":$("fbpart").value,"entry.578744393":$("fbdist").value.trim(),"entry.1226444112":$("fbphone").value.trim()})});
  $("fb").reset();out.textContent=t("fbok");
 }catch{out.textContent=t("fbfail")}
 $("fbsend").disabled=false;
};

let bhashaBaari=0;
async function setLang(code){
 const me=++bhashaBaari;
 if(!TEXT[code])try{await script("lang/"+code+".js",()=>TEXT[code])}catch{code="hi"}
 if(me!==bhashaBaari)return;// इस बीच दूसरी भाषा चुन ली
 hush();
 L=TEXT[code];$("lang").value=code;store.set("lang",code);$("voice").hidden=true;
 document.documentElement.lang=code;document.documentElement.dir=code==="ur"?"rtl":"ltr";document.title=t("app");
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));$("paint").title=t("theme");$("paint").setAttribute("aria-label",t("theme"));nameOptions();
 $("ask").placeholder=t("askeg");examples();$("ans").hidden=true;
 fill("fbpart",[["","choose"],...PARTS]);$("fbout").textContent="";
 fill("cat",[["","all"],...CATS.map((c,i)=>[c,"c"+i])]);
 fill("who",[["","all"],...Object.keys(WHO).map(k=>[k,k])]);
 await taaza();
}
async function taaza(){results();if(!$("all").hidden)await search();if(!$("mandi").hidden)await showMandi();if(!$("mausam").hidden)await showMausam();else navMausam()}
// ---------- बोलकर या लिखकर पूछना ----------
// शब्दों को एक जैसे रोमन रूप में बदलते हैं, ताकि "शामली", "Shamli" और दूसरी लिपियाँ मिल सकें।
const CONS="k kh g gh n ch ch j jh n t th d dh n t th d dh n n p ph b bh m y r r l l l v sh sh s h".split(" ");
const VOWEL={5:"a",6:"a",7:"i",8:"i",9:"u",10:"u",11:"ri",14:"e",15:"e",16:"ai",17:"o",18:"o",19:"o",20:"au"};
const SIGN={62:"a",63:"i",64:"i",65:"u",66:"u",67:"ri",70:"e",71:"e",72:"ai",73:"o",74:"o",75:"o",76:"au",87:"au"};
const URDU={"ا":"a","آ":"a","ب":"b","پ":"p","ت":"t","ٹ":"t","ث":"s","ج":"j","چ":"ch","ح":"h","خ":"kh","د":"d","ڈ":"d","ذ":"z","ر":"r","ڑ":"r","ز":"z","ژ":"z","س":"s","ش":"sh","ص":"s","ض":"z","ط":"t","ظ":"z","ع":"a","غ":"g","ف":"f","ق":"k","ک":"k","ك":"k","گ":"g","ل":"l","م":"m","ن":"n","ں":"n","و":"o","ہ":"h","ھ":"h","ی":"i","ي":"i","ے":"e","ئ":"i"};
function roman(w){
 const a=[...w.normalize("NFC")];let out="",open=false;
 for(let i=0;i<a.length;i++){
  const cp=a[i].codePointAt(0);
  if(cp<0x900||cp>0xD7F){out+=URDU[a[i]]??a[i];open=false;continue}
  const o=(cp-0x900)%128,gur=cp>=0xA00&&cp<0xA80,ben=cp>=0x980&&cp<0xA00,mal=cp>=0xD00;
  let c=o>=21&&o<=57?CONS[o-21]:ben&&o===0x70?"r":ben&&o===0x71?"v":ben&&o===0x4E?"t":"";
  if(mal&&o>=0x7A){out+=["n","n","r","l","l","k"][o-0x7A];open=false;continue}
  if(c){
   if(a[i+1]&&(a[i+1].codePointAt(0)-0x900)%128===60&&a[i+1].codePointAt(0)>0x900){i++;c={d:"r",dh:"rh",ph:"f",j:"z"}[c]||c}
   const n=a[i+1]?a[i+1].codePointAt(0):0,no=n>=0x900&&n<=0xD7F?(n-0x900)%128:-1;
   open=!(SIGN[no]||no===77);out+=c+(open?"a":"");
  }else if(VOWEL[o]){out+=VOWEL[o];open=false}
  else if(SIGN[o]){out+=SIGN[o];open=false}
  else if(o===1||o===2||gur&&o===0x70){out+="n";open=false}
 }
 return open&&out.length>2?out.slice(0,-1):out;
}
const folded={};
function fold(w){return folded[w]??=roman(w.toLowerCase()).replace(/[^a-z0-9]/g,"").replace(/ch+/g,"C").replace(/ck|c|q/g,"k").replace(/C/g,"c").replace(/ph/g,"f").replace(/([ksgjtdbr])h/g,"$1").replace(/z/g,"j").replace(/w/g,"v").replace(/x/g,"ks").replace(/aa+/g,"a").replace(/ee+/g,"i").replace(/oo+/g,"u").replace(/a[iy](?!a)/g,"e").replace(/au|ou/g,"o").replace(/y/g,"i").replace(/m(?=[pb])/g,"n").replace(/(.)\1+/g,"$1")}
const loosed={};
function loose(s){return loosed[s]??=s.replace(/(?!^)[ah]/g,"").replace(/(.)\1+/g,"$1")}
function near1(a,b){// एक अक्षर तक का फ़र्क
 if(Math.abs(a.length-b.length)>1||a[0]!==b[0])return false;
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i);
}
const variants=n=>[...new Set([n,n.replace(/\(.*$/,""),...n.split(/[(),\/]/)])].map(x=>x.trim()).filter(x=>x.length>1);

let INDEX=null,ASKED=null;
window.GS_INDEX=x=>{INDEX=x};
window.GS_ASK=(...a)=>{ASKED=a.map(x=>x.normalize("NFC").trim().split("\n"))};
// बाकी लिपियों की आम वर्तनी, जो आवाज़ के मिलान (rajyaKa) से नहीं पकड़ी जाती
const RAJYALIPI={"Uttar Pradesh":"உத்தர பிரதேசம்,உத்தரப் பிரதேசம்,உத்தரபிரதேச,اتر پردیش,یوپی","Madhya Pradesh":"மத்திய பிரதேசம்,மத்தியப் பிரதேசம்,ମଧ୍ୟ ପ୍ରଦେଶ,ਮੱਧ ਪ੍ਰਦੇਸ਼,مدھیہ پردیش","Himachal Pradesh":"இமாச்சலப் பிரதேசம்,இமாச்சல பிரதேசம்,ஹிமாச்சல பிரதேசம்,ہماچل پردیش,ہماچل","Arunachal Pradesh":"اروناچل پردیش,اروناچل","Andhra Pradesh":"ஆந்திரப் பிரதேசம்,ஆந்திர பிரதேசம்,ஆந்திரா,آندھرا پردیش,آندھرا","Bihar":"பீகார்,بہار","Punjab":"پنجاب","Haryana":"ਹਰਿਆਣੇ,ஹரியானா,ہریانہ","Rajasthan":"راجستھان","Gujarat":"گجرات","Maharashtra":"மகாராஷ்டிரா,மகாராஷ்டிர,مہاراشٹر,مہاراشٹرا","Delhi":"ഡൽഹി,دہلی,دلی","Goa":"گوا,கோவா,గోవా,ಗೋವಾ,ഗോവ,গোয়া,গোৱা,ଗୋଆ,ਗੋਆ,ગોવા","Kerala":"کیرالہ,کیرلا,கேரளா,కేరళ,ಕೇರಳ,কেরালা,কেৰালা","Karnataka":"کرناٹک","Tamil Nadu":"ತಮಿಳುನಾಡ,தமிழ்நாட்,தமிழக,ತಮಿಳುನಾಡು,തമിഴ്നാട്,তামিলনাড়ু,তামিলনাডু,تمل ناڈو,تامل ناڈو","Telangana":"তেলেঙ্গানা,ତେଲେଙ୍ଗାନା,తెలంగాణ,تلنگانہ","West Bengal":"ਪੱਛਮੀ ਬੰਗਾਲ,مغربی بنگال,بنگال,மேற்கு வங்காளம்,மேற்கு வங்கம்,పశ్చిమ బెంగాల్,ಪಶ್ಚಿಮ ಬಂಗಾಳ,പശ്ചിമ ബംഗാൾ,বাংলা","Odisha":"ਉੜੀਸਾ,ओड़िशा,اڑیسہ,اوڈیشہ,ஒடிசா,ఒడిశా,ఒరిస్సా,ಒಡಿಶಾ,ഒഡീഷ,ওড়িশা,উড়িষ্যা","Assam":"آسام,அசாம்,அஸ்ஸாம்,అస్సాం,ಅಸ್ಸಾಂ,അസം,ଆସାମ,ਅਸਾਮ,આસામ,আসাম","Jharkhand":"جھارکھنڈ","Chhattisgarh":"چھتیس گڑھ,छत्तीसगढ,சத்தீஸ்கர்,ఛత్తీస్గఢ్,ಛತ್ತೀಸ್ಗಢ,ഛത്തീസ്ഗഢ്,છત્તીસગઢ,ਛੱਤੀਸਗੜ੍ਹ,ଛତିଶଗଡ଼","Chandigarh":"چنڈی گڑھ,चंडीगढ,சண்டிகர்,చండీగఢ్,ಚಂಡೀಗಢ,ചണ്ഡീഗഢ്,ચંડીગઢ,ਚੰਡੀਗੜ੍ਹ,ଚଣ୍ଡିଗଡ଼","Uttarakhand":"اتراکھنڈ","Jammu and Kashmir":"جموں و کشمیر,جموں کشمیر,کشمیر","Ladakh":"لداخ","Lakshadweep":"لکشدیپ,ଲକ୍ଷଦ୍ୱୀପ","Puducherry":"پڈوچیری,புதுவை","Sikkim":"سکم","Manipur":"منی پور","Meghalaya":"میگھالیہ","Mizoram":"میزورم","Nagaland":"ناگالینڈ","Tripura":"تریپورہ","Dadra & Nagar Haveli and Daman & Diu":"दादरा नगर हवेली,दादरा और नगर हवेली,दमन दीव,दमन और दीव,दमन दीउ,दादरा,दमण,Dadra Nagar Haveli,Daman Diu,Dadra,Daman"};
const STATESAY={"Uttar Pradesh":"यूपी,उप्र,UP,U.P.","Madhya Pradesh":"एमपी,MP","Himachal Pradesh":"हिमाचल,Himachal,HP","Andhra Pradesh":"आंध्र,Andhra","West Bengal":"बंगाल,Bengal,Bangal","Tamil Nadu":"Tamilnadu,तमिल नाडु","Odisha":"उड़ीसा,Orissa,ओडिसा","Kerala":"Kerla","Gujarat":"Gujrat","Lakshadweep":"Lakshdweep,Lakshadeep","Jammu and Kashmir":"J&K,जम्मू कश्मीर,कश्मीर,Kashmir,Jammu Kashmir","Uttarakhand":"Uttrakhand,Uttarkhand,Uttaranchal,उत्तरांचल","Puducherry":"Pondicherry,पांडिचेरी","Arunachal Pradesh":"अरुणाचल,Arunachal","Chhattisgarh":"Chattisgarh","Andaman and Nicobar Islands":"अंडमान,Andaman","Delhi":"Dilli"};
let book=null;const books={};
// बन रही सूची दूसरी बार नहीं बनती
const making={};
async function names(){
 const lang=$("lang").value;
 if(!books[lang])await(making[lang]??=makeNames(lang).finally(()=>delete making[lang]));
 return book=books[lang];
}
async function makeNames(lang){
 await Promise.all([CROPS.Wheat||script("lang/crops.js",()=>CROPS.Wheat),PLACES.Agra||script("lang/places.js",()=>PLACES.Agra),INDEX||script("mandi/index.js",()=>INDEX),ASKED||script("lang/ask.js",()=>ASKED)]);
 const states=new Map(),crops=new Map(),other=new Map(),places=[],bySlug={};
 for(const k in STATES){bySlug[slug(k)]=k;for(const n of [k,STATES[k][0],HISTATE[k]||"",...(STATESAY[k]||"").split(","),...(RAJYALIPI[k]||"").split(",")])if(fold(n).length>1)states.set(fold(n),k)}
 const spot=(k,d,m,text)=>{for(const v of variants(text)){const f=fold(v);if(f.length>1&&!(m&&/^(north|south|east|west|grain|new mandi|f&v|sub yard|main|old)$/i.test(v)))places.push({k,d,m,f,l:loose(f)})}};
 for(const s in INDEX)for(const d in INDEX[s]){
  for(const n of [d,hindiName(d)])if(n)spot(bySlug[s],d,null,n);
  for(const m of INDEX[s][d])for(const n of [bare(m),hindiName(bare(m))])if(n)spot(bySlug[s],d,m,n);
 }
 for(const l of ASKED[0]){const i=l.indexOf(":");for(const p of l.slice(i+1).split(";")){const [en,hi]=p.trim().split("="),k=bySlug[l.slice(0,i)];PLACES[en]??=hi;HINAME[en.toLowerCase()]??=hi;for(const n of [en,hi])spot(k,en,null,n)}}
 for(const l of ASKED[1]){const i=l.indexOf("="),j=l.indexOf("/",i),s=l.slice(i+1,j),to=l.slice(j+1),d=INDEX[s]?.[to]?to:Object.keys(INDEX[s]||{}).find(x=>INDEX[s][x].includes(to));if(d)spot(bySlug[s],d,d===to?null:to,l.slice(0,i))}
 const same=n=>{const h=(CROPS[n]||[])[0];return h?Object.keys(CROPS).filter(x=>CROPS[x][0]===h):[n]};
 // "=" वाली कुंजी: हूबहू वही शब्द ("भेड़" और "बेर" का रोमन रूप एक है)
 const put=(m,k,c)=>{if(!m.has(k))m.set(k,c)},plain=x=>x.normalize("NFC").toLowerCase().split(/\s+/).filter(w=>w&&!STOP.has(w)).join(""),mine=CROPLANG.indexOf(lang);
 for(const n in CROPS)for(const x of [CROPS[n][mine],CROPS[n][0],n])if(x)put(crops,"="+plain(x.replace(/\(.*$/,"")),same(n));
 for(const l of ASKED[2]){const i=l.lastIndexOf("="),c=l.slice(0,i).split(";").flatMap(same);for(const w of l.slice(i+1).split(",")){put(crops,"="+plain(w),c);crops.set(fold(w),c)}}
 const add=(m,n,x)=>{for(const v of variants(x||""))for(const f of [fold(v),fold(plain(v))])if(f.length>2&&!/^(same|sam|other|whole|leaves)$/.test(f))put(m,f,same(n))};
 for(const pass of [n=>CROPS[n][mine],n=>CROPS[n][0],n=>n])for(const n in CROPS)add(crops,n,pass(n));
 for(const n in CROPS)CROPS[n].forEach((x,i)=>{if(i&&i!==mine&&!/mr|ne/.test(CROPLANG[i]))add(other,n,x)});
 books[lang]={states,crops,places,bySlug,all:new Map([...crops,...other])};
}

const set=s=>new Set(s.normalize("NFC").split(/\s+/));
const STOP=set("कैसे चलती चलाई are there which any schemes has બતાવો જણાવો કઈ છે માટે చెప్పండి ప్రభుత్వ ఏ ఉంది ఏమిటి அரசின் அரசு என்ன உள்ளது சொல்லுங்கள் بتاؤ بتائیں کون سی کے کی کا لیے ہے میں ਸਰਕਾਰ ਦੱਸੋ ਮੈਨੂੰ ਲਈ ਕਿਹੜੀ ਕਿਹੜੀਆਂ ਹੈ ਹਨ সরকারের জন্য কী আছে বলুন কোন दाखवा कोणती कोणत्या आहे आहेत ಹೇಳಿ ಯಾವ ಇದೆ എന്ത് ഏത് ਦੀਆਂ ਦੇ ਦੀ ਦਾ how much does cost किया किन्ना कतो सांगा सांग दस्सो इन ऑफ ऑफ़ द व्हाट वॉट इज इज़ टेल मी शो टुडे प्लीज किस्म किस्में किस्मों वैरायटी variety varieties kism का की के को में से पर है हैं हो था क्या कितना कितने कितनी बता बताओ बताइए बताएं बतादो दो दे दीजिए दिखाओ दिखाइए दिखा निकालो निकाल मुझे मुझको मेरा मेरे मेरी हम हमारे हमें आज कल अभी जो तो भी और या ये यह वो वह कौन कौनसी सी सा कहाँ कहां चाहिए लिए बारे वाला वाली वाले सब सबसे सारी सारे सभी चल रहा रही करो कर मिलेगी मिलेगा मिलती कृपया ज़रा जरा जिला ज़िला जिले ज़िले राज्य ka ki ke ko mein me mai se par hai hain ho kya kitna kitne kitni bata batao bataiye do de dijiye dikhao dikha nikalo mujhe mera mere meri aaj kal abhi jo toh to bhi aur ya ye yeh wo woh kaun kaunsi konsi si chahiye liye bare wala wali wale sab sabse sari sare sabhi chal raha rahi karo kar milegi milega zila jila district state rajya the of in for is what tell show please today a an and my i ஆகும் என்ன எவ்வளவு ఎంత ఏమిటి ఎలా ಎಷ್ಟು ಏನು എത്ര എന്ത് কত কি আজকের কতো કેટલો કેટલા શું છે ਕੀ ਕਿੰਨਾ ਦਾ ਦੀ ਦੇ ਵਿੱਚ ਹੈ काय किती आहे चा ची चे कति हो छ کا کی کے میں ہے کیا کتنا");
const PRICE=set("msp एमएसपी समर्थन प्राइस प्राइज प्राइज़ prize prise भाव भावों भाउ रेट दाम कीमत क़ीमत मूल्य दर मंडी मण्डी मंडियों मंडियाँ बाज़ार बाजार बाजारभाव किंमत bhav bhaav bhao bhaw bhau rate rates daam dam price prices kimat keemat qeemat mandi mandiyon market markets bazar bazaar दर");
const PRICE2=/^(এমএসপি|এমএছপি|એમએસપી|ਐਮਐਸਪੀ|எம்எஸ்பி|ఎంఎస్|ಎಂಎಸ್|എംഎസ്പി|ଏମଏସପି|দাম|দর|মূল্য|বাজার|বজাৰ|ভাব|ભાવ(?!નગર)|બજાર|ਭਾਅ|ਭਾਵ|ਮੰਡੀ|ਰੇਟ|விலை|சந்தை|ధర|మార్కెట్|ಬೆಲೆ|ದರ|ಮಾರುಕಟ್ಟೆ|വില|ചന്ത|ଦର|ଦାମ|ବଜାର|بھاؤ|بھاو|دام|قیمت|منڈی|ریٹ)/;
const PLAN=RegExp("योजना|yojana|yojna|yojnaa|scheme|स्कीम|পরিকল্পনা|প্রকল্প|আঁচনি|યોજના|ಯೋಜನೆ|പദ്ധതി|ଯୋଜନା|ਯੋਜਨਾ|ਸਕੀਮ|திட்ட|పథక|اسکیم|یوجنا".normalize("NFC"),"i");
const HELP=RegExp("पालन|(^|\\s)palan|पेंशन|पेन्शन|pension|छात्रवृत्ति|वज़ीफ़ा|वजीफा|scholarship|लोन|loan|कर्ज|karz|karj|ऋण|सब्सिडी|subsidy|अनुदान|बीमा|bima|insurance|राशन|ration|आवास|awas|शौचालय|toilet|शादी|shaadi|shadi|विवाह|इलाज|ilaj|पेंशन|সাহায্য|পেনশন|পেন্সন|પેન્શન|ಪಿಂಚಣಿ|പെൻഷൻ|ପେନସନ|ਪੈਨਸ਼ਨ|ஓய்வூதிய|పెన్షన్|پنشن".normalize("NFC"),"i");
// आम बोलचाल के शब्द जो जगह के नाम भी हैं: तभी जगह मानें जब आगे "में", "का" जैसा शब्द हो या वाक्य इन्हीं से शुरू हो
const DOUBT=set("gaia gaya puri kair salon mon una basti anand asan ait moth man sakti nirmal modi");
const AFTER=set("में का की के से जिला ज़िला जिले मंडी mein me ka ki ke zila jila district mandi");
// राज्य का नाम किसी भी लिपि में और प्रत्यय के साथ: "பஞ்சாப்", "पंजाबमधील", "পাঞ্জাবের"। तमिल लिपि में ब/प, द/त, ग/क, ज/च एक ही अक्षर हैं, इसलिए यहाँ भी एक माने जाते हैं
const dhwani=f=>loose(f.replace(/[bvf]/g,"p").replace(/d/g,"t").replace(/g/g,"k").replace(/j/g,"c"));
const rajyaYaad=new Map();
function rajyaKa(w,b){
 const f=fold(w);if(b.states.has(f))return b.states.get(f);
 if(!/[^\x00-\x7f]/.test(w)||f.length<4||b.crops.has("="+w)||b.crops.has(f)||khoj(w)!==w||b.places.some(p=>p.f===f))return null;
 if(rajyaYaad.has(w))return rajyaYaad.get(w);
 const suchi=/[\u0900-\u097f]/.test(w)?"rajyaDev":"rajya",milao=suchi==="rajya"?dhwani:loose;
 b[suchi]??=[...b.states].map(([x,k])=>[milao(x),k]).filter(([x])=>x.length>3).sort((x,y)=>y[0].length-x[0].length);
 const mool=[w];for(let i=0;i<2;i++)for(const x of [...mool])for(const j of [...Object.values(JUDA),/तील$|യിലെ$|ിലെ$|ിന്റെ$|ಿನ$/])mool.push(x.replace(j,""));
 if(/्या/.test(w))mool.push(w.replace(/्या(त|चा|ची|चे|च्या|ला|तील)?$/,"ा"));// "गोव्यातील" = गोवा
 if(f.length>6)mool.push(w.replace(/[\u0940\u093f\u0a40\u0ac0\u09c0]$/,""));// "पंजाबी" = पंजाब; "लाडकी" लद्दाख नहीं
 // छोटे नाम (गोवा, बिहार) सिर्फ़ प्रत्यय हटाकर हूबहू; लंबे मिलती आवाज़ से भी
 const saf=mool.map(fold).find(x=>b.states.has(x)),ds=mool.map(x=>milao(fold(x))),d=ds[0];
 const k=saf?b.states.get(saf):(b[suchi].find(([x])=>ds.includes(x))||b[suchi].find(([x])=>x.length>4&&d.startsWith(x)&&d.length-x.length<6)||[])[1]||null;
 rajyaYaad.set(w,k);return k;
}
// शब्दों की सूची में राज्य का नाम ("उत्तर प्रदेश" दो शब्द है): {k: राज्य, i: कहाँ से, n: कितने शब्द}
function rajyaMein(ws,b){
 ws=ws.map(x=>x.replace(/['’]s$/,""));
 // पहले हूबहू नाम, लंबे से छोटा; फिर मिलती आवाज़, छोटे से लंबा ("मध्य प्रदेश लाडली" में तीसरा शब्द राज्य का नहीं)
 for(const n of [3,2,1,-1,-2,-3])for(let i=0,m=Math.abs(n);i+m<=ws.length;i++){
  if(m===1&&ws[i]==="up"&&/^(start|stand|set|scale)$/.test(ws[i-1]))continue;
  const w=ws.slice(i,i+m).join(""),k=n>0?b.states.get(fold(w)):rajyaKa(w,b);if(!k)continue;
  // "पश्चिम बंगालमधील": पहला शब्द भी राज्य के नाम का है
  if(m===1&&i&&rajyaKa(ws[i-1]+w,b)===k&&!rajyaKa(ws[i-1],b))return{k,i:i-1,n:2};
  return{k,i,n:m};
 }
 return null;
}
const digits=s=>s.replace(/[०-९০-৯੦-੯૦-૯୦-୯௦-௯౦-౯೦-೯൦-൯]/g,c=>(c.codePointAt(0)-0x966)%128).replace(/[۰-۹]/g,c=>c.codePointAt(0)-0x6F0);

// वाक्य से राज्य, जगह और फ़सल निकालना
// मराठी और नेपाली में "का" शब्द से जुड़ा रहता है: "कांद्याचा", "गहुँको"
const bareWord=(w,b)=>{const x=/^(mr|ne)$/.test($("lang").value)&&!b.crops.has(fold(w))&&w.match(/^(.{2,}?)(चा|ची|चे|च्या|को)$/);if(x)return x[1];const y=!b.crops.has(fold(w))&&w.match(/^(.{2,}?)(का|की|के)$/);return y&&b.crops.has(fold(y[1]))?y[1]:w};
function understand(text,b){
 const raw=digits(text.normalize("NFC")).toLowerCase().split(/[\s,.?!।;:"“”]+/).filter(Boolean);
 const isPrice=w=>PRICE.has(w)||PRICE2.test(w),price=raw.some(isPrice);
 // "గృహ" या "ବିବାହ" जैसे शब्द योजना के विषय हैं: भाव न पूछा हो तो इन्हें फ़सल या जगह का नाम नहीं मानते
 const about=raw.filter(w=>!price&&khoj(w)!==w&&khoj(w)!=="लिए");
 let words=raw.map((w,i)=>({w,i,first:i===0,next:raw[i+1]})).filter(x=>!STOP.has(x.w)&&!/^(मौसम|mausam|weather)$/.test(x.w)&&!isPrice(x.w)&&!PLAN.test(x.w)&&khoj(x.w)!=="लिए"&&!about.includes(x.w)).map(x=>({...x,w:bareWord(x.w,b)}));
 const grams=n=>words.slice(0,Math.max(0,words.length-n+1)).map((x,i)=>{const w=words.slice(i,i+n).map(y=>y.w).join("");return{x,n,w,f:fold(w),i}});
 const tail=/[\u0980-\u0D7F]/.test(text),C=(tail||/[\u0600-\u06FF]/.test(text))?b.all:b.crops;
 const eat=g=>{words=words.filter((_,i)=>i<g.i||i>=g.i+g.n)};
 let state=null,spots=[],crops=[];
 const pick=(n,test,only,saf)=>{
  for(const g of grams(n)){
   if(saf&&words.slice(g.i,g.i+n).some(x=>b.crops.has("="+x.w)||b.crops.has(fold(x.w))))continue;
   if(only&&!only.test(g.x.next))continue;
   if(n===1&&DOUBT.has(g.f)&&!(g.x.first||AFTER.has(g.x.next)))continue;
   let hit=b.places.filter(p=>test(p,g.f));
   if(!hit.length)continue;
   const same=hit.filter(p=>p.f===g.f),here=state||$("state").value;
   // हूबहू नाम वाला, पर वह सिर्फ़ छोटी मंडी हो और वैसा ही सुनाई देने वाला ज़िला भी हो ("Colapur": कोल्लापुर मंडी या कोल्हापुर ज़िला), तो ज़िला
   if(same.some(p=>!p.m||p.k===here)||same.length&&!hit.some(p=>!p.m))hit=same;
   // ज़िला पहले; पर चुने हुए राज्य में सिर्फ़ उस नाम की मंडी हो तो वह भी
   const cur=state||$("state").value,own=hit.some(p=>!p.m&&p.k===cur);
   if(hit.some(p=>!p.m))hit=hit.filter(p=>!p.m||!own&&p.k===cur);
   eat(g);spots=hit;return true;
  }
 };
 const exact=(p,f)=>p.f===f||f.length>4&&p.l.length>3&&p.l===loose(f);
 const close=(p,f)=>f.length>5&&p.f.length>5&&near1(p.l,loose(f))&&p.l.length>4;
 for(let n=4;n>1&&!spots.length;n--)pick(n,(p,f)=>p.f===f);
 const kahan=rajyaMein(words.map(x=>x.w),b);if(kahan){state=kahan.k;eat(kahan)}
 // "कानपुर अरहर" "कानपुर शहर" जैसा सुनाई देता है: जिस टुकड़े में फ़सल का पूरा नाम हो वह मिलती-जुलती जगह नहीं
 for(let n=4;n>1&&!spots.length;n--)pick(n,exact,null,true);
 const crop1=test=>{for(let n=3;n;n--)for(const g of grams(n)){const c=test(g.f,g.w);if(c){crops.push(...c);eat(g);return true}}};
 const stem=f=>f.length>3&&/[aeiou]$/.test(f)?f.slice(0,-1):f;
 // "आंवला में", "राठ में": फ़सल जैसा नाम भी यहाँ जगह है
 if(!spots.length)pick(1,(p,f)=>p.f===f,/^(में|mein|me)$/);
 crop1((f,w)=>C.get("="+w))||crop1(f=>C.get(f))||tail&&crop1(f=>[...C].filter(([k])=>k.length>2&&f.length<=k.length+3&&f.startsWith(k)).sort((x,y)=>y[0].length-x[0].length)[0]?.[1]);
 if(!spots.length)pick(1,exact);
 if(!crops.length)crop1(f=>f.length>3&&[...C].find(([k])=>k.length>3&&stem(k)===stem(f))?.[1]);
 // दक्षिण की भाषाओं में नाम के आगे प्रत्यय जुड़ जाते हैं
 if(!crops.length&&tail)crop1(f=>f.length>4&&[...C].filter(([k])=>k.length>3&&f.startsWith(stem(k))).sort((x,y)=>y[0].length-x[0].length)[0]?.[1]);
 // भाव पूछा हो तो पहले चुने हुए राज्य का मिलता-जुलता नाम: "श्यामली" या "चामली" यहाँ शामली है, गुजरात की कोई मंडी नहीं
 const alike=(p,f)=>p.k===(state||$("state").value)&&f.length>4&&p.f.length>4&&near1(p.f.replace(/^c/,"s"),f.replace(/^c/,"s"));
 if(!spots.length&&price)for(let n=2;n&&!spots.length;n--)pick(n,alike);
 if(!spots.length)for(let n=4;n&&!spots.length;n--)pick(n,close,null,n>1);
 if(!spots.length&&tail)pick(1,(p,f)=>p.l.length>4&&loose(f).startsWith(p.l));
 // मिलता-जुलता नाम तभी फ़सल है जब भाव पूछा हो या बस वही शब्द बोला हो ("लाडली बहना" केला नहीं, "मौसम" मौसमी नहीं)
 if(!crops.length&&(price||words.length===1))crop1(f=>f.length>4&&[...C].find(([k])=>k.length>4&&near1(k,f))?.[1]);
 // सिर्फ़ "दाल" या "मेथी" जैसा एक शब्द: नाम में वह शब्द रखने वाली सभी चीज़ें
 if(!crops.length)for(const x of words){const own=CROPLANG.indexOf($("lang").value),c=Object.keys(CROPS).filter(n=>[CROPS[n][0],CROPS[n][own]].some(h=>(h||"").normalize("NFC").split(/[\s()]+/).some(y=>y===x.w||tail&&price&&x.w.length>3&&y.startsWith(x.w.replace(/[\u0ccd\u0c4d\u0bcd\u0d4d]$/,"")))));if(c.length){crops=c;words=words.filter(y=>y!==x);break}}
 if(!spots.length&&(raw.filter(w=>/^(मंडी|मण्डी|mandi)$/.test(w)).length>1||/(मंडी|मण्डी|mandi)\s+(ज़िल|जिल|zil|jil|dist)/i.test(text)))spots=b.places.filter(p=>p.d==="Mandi"&&!p.m).slice(0,1);
 return{raw,price,state,spots,crops:[...new Set(crops)],rest:[...about,...words.map(x=>x.w)]};
}

// "मेरी उम्र 65 साल है, मैं महिला हूँ, कमाई 40 हज़ार" से फ़ॉर्म के जवाब
function about(text){
 const s=digits(text.normalize("NFC")).toLowerCase().replace(/(\d),(?=\d)/g,"$1"),has=p=>RegExp(p.normalize("NFC")).test(s),o={};
 const age=s.match(/(\d{1,3})\s*(?:साल|वर्ष|बरस|saal|sal\b|varsh|years?|yrs?)/)||s.match(/(?:उम्र|उमर|आयु|umar|umr|age)\D{0,12}(\d{1,3})/);if(age&&+age[1]<=120)o.age=age[1];
 if(has("महिला|औरत|स्त्री|विधवा|गर्भवती|mahila|aurat|vidhwa|widow|garbhvati|pregnant|\\bwoman|\\bfemale"))o.sex="f";else if(has("पुरुष|आदमी|मर्द|purush|aadmi|\\bman\\b|\\bmale"))o.sex="m";
 const inc=s.match(RegExp("(?:कमाई|आय|आमदनी|इनकम|kamai|aamdani|income)[^\\d]{0,25}(\\d+(?:\\.\\d+)?)\\s*(हज़ार|हजार|लाख|hazaa?r|hajaa?r|thousand|laa?kh)?".normalize("NFC")));
 if(inc){const m=/^(ला|la)/.test(inc[2]||"")?1e5:inc[2]?1e3:1,v=inc[1]*m*(has("महीन|मासिक|mahin|month")?12:1);o.income=v<=46080?"46080":v<=2e5?"200000":v<=3e5?"300000":"999999"}
 if(has("विधवा|पति का देहांत|पति नहीं रहे|vidhwa|widow"))o.widow="y";
 const dis=has("विकलांग|दिव्यांग|viklang|divyang|disab")&&s.match(/(\d{1,3})\s*(?:%|प्रतिशत|फ़ीसदी|फीसदी|percent|pratishat)/);if(dis)o.dis=+dis[1]>=80?"80":+dis[1]>=40?"40":"1";
 if(has("गर्भवती|garbhvati|pregnant"))o.preg="y";
 if(has("बटाई|batai"))o.land="b";else if(has("(मेरी|अपनी|meri|apni) (ज़मीन|जमीन|zameen|jameen|zamin)"))o.land="y";
 if(has("मज़दूर|मजदूर|mazdoor|majdoor|mazdur"))o.work="y";
 if(has("बढ़ई|लोहार|दर्ज़ी|दर्जी|कुम्हार|राजमिस्त्री|नाई |darzi|darji|lohar|kumhar|carpenter|tailor"))o.craft="y";
 if(has("कच्चा (घर|मकान)|घर नहीं|मकान नहीं|kach+a (ghar|makan)|ghar nahi"))o.house="n";
 if(has("शौचालय नहीं|toilet nahi|shauchalay nahi"))o.toilet="n";
 if(has("गैस (कनेक्शन )?नहीं|gas (connection )?nahi"))o.gas="n";
 return{o,self:has("(^|\\s)(मैं|मेरी|मेरा|मुझे|हूँ|हूं|main|mai|meri|mera|mujhe|hoon|hun|i am|i'm|my)(\\s|$)")};
}

// Google का टूल (anuvaad.js) पेज बदल चुका हो तो बोलने के लिए स्क्रीन का बदला हुआ लेख लेते हैं, मूल अंग्रेज़ी नहीं
const translated=()=>/translated-(ltr|rtl)/.test(document.documentElement.className);
const onScreen=nodes=>[...nodes].map(x=>x.textContent.trim()).filter(Boolean).join(". ");
// spoken: बोलने वाला रूप (lang/bol.js); न हो तो स्क्रीन की लाइनें ही बोली जाती हैं
// PART के बीच का शब्द (किस्म का नाम) अलग टुकड़े में जाता है, ताकि anuvaad.js सिर्फ़ उसका अनुवाद करे और बाकी लाइन को न छुए
const PART="\u2063",part=k=>PART+k+PART;
const inParts=(tag,x)=>{const a=x.split(PART).filter(Boolean),e=el(tag,a.length>1?"":a[0]);if(a.length>1)e.append(...a.map(y=>el("span",y)));return e};
function answer(head,lines,buttons=[],spoken=""){
 const a=$("ans"),r=el("div","","row"),b=el("button",t("listen"));
 a.replaceChildren(...head?[inParts("h3",head)]:[],...lines.filter(Boolean).map(x=>inParts("p",x)));
 const text=spoken||[head,...lines].filter(Boolean).map(x=>x.replaceAll(PART,"").replace(/ \([A-Za-z][^)]*\)/g,"")).join(". ");
 const english=/[A-Za-z]{3}/.test(text),tell=()=>say(english&&translated()?onScreen(a.querySelectorAll("h3,p")):text);
 b.type="button";b.onclick=tell;
 for(const [n,f] of buttons){const x=el("button",n);x.type="button";x.onclick=f;r.append(x)}
 r.append(b,stopper());a.append(r);a.hidden=false;a.scrollIntoView({block:"nearest"});
}
function toState(k){$("state").value=k;store.set("state",k);results()}

// "शरबती गेहूँ": बोली गई किस्म। फ़सल न बोली हो तो किस्म से फ़सल भी मिलती है
function askedKind(u,rows){
 const said=u.rest.map(w=>fold(w)).filter(f=>f.length>2),best={n:0,size:99,kind:"",crops:[]},seen=new Set();
 if(!said.length)return null;
 for(const r of rows){
  if(u.crops.length&&!u.crops.includes(r[2])||seen.has(r[3]+"|"+r[2]))continue;seen.add(r[3]+"|"+r[2]);
  if(!kind(r[3],r[2])&&!/^local$/i.test(r[3]))continue;
  const label=kindName(r[3],r[2]);
  for(const name of new Set([label,hiKind(r[3]),r[3]])){
   const own=name.split(/[^\p{L}\p{M}\p{N}]+/u).map(w=>fold(w)).filter(Boolean),n=said.filter(f=>own.some(o=>o===f||f.length>4&&o.length>4&&(loose(o)===loose(f)||near1(o,f)))).length;
   if(!n||!u.crops.length&&n<said.length)continue;
   if(n>best.n||n===best.n&&own.length<best.size)Object.assign(best,{n,size:own.length,kind:label,crops:[r[2]]});
   else if(label===best.kind&&!best.crops.includes(r[2]))best.crops.push(r[2]);
  }
 }
 return best.n?best:null;
}
async function priceAnswer(u){
 let spots=u.spots;
 if(u.state&&spots.some(p=>p.k===u.state))spots=spots.filter(p=>p.k===u.state);
 let ks=[...new Set(spots.map(p=>p.k))];
 if(ks.length>1&&ks.includes($("state").value))ks=[$("state").value];
 if(ks.length>1){answer("",[t("which")],ks.map(k=>[stateName(k),()=>priceAnswer({...u,state:k})]));return}
 const k=ks[0]||u.state||$("state").value,s=slug(k),same=r=>u.crops.includes(r[2])&&(!ask||kindName(r[3],r[2])===ask.kind);
 let p=spots.find(x=>x.k===k);
 toState(k);
 if(u.rest.length&&!MANDI[s])await script("mandi/"+s+".js",()=>MANDI[s]).catch(()=>{});
 const ask=askedKind(u,MANDI[s]||[]);
 if(ask&&!u.crops.length)u={...u,crops:ask.crops};
 // माइक "गुड़" को "Gudu", "guru" या "गुण" भी सुनता है: उस जगह बिकने वाली एक ही चीज़ का नाम एक अक्षर तक मिले तो वही
 if(p&&!u.crops.length){
  const here=new Set((MANDI[s]||[]).filter(r=>r[0]===p.d).map(r=>r[2]));
  for(const w of u.rest){const f=fold(w),c=f.length>2?[...new Set([...book.crops].filter(([x])=>x[0]!=="="&&x.length>2&&near1(x,f)).flatMap(x=>x[1]).filter(x=>here.has(x)))]:[];if(c.length&&new Set(c.map(crop)).size===1){u={...u,crops:c,rest:u.rest.filter(x=>x!==w)};break}}
 }
 const lost=!u.crops.length?u.rest.filter(w=>w.length>2&&!/^(the|what|what's|for|per|please|tell|today|today's|show|give|much|how|are|and)$/.test(w)).join(" "):"";
 if(lost)missed=true;
 want={dist:p?p.d:"",crops:u.crops,kind:ask?.kind};
 await show("mandi");
 // उस मंडी में यह फ़सल न हो पर ज़िले की दूसरी मंडी में हो, तो पूरा ज़िला ("तुमकुर" ज़िला भी है और उसकी एक मंडी भी)
 if(p?.m&&u.crops.length){const d=(MANDI[s]||[]).filter(r=>same(r)&&r[0]===p.d);if(d.length&&!d.some(r=>r[1]===p.m))p={...p,m:null}}
 const all=MANDI[s]||[],where=p?[p.m?market(p.m):place(p.d),stateName(k)].join(", "):stateName(k),names=[...new Set(u.crops.map(crop))].slice(0,3).join(", ")+(ask?" · "+part(ask.kind):"");
 const head=[names,where].filter(Boolean).join(" · ");
 const at=p?all.filter(r=>p.m?r[1]===p.m&&r[0]===p.d:r[0]===p.d):all;
 const line=(r,withDist)=>(new Set(u.crops.map(crop)).size>1?crop(r[2])+", ":"")+market(r[1])+(withDist?", "+place(r[0]):"")+": "+perQ(r[6],r[2])+(sure(r[6],r[2])?" = "+perKg(r[6]):"")+(kind(r[3],r[2])||r[8]?" · "+part(kind(r[3],r[2])||r[8]):"")+" ("+r[7]+")";
 const unsure=rows=>rows.some(r=>!sure(r[6],r[2]))&&t("unitno");
 const high=rows=>[...rows].sort((a,b)=>b[6]-a[6]);
 if(!all.length){answer(head,[t("m1")]);return}
 if(!u.crops.length){
  if(!p){answer(head,[$("mmsg").textContent]);return}
  const ms=[...new Set(at.map(r=>r[1]))];
  answer(head,[lost&&'"'+lost+'": '+t("notgot")].concat(ms.length?ms.slice(0,6).map(m=>market(m)+": "+at.filter(r=>r[1]===m).slice(0,5).map(r=>crop(r[2])+" "+perQ(r[6],r[2])+" ("+r[7]+")").join(", ")).concat(qkg()):[t("nomk")]),[],ms.slice(0,6).map(m=>bolMarketList(m,at.filter(r=>r[1]===m).slice(0,5))).join(" "));return;
 }
 // हर मंडी का सबसे नया भाव
 const last={};for(const r of all)if(same(r)){const id=r[0]+r[1]+crop(r[2]);if(!(last[id]>=day(r[7])))last[id]=day(r[7])}
 const fresh=r=>same(r)&&last[r[0]+r[1]+crop(r[2])]===day(r[7]);
 const got=high(oneEach(at.filter(fresh)));
 // फ़सल समझ आई पर जगह नहीं: दूसरी जगह के भाव बिना बताए नहीं दिखाने
 const kahan=!p&&!ask&&u.rest.filter(w=>w.length>2&&!/^(the|what|what's|for|per|please|tell|today|today's|show|give|much|how|are|and|does|cost|market)$/.test(w)&&BOLI[w]!=="").join(" "),chhuta=kahan&&'"'+kahan+'": '+t("notgot");
 const daam=u.crops.map(sarkari).find(Boolean),daamBol=daam?" "+t("mspt")+": "+daam.rates.map((p,i)=>daamNaam(daam,i)+bolRs(p)).join(", ")+".":"";
 if(got.length){answer(head,[chhuta,daam&&daamLine(daam),...got.slice(0,6).map(r=>line(r,!p)),got.length>1&&t("range")+": "+span(got.at(-1)[6],got[0][6],got.at(-1)[6],got[0][2]),unsure(got.slice(0,6))],[],bolAnswer(got.slice(0,6),!p)+daamBol);return}
 const rest=high(oneEach(all.filter(fresh))).slice(0,5);
 answer(head,[chhuta||t("noprice"),daam&&daamLine(daam),rest.length&&t("others")+":",...rest.map(r=>line(r,true)),unsure(rest)],[],rest.length&&isHi()?t("noprice")+" लेकिन इसी राज्य की दूसरी मंडियों के भाव बता देते हैं। "+bolAnswer(rest,true):"");
}
// योजना के सवाल में ये शब्द खोज के काम के नहीं
const FILLER=set("साल वर्ष उम्र saal umar भाव पैसा पैसे रुपये paisa मैं हूँ हूं लोग लोगों लोगो आदमी व्यक्ति व्यक्तियों इंसान कोई कुछ उनके उनका उनको उसके उसका इनके इसके अपने अपना अपनी वालों जन मदद सहायता फायदा फ़ायदा लाभ जानकारी बोलो बोल सुनाओ समझाओ देखो ढूंढो ढूँढो खोजो सर्च मिले मिलता मिलते सकता सकती सकते सरकारी सरकार नाम पापा पिता मम्मी माता भाई बहन पति पत्नी main mai hun hoon log logon logo aadmi koi kuch unke uske apne madad sahayata fayda labh jankari sarkari sarkar government naam milta milti search");
const shabd=text=>digits(text.normalize("NFC")).toLowerCase().split(/[\s,.?!।"“”-]+/).filter(Boolean);
function planWords(text){
 const w=shabd(text);
 // राज्य का नाम ("उत्तर प्रदेश" दो शब्द है) खोज में नहीं, राज्य के डिब्बे में जाता है
 for(let x;x=rajyaMein(w,book);)w.splice(x.i,x.n);
 return w.filter(x=>!STOP.has(x)&&!FILLER.has(x)&&!FILLER.has(khoj(x))&&khoj(x)!=="लिए"&&!/^\d+$/.test(x)&&!PLAN.test(x));
}
// ks: [[राज्य, योजना के नाम]] (kiskiYojana)। एक राज्य हो तो वही, ज़्यादा हों तो पूछते हैं
function kisRajya(ks,u,words,text){
 const jao=([k,naam])=>planAnswer({...u,state:k,naam},text);
 if(ks.length===1)return jao(ks[0]);
 answer(words.join(" "),[t("which")],ks.map(x=>[stateName(x[0]),()=>jao(x)]));
}
async function planAnswer(u,text){
 // छोटी मंडी का नाम तभी जगह है जब आगे "में" हो: "मध्य वर्ग" गुजरात की मढी मंडी नहीं
 const ks=[...new Set(u.spots.filter(p=>!p.m||/\s(में|mein|me)(\s|$)/.test(text)).map(p=>p.k))],st=u.state||(ks.length===1?ks[0]:"");
 if(st)toState(st);
 const naam=q=>{rajyaPucha=u.state?q:null;$("q").value=q;spokenPins=[q,pins,u.naam]};
 for(const id of ["cat","who","lvl"])$(id).value="";
 // जगह का नाम (जैसे "शामली") understand() पहचान चुका है, उसे योजनाओं में नहीं खोजते
 const rest=new Set(u.rest),words=planWords(text).filter(w=>!u.spots.length||rest.has(w)||topic(w)),known=words.filter(topic);
 // पहले सारे शब्द साथ, फिर पहचाने हुए विषय; नाम में मिलने वाली योजना को पहले मानते हैं
 const pins=popular(text),tries=[words,known,...known.map(w=>[w]),...words.filter(w=>!topic(w)&&w.length>2).map(w=>[w])].filter((q,i)=>q.length||!i);let best=null;
 if(u.state&&!u.naam&&words.length){const x=await kiskiYojana(words,u.state);if(x.length)u={...u,naam:x[0][1]}}
 for(const q of tries){naam(q.join(" "));await show("all");if(hits.length&&(!q.length||hits[0].score)&&(!u.state||hits.some(h=>!h.central||!h.sirf))){best=q;break}if(hits.length&&!best)best=q}
 // राज्य समझ आया पर बाकी शब्द उसकी किसी योजना में नहीं: उस राज्य की पूरी सूची, और जो शब्द नहीं मिला वह बताया जाता है
 let chhuta="";
 if(u.state&&words.length&&!known.length&&!pins.length&&(!best||best!==words&&!hits.some(h=>!h.central))){chhuta='"'+words.join(" ")+'": '+t("none");best=[]}
 if(best&&$("q").value!==best.join(" ")){naam(best.join(" "));await search()}
 // राज्य न बोला हो और यह नाम चुने हुए राज्य या केंद्र में न हो, पर किसी दूसरे राज्य की योजना का हो ("लाडली बहना"): वही राज्य
 if(!st&&!pins.length&&!(hits[0]?.score>=words.length&&best===words)){
  const ks=await kiskiYojana(words);
  if(ks.length&&ks.length<9)return kisRajya(ks,u,words,text);
 }
 const head=[stateName($("state").value),(best||words).join(" ")].filter(Boolean).join(" · ");
 if(!hits.length){missed=true;answer(head,[$("count").textContent]);return}
 const top=hits.slice(0,4).map(h=>{const x=hindiScheme(h.s);return{name:x?x[0]:h.s.n,ben:x?x[1]:"",slug:h.s.s}});
 answer(head,[chhuta,$("count").textContent,...top.map(x=>x.name+(x.ben?": "+bolShort(x.ben):""))],[],bolPlans(hits.length,top));
}
const FIELD={age:"age",sex:"sex",income:"income"};
let puchha=false;// ऐप ने अभी उम्र, कमाई वगैरह पूछी है, तो अगली बात उसी का जवाब है
async function selfAnswer(o){
 await show("yojana");
 if(o.sex){$("sex").value=o.sex;$("sex").onchange()}
 for(const k in o)$(k).value=o[k];
 const miss=Object.keys(FIELD).filter(k=>!$(k).value);
 if(miss.length){puchha=true;answer("",[t("tell")+": "+miss.map(k=>t(FIELD[k])).join(", ")],[],isHi()?"सही योजना बताने के लिए थोड़ी और जानकारी चाहिए। ये भी बता दीजिए: "+bolAnd(miss.map(k=>({age:"आपकी उम्र कितनी है",sex:"आप महिला हैं या पुरुष",income:"परिवार की साल भर की कमाई कितनी है"})[k]))+"।":"");return}
 $("form").requestSubmit();
 const n=[...$("out").querySelectorAll("h3")];
 answer($("out").querySelector("h2").textContent,[...$("out").querySelectorAll("h3")].slice(0,5).map(x=>x.textContent),[],n.length?bolFound(n.length,n.slice(0,5).map(x=>x.textContent),true):"");
}
function langAsked(text){
 const s=text.normalize("NFC").toLowerCase();
 if(!/(भाषा|language|bhasha|में (करो|कर दो|बदलो|दिखाओ)|mein? (karo|kar do|badlo|dikhao)|में$|mein$)/.test(s))return null;
 const en={hi:"hindi",en:"english",as:"assamese",bn:"bengali|bangla",gu:"gujarati",kn:"kannada",ml:"malayalam",mr:"marathi",ne:"nepali",or:"odia|oriya",pa:"punjabi",ta:"tamil",te:"telugu",ur:"urdu"},hi={hi:"हिंदी|हिन्दी",en:"अंग्रेज़ी|अंग्रेजी|इंग्लिश",bn:"बांग्ला|बंगाली",or:"ओड़िया|उड़िया|ओडिया",kn:"कन्नड़|कन्नड",...{}};
 return Object.keys(LANGS).find(k=>RegExp("(^|\\s)("+[en[k],hi[k]||HILANG[k],LANGS[k].toLowerCase()].join("|").normalize("NFC")+")(\\s|$)").test(s))||null;
}
let arun=0;
// data/naam.js (build-naam.py): हर राज्य की योजनाओं के सिर्फ़ नाम, तभी खुलती है जब योजना चुने हुए राज्य में न मिले
let NAAM=null;window.GS_NAAM=x=>{NAAM=x};
const AAM=/^(कार्ड|पानी|बिजली|सड़क|वर्ग|पैसा|पैसे|नौकरी|गन्ना|बैंक|card|paani|pani|bijli|sadak|paisa|naukri|ganna|bank)$/;// इतने आम शब्द कि इनसे दूसरे राज्य पर नहीं जाते
async function kiskiYojana(words,sirf){
 const w=words.map(soft);if(w.some(x=>x.length<3)||!w.some(x=>!topic(x)&&!AAM.test(x)&&fold(x).length>3))return[];
 if(!NAAM)await script("data/naam.js",()=>NAAM).catch(()=>{});
 // तीन दर्जे: हूबहू नाम, मिलती आवाज़, और कई शब्द हों तो सिर्फ़ व्यंजन ("लाडली बहना" = "Ladli Behna", "लक्ष्मी" = "Lakshmir")
 const hal=x=>fold(x).replace(/(?!^)[aeiou]/g,""),lambi=w.length>1&&w.map(hal).join("").length>5;
 const milan=[(n,x)=>n.f.includes(fold(x)),(n,x)=>n.f.includes(fold(x))||heard(n.n,x)||!!topic(x)&&terms(x)[0].test(n.n),(n,x)=>lambi&&hal(x).length>1&&n.h.some(y=>y===hal(x)||y.length===hal(x).length+1&&y.startsWith(hal(x)))];
 const sab=Object.entries(NAAM||{}).filter(([k])=>!sirf||k===sirf).map(([k,v])=>[k,v.split("\n").map(n=>{const f=n.split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);return{n,f:f.map(fold),h:f.map(hal)}})]);
 for(const m of milan){const o=sab.map(([k,v])=>[k,v.filter(n=>w.every(x=>m(n,x))).map(n=>n.n)]).filter(x=>x[1].length);if(o.length)return o}
 return[];
}
async function named(text,rajya){
 const st=rajya||$("state").value;
 const w=planWords(text).filter(x=>x.length>2);
 if(w.length<2)return false;
 await Promise.allSettled([load(st),load("Central")]);
 return[st,"Central"].some(k=>(DATA[k]||[]).some(s=>{const n=s.n+" "+(hindiScheme(s)||[""])[0];return w.every(x=>heard(n,x))}));
}
// missed: पिछला सवाल समझ नहीं आया या कुछ नहीं मिला
let missed=false;
// जवाब पूरा आने तक सिर्फ़ "लोड हो रहा है" दिखता है: class "ruko" नीचे की योजनाएँ, भाव और पुराना जवाब छिपाती है (gaon-saathi.html)।
// हर काम अपना नंबर लेता है, ताकि पिछला काम ख़त्म होने पर नए का निशान न हटे
let kaam=0;
function shuru(){document.body.classList.add("ruko");$("micmsg").scrollIntoView({block:"nearest"});return ++kaam}
function khatam(n){if(n===kaam)document.body.classList.remove("ruko")}
async function ask(text){
 text=text.trim();if(!text)return;
 const n=shuru();
 let mine;try{const p=reply(text);mine=arun;await p}finally{if(n===kaam&&mine!==arun)$("ans").hidden=true;// इस बीच राज्य बदल दिया
  if(n===kaam){if($("micmsg").textContent===t("load"))$("micmsg").textContent=t("micnote");khatam(n);if(!$("ans").hidden)$("ans").scrollIntoView({block:"nearest"})}}
}
async function reply(text){
 // जवाब अपने आप नहीं बोला जाता, सिर्फ़ "सुनें" दबाने पर; नया सवाल पिछली आवाज़ रोकता है
 hush();
 const me=++arun;$("ask").value=text;$("ans").hidden=true;$("micmsg").textContent=t("load");
 let b;try{b=await names()}catch{$("micmsg").textContent=t("fail");return}
 if(me!==arun)return;
 const l=langAsked(text);let u=understand(text,b);
 // जगह के नाम में जुड़ा प्रत्यय ("शामलीमध्ये"): बोली वाले तरीके से दोबारा
 if(u.price&&!u.spots.length&&u.rest.length){const v=understand(suno(text,b),b);if(v.spots.length&&(v.crops.length||!u.crops.length))u=v}
 if(l&&!u.price&&!u.crops.length&&!PLAN.test(text)){await setLang(l);$("ask").value="";return}
 if(mausamKaSawal(text)&&!u.price)return mausamAnswer(text,u);
 const {o,self}=about(text),plan=PLAN.test(text)||HELP.test(text),mine=!$("yojana").hidden&&(puchha||!!(o.age||o.income));
 puchha=false;
 if(Object.keys(o).length&&!u.price&&(self||mine&&!plan)&&!(plan&&!(o.age&&o.sex&&o.income)&&u.rest.some(w=>/disab/.test((topic(w)||[])[1])))){if(u.state)toState(u.state);return selfAnswer(o)}
 if(PLAN.test(text)&&!HELP.test(text)&&!u.rest.length&&!u.crops.length&&!u.state&&!u.spots.length&&/(^|\s)(मेरी|मुझे|meri|mujhe|my)(\s|$)/i.test(text))return selfAnswer({});
 // "शामली में विकलांग के लिए मदद": विषय योजना का है और भाव नहीं पूछा, तो मंडी नहीं, योजनाएँ
 const isTopic=u.rest.some(topic)||popular(text).length>0;
 // "लाडली बहना", "লক্ষ্মীর ভাণ্ডার": सारे शब्द किसी योजना के नाम में हों और भाव न पूछा हो, तो वह योजना है, फ़सल या मंडी नहीं
 if(!plan&&!isTopic&&!u.price&&(u.crops.length||u.spots.length)&&await named(text,u.state)&&me===arun)return planAnswer({...u,spots:[],rest:planWords(text)},text);
 // "लक्ष्मी भंडार योजना": भंडारा ज़िला नहीं, बंगाल की योजना
 const kaccha=u.spots.length&&!u.crops.length&&!u.raw.some(w=>u.spots.some(p=>p.f===fold(w)));// जगह सिर्फ़ मिलती आवाज़ से ("राजश्री" = राजौरी)
 if(!u.price&&!u.state&&(kaccha||PLAN.test(text)&&!isTopic&&(u.crops.length||u.spots.length))){const w=planWords(text),ks=w.length>1||kaccha?await kiskiYojana(w):[];if(me!==arun)return;if(ks.length&&(ks.length===1||kaccha&&ks.length<9))return kisRajya(ks,{...u,spots:[],rest:w},w,text)}
 const tag=u.raw.some(w=>/^(भाव|भाउ|रेट|दाम|कीमत|bhav|bhaav|rate|daam|price)$/.test(w));
 if(tag&&!PLAN.test(text)||!plan&&!(isTopic&&!u.price)&&(u.price||u.crops.length||u.spots.length))return priceAnswer(u);
 if(!plan&&u.state&&!u.rest.length){toState(u.state);const tab=document.querySelector("nav [aria-pressed=true]").dataset.tab;await show(tab);answer(stateName(u.state),[tab==="mandi"?$("mmsg").textContent:tab==="all"?$("count").textContent:tab==="mausam"?t("wdist"):t("tell")+": "+Object.keys(FIELD).map(k=>t(FIELD[k])).join(", ")]);return}
 if(plan||isTopic||!$("all").hidden||u.rest.some(w=>w.length>3))return planAnswer(u,text);
 missed=true;answer('"'+text+'"',[t("notgot")]);
}
// "ऐसे पूछिए": उदाहरण दबाने पर वही सवाल पूछा जाता है
document.querySelectorAll("#egs button").forEach(b=>b.onclick=()=>ask(b.textContent));
$("askf").onsubmit=e=>{e.preventDefault();ask($("ask").value)};

// माइक: ब्राउज़र की अपनी आवाज़ पहचान (Chrome, Edge)
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const SPEECH={hi:"hi-IN",en:"en-IN",as:"as-IN",bn:"bn-IN",gu:"gu-IN",kn:"kn-IN",ml:"ml-IN",mr:"mr-IN",ne:"ne-NP",or:"or-IN",pa:"pa-Guru-IN",ta:"ta-IN",te:"te-IN",ur:"ur-IN"};
// iPhone (Safari और वहाँ के Chrome, दोनों WebKit) की तीन दिक्कतें:
// 1) नतीजा कभी "पक्का" (isFinal) नहीं होता, इसलिए जो सुना गया वही रखते हैं और चुप्पी होते ही पूछ लेते हैं
// 2) पहली बार के बाद माइक बहरा हो जाता है; माइक से ठीक पहले एक छोटा शब्द बोलने से चलता है (bugs.webkit.org 321436)
// 3) बीच में stop() या abort() करने से भी बहरा हो जाता है, इसलिए उसे अपने आप ख़त्म होने देते हैं
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;
const CHROME=/Chrome|क्रोम/;
let rec=null,session=null,started=false;
// कुछ फ़ोन हर नतीजे में पिछला पाठ दोहराते हैं: "शामली", "शामली में गुड़"
const joined=a=>a.map(x=>x[0].transcript.trim()).filter(Boolean).reduce((o,x)=>x.startsWith(o)?x:o.endsWith(x)?o:o+" "+x,"");
const pause=ms=>new Promise(ok=>setTimeout(ok,ms));
function cue(){// "बोलिए"
 const s=window.speechSynthesis;if(!s||!window.SpeechSynthesisUtterance)return Promise.resolve();
 const v=s.getVoices().find(x=>x.lang.slice(0,2).toLowerCase()===$("lang").value),u=new SpeechSynthesisUtterance(v?t("hear").split(/[,،]/)[0]:"OK");
 if(v){u.voice=v;u.lang=v.lang}else u.lang="en-US";
 uttered=[u];
 return Promise.race([new Promise(ok=>{u.onend=u.onerror=ok;s.speak(u)}),pause(2500)]);
}
// बोली गई बात के जो शब्द सीधे समझ न आएँ, उन्हें आवाज़ से पहचानकर हिंदी शब्द में बदलता है: "शामलीते गुडेर दाम कौतो" → "शामली गुड़ भाव"
const hal=w=>loose(fold(w)).replace(/w/g,"v").replace(/(?!^)[aeiouy]/g,"");// सिर्फ़ व्यंजन
const PRATYAY=/(मध्ये|मधील|तील|च्या|चा|ची|चे|ला|नो|नी|ना|नु|नू|मां|माँ|एर|ेर|तै|ते|त|दा|दी|दे|को|मा|ले|लो|ल|लि|लु|लू|यिल|इल|िल|िले|िन|इन|न|द|दल्लि|दल्ली|ल्लि|ल्ली|की|कि|कू|कु|यरीगे|ियरीगे|रीगे|गे)$/;
let khojHal,boliCrops,andaza=false;// andaza: कोई शब्द सिर्फ़ मिलती-जुलती आवाज़ से बदला गया
function suno(text,b){
 andaza=false;
 khojHal??="विधवा पेंशन विकलांग किसान छात्रवृत्ति शौचालय आवास महिला मज़दूर".split(" ").map(h=>[hal(h),h]).concat(KHOJ.filter(([x])=>/[^\x00-\x7f]/.test(x)).map(([x,h])=>[hal(x),h])).filter(([k])=>k.length>2);
 if(!boliCrops){
  boliCrops=new Map(b.all);
  for(const n in CROPS)for(const l of["mr","ne"])for(const v of variants(CROPS[n][CROPLANG.indexOf(l)]||"")){const f=fold(v);if(f.length>2&&!boliCrops.has(f))boliCrops.set(f,[n])}
 }
 const w=text.normalize("NFC").toLowerCase().split(/[\s,.?!।;:"“”-]+/).filter(Boolean),place=f=>b.places.some(p=>p.f===f);
 const say=c=>(CROPS[c[0]]||[])[0]||c[0],price=w.some(x=>BOLI[x]==="भाव"||PRICE.has(x)||PRICE2.test(x));
 return w.map(x=>{
  const f=fold(x);
  if(rajyaKa(x,b)||b.crops.has("="+x)||b.crops.has(f)||f.length>3&&place(f)||STOP.has(x)||khoj(x)!==x)return x;
  if(x in BOLI)return BOLI[x];
  const stems=[x];for(let s=x,m;(m=s.match(PRATYAY))&&s.length-m[0].length>1;)stems.push(s=s.slice(0,-m[0].length));
  for(const s of stems){
   if(BOLI[s])return BOLI[s];
   const k=fold(s);
   if(k.length>3&&place(k))return s;
   if(k.length>2&&boliCrops.has(k))return say(boliCrops.get(k));
  }
  const h=hal(x),t=h.length>2&&khojHal.find(([k])=>h.startsWith(k));
  if(t&&!price){andaza=true;return t[1]}
  if(price&&h.length>2)for(const s of stems){const c=[...boliCrops].find(([k])=>k[0]!=="="&&hal(s).length>2&&hal(k)===hal(s));if(c){andaza=true;return say(c[1])}}
  // லம்பे दक्षिणी नाम: "உருளக்கிழங்கின்ட" = உருளைக்கிழங்கு
  if(price&&f.length>8){const c=[...boliCrops].find(([k])=>k.length>6&&loose(f).startsWith(loose(k).slice(0,6)));if(c){andaza=true;return say(c[1])}}
  return x;
 }).filter(Boolean).join(" ");
}
// सुनी हुई बात से मिलती आवाज़ वाली फ़सलें और जगहें, सबसे पास वाली पहले: worker.js का भाषा मॉडल इन्हीं में से चुनता है, अपने मन से नहीं।
// आवाज़ की दूरी: ग/क, द/त, ब/प/व, ल/र/ड़ जैसे मिलते अक्षर और स्वर बदलना सस्ता है, क्योंकि Whisper इन्हें अक्सर बदल देता है
const AKSHAR="abcdefghijklmnopqrstuvwxyz",BADAL=new Float32Array(676),JOD=new Float32Array(26);
for(let i=0;i<26;i++){
 const x=AKSHAR[i],sw=/[aeiou]/;JOD[i]=sw.test(x)||x==="h"||x==="y"?.4:.9;
 for(let j=0;j<26;j++){const y=AKSHAR[j];BADAL[i*26+j]=i===j?0:sw.test(x)&&sw.test(y)?.3:["kg","td","pbvfm","cjs","lrdn","nm","yi","vu"].some(g=>g.includes(x)&&g.includes(y))?.35:1}
}
const ank=f=>Uint8Array.from(f.replace(/[^a-z]/g,""),c=>c.charCodeAt(0)-97);
function doori(k,w,had){// k: असली नाम, w: सुना हुआ शब्द, जिसके अंत में प्रत्यय हो सकता है; had से दूर हो तो 9
 const n=w.length,max=had*Math.max(4,k.length);let p=new Float32Array(n+1),q=new Float32Array(n+1);
 for(let j=1;j<=n;j++)p[j]=p[j-1]+JOD[w[j-1]];
 for(let i=0;i<k.length;i++){
  const d=JOD[k[i]];let least=q[0]=p[0]+d;
  for(let j=1;j<=n;j++){const v=Math.min(p[j-1]+BADAL[k[i]*26+w[j-1]],p[j]+d,q[j-1]+JOD[w[j-1]]);q[j]=v;if(v<least)least=v}
  if(least>max)return 9;
  [p,q]=[q,p];
 }
 let m=9;for(let j=1;j<=n;j++)m=Math.min(m,p[j]+Math.min(1.2,.15*(n-j)));
 return m/Math.max(4,k.length)+(k.length<4?.04:0);
}
let naamSuchi;
const DAKSHIN=new Set(["Karnataka","Kerala","Tamil Nadu","Andhra Pradesh","Telangana","Puducherry"]);
// bhasha: बोली गई भाषा पक्की पता हो तो पहले उसी भाषा के नाम और उसी के राज्यों की जगहें देखी जाती हैं
function milte(said,bhasha){
 if(!naamSuchi){
  const crops=new Map(),places=new Map(),put=(m,x,n,l)=>{const k=fold(x).replace(/[^a-z]/g,"");if(k.length>1&&!m.has(k+"|"+n))m.set(k+"|"+n,[ank(k),n,k,[]]);if(l)m.get(k+"|"+n)?.[3].push(l)};
  const say=n=>((CROPS[n]||[])[0]||n).replace(/\s*\(.*$/,"");
  for(const n in CROPS)[n,...CROPS[n]].forEach((x,i)=>{for(const v of variants(x||""))put(crops,v,say(n),CROPLANG[i-1])});
  for(const l of SUNI.split("\n")){const i=l.lastIndexOf("=");for(const x of l.slice(i+1).split(","))put(crops,x,say(l.slice(0,i)),"*")}
  const naam=new Map(Object.keys(STATES).map(k=>[slug(k),k]));
  for(const s0 in INDEX)for(const d in INDEX[s0])for(const m of [d,...INDEX[s0][d]]){const s=naam.get(s0)||s0;const n=bare(m).replace(/^(The )?APMC\s+|\s*[(,].*$/gi,"");if(n&&n.length<26)for(const x of [n,hindiName(n)])if(x){put(places,x,(hindiName(n)||n)+"|"+s);const y=x.split(" ").pop();if(y!==x&&y.length>5&&y!=="Market")put(places,y,(hindiName(n)||n)+"|"+s)}}
  // lang/ask.js के दूसरे नाम भी: "त्रिची" = Thiruchirappalli
  for(const l of ASKED[1]){const i=l.indexOf("="),j=l.indexOf("/",i),to=l.slice(j+1),s=naam.get(l.slice(i+1,j));if(s)put(places,l.slice(0,i),(hindiName(to)||to)+"|"+s)}
  naamSuchi={crops:[...crops.values()],places:[...places.values()],jile:new Set(Object.keys(INDEX).flatMap(s=>Object.keys(INDEX[s]).map(d=>(hindiName(d)||d)+"|"+(naam.get(s)||s))))};
 }
 let bhav=false;const wins=new Map();// टुकड़ा: [कौन-सा अंदाज़ा, पहला शब्द, आख़िरी शब्द]
 for(const [ki,s] of said.entries()){
  const w=s.normalize("NFC").toLowerCase().split(/[\s,.?!।;:"“”-]+/).filter(x=>{const y=PRICE.has(x)||BOLI[x]==="भाव"||PRICE2.test(x)&&!/^(ભાવ|ভাব|ਭਾਵ).{3}/.test(x);if(y)bhav=true;return x&&!y}).map(x=>[fold(x).replace(/[^a-z]/g,""),STOP.has(x)||BOLI[x]===""]).filter(x=>x[0]);
  // "को", "में" जैसे शब्द अकेले नहीं, पर टूटे हुए नाम का हिस्सा हो सकते हैं ("अब बोर" = अबोहर)
  for(let i=0;i<w.length;i++)for(let n=1;n<4&&i+n<=w.length;n++){const p=w.slice(i,i+n),g=p.map(x=>x[0]).join("").replace(/(.)\1+/g,"$1");if(g.length>1&&g.length<17&&!p.every(x=>x[1])&&!wins.has(g))wins.set(g,[ki,i,i+n])}
 }
 const south=/[\u0b80-\u0d7f]/.test(said.join("")),st0=$("state").value,cur=STATES[st0][1]==="hi"||south&&!DAKSHIN.has(st0)?"":st0;
 // हिंदी वाले राज्य को बढ़ावा नहीं: यूपी पहले से चुना रहता है, और मराठी "पुण्यात" पुवायां बन जाता
 // "आज मकई" जुड़कर "आजमाके" सुनाई देता है
 for(const [w,at] of [...wins])if(/^aja...+/.test(w)&&!wins.has(w.slice(3)))wins.set(w.slice(3),at);
 // "विच आलू" = "विचालू", "मा गोलभेडा" = "मागोल बेडा"
 for(const [w,at] of [...wins]){const x=/^[bv]ic...+/.test(w)?w.slice(3):/^ma.{6,}/.test(w)?w.slice(2):"";if(x&&!wins.has(x))wins.set(x,at)}
 // "में" वाला दक्षिणी प्रत्यय हटाकर भी: "हासनदल्लि" = हासन, "कोल्लत्तु" = कोल्लम
 if(south)for(const [w,at] of [...wins]){const x=w.replace(/([dt]?ali|t?il|atu)$/,"");if(x.length>3&&!wins.has(x))wins.set(x,at)}
 if(south)wins.delete("til");// "ईरो टिल" में "टिल" = में, तिल नहीं
 const suna=[...wins].map(([w,at])=>[ank(w),w,at]);
 // जिस भाषा की लिपि में सुना गया, उसी भाषा का नाम पहले: मलयालम "कप्प" कसावा है, कपास नहीं
 const lipi=[["ta","\u0b80-\u0bff"],["te","\u0c00-\u0c7f"],["kn","\u0c80-\u0cff"],["ml","\u0d00-\u0d7f"],["gu","\u0a80-\u0aff"],["pa","\u0a00-\u0a7f"],["ur","\u0600-\u06ff"]].filter(([,r])=>new RegExp("["+r+"]").test(said.join(""))).map(x=>x[0]).concat($("lang").value);
 // एक जैसे नाम कई राज्यों में हैं (हासन, हसनपुर): चुना हुआ राज्य पहले, और दक्षिणी लिपि में सुना गया हो तो दक्षिण के राज्य
 const paas=x=>{const s=x.split("|")[1];return s===cur?.08:south&&DAKSHIN.has(s)?.06:s===st0?.02:0};
 // हर नाम के साथ वह बोली वाला शब्द और सुना हुआ टुकड़ा भी जाता है, ताकि मॉडल देख सके कि नाम क्यों सुझाया गया। छोटे नाम तुक्के से मिलते हैं, इसलिए पीछे
 const nikat=list=>{
  const m=new Map();
  for(const [k,x,word,l] of list){
   let d=.3,hit,at;for(const [w,g,a] of suna)if(w.length>=k.length-2&&w.length<k.length+6){const v=doori(k,w,d);if(v<d){d=v;hit=g;at=a}}
   if(!hit)continue;
   d+=.3/k.length-paas(x)-(l.some(y=>lipi.includes(y))?.04:0);if(!(m.get(x)?.[0]<=d))m.set(x,[d,word+"~"+hit,at]);
  }
  return[...m].sort((x,y)=>x[1][0]-y[1][0]);
 };
 const fasal=nikat(naamSuchi.crops),jagah=nikat(naamSuchi.places);
 // एक ही शब्द फ़सल और जगह दोनों नहीं हो सकता: जिससे वह पक्का मिलता है उसी का, दूसरी सूची में वह पीछे जाता है
 const f0=fasal[0]?.[1],j0=jagah[0]?.[1],takra=(a,b)=>a[2][0]===b[2][0]&&a[2][1]<b[2][2]&&b[2][1]<a[2][2]||b[1].split("~")[1].startsWith(a[1].split("~")[1].slice(0,5))&&a[1].split("~")[1].length>3;
 const hatao=(list,p)=>{for(const [,v] of list)if(p&&p[0]<.1&&v[0]>p[0]&&takra(v,p))v[0]+=.15;return list.sort((x,y)=>x[1][0]-y[1][0])};
 if(f0&&j0){
  // "आलूर दाम" में आलू है, आंध्र का आलूर नहीं: दूसरे राज्य की जगह से पहले वही शब्द फ़सल माना जाता है
  const wahi=cur&&!jagah[0][0].endsWith("|"+cur)&&fasal.find(([,v])=>v[0]<.2&&v[1].split("~")[1]===j0[1].split("~")[1]),f=[...(wahi?wahi[1]:f0)],j=[...j0];
  if(wahi){f[0]=Math.min(f[0],j[0]-.01);hatao(jagah,f)}else{hatao(fasal,j);hatao(jagah,f)}
 }
 // बड़े मेल के भीतर का छोटा टुकड़ा ("बैगन" में "गन") अलग फ़सल नहीं
 if(fasal[0]){const g=fasal[0][1][1].split("~")[1];for(const [,v] of fasal.slice(1)){const h=v[1].split("~")[1];if(h.length<g.length&&g.includes(h))v[0]+=.06}fasal.sort((x,y)=>x[1][0]-y[1][0])}
 const top=(list,n)=>list.slice(0,n).map(([x,[d,why]])=>{const[name,st]=x.split("|");return name+(d<.08?"✓":"")+" ("+(st?st+": ":"")+why+")"});
 // दोनों पक्के हों और दूसरा कोई पास न हो तो भाषा मॉडल से पूछने की ज़रूरत नहीं
 const naam=x=>x[0].split("|")[0],akela=(l,had,door)=>{const a=l[0],b=l.find(x=>a&&naam(x)!==naam(a)&&x[1][1]!==a[1][1]);return a&&a[1][0]<had&&(!b||b[1][0]-a[1][0]>=door)};
 const bhavHi=bhav&&!PLAN.test(said.join(" ")),pakka=bhavHi&&bhasha&&usiBhasha(said[0],bhasha)||(bhavHi&&(!bhasha||bhasha!=="hi"&&bhasha!=="en")&&akela(fasal,.1,.06)&&akela(jagah,.08,.04)?naam(jagah[0])+" में "+naam(fasal[0])+" का भाव":"");
 return{crops:top(fasal,8),places:top(jagah,12),rajya:cur,pakka};
}
// भाषा पक्की पता हो और लिखा साफ़ हो (Sarvam): प्रत्यय हटाकर उसी भाषा के फ़सल के नाम और उसी के राज्यों की जगहें। "മദുരയിൽ", "বর্ধমানে", "तुरीचा"
const JUDA={mr:/(मध्ये|मधील|मधे|ातील|च्या|चा|ची|चे|ात|त|ला)$/,ne:/(मा|को|का|की)$/,bn:/(য়ের|ের|য়|তে|ে|র)$/,as:/(ৰ|ত)$/,gu:/(માં|નો|ની|નું|ના)$/,or:/(ରେ|ର)$/,pa:/(ਵਿੱਚ|ਚ)$/,
ta:/(யில்|வில்|த்தில்|ில்|ின்|யின்|த்தின்)$/,te:/(లో|లోని|ల)$/,kn:/(ದಲ್ಲಿ|ಯಲ್ಲಿ|ನಲ್ಲಿ|ಿನಲ್ಲಿ|ಲ್ಲಿ|ದ|ಯ|ನ)$/,ml:/(യിൽ|ത്തിൽ|ത്ത്|ിൽ|യുടെ|ന്റെ|ിന്റെ|ുടെ)$/};
const PADOS={ne:["West Bengal","Assam"],bn:["Assam"],ta:["Puducherry"],te:["Puducherry"],kn:[],ur:["Telangana","Uttar Pradesh","Bihar"]};
function usiBhasha(text,l){
 if(!JUDA[l]&&l!=="ur")return"";
 const rajya=new Set(Object.keys(STATES).filter(k=>STATES[k][1]===l).concat(PADOS[l]||[])),juda=JUDA[l]||/$^/;
 const w=text.normalize("NFC").toLowerCase().split(/[\s,.?!।;:"“”-]+/).filter(x=>x&&!PRICE.has(x)&&BOLI[x]!=="भाव"&&!PRICE2.test(x)&&!STOP.has(x)&&BOLI[x]!=="");
 // तमिल लिपि में ग/क, द/त, ब/प एक ही अक्षर हैं
 const dhwani=f=>l==="ta"?f.replace(/g/g,"k").replace(/d/g,"t").replace(/b/g,"p"):f;
 const tukde=[];for(let i=0;i<w.length;i++)for(let n=1;n<3&&i+n<=w.length;n++){const x=w.slice(i,i+n).join("");for(const y of new Set([x,x.replace(juda,""),x.replace(/த்தில்$/,"ம்").replace(/(ത്തിൽ|ത്ത്|ത്തിന്റെ)$/,"ം"),...l==="mr"?["े","ा"].map(y=>x.replace(/्या(त|चा|ची|चे|ला)?$/,y)):[]])){const f=dhwani(fold(y).replace(/[^a-z]/g,""));if(f.length>1)tukde.push([ank(f),i,i+n])}}
 const khoje=(list,had,jile)=>{
  const m=new Map();
  for(let [k,x,naam]of list){if(l==="ta")k=ank(dhwani(naam));for(const [g,i,j]of tukde){if(Math.abs(g.length-k.length)>3)continue;const d=doori(k,g,had)+Math.abs(g.length-k.length)*.01+(jile&&!jile.has(x)?.035:0);if(d<had&&!(m.get(x)?.[0]<=d))m.set(x,[d,i,j])}}
  return[...m].sort((a,b)=>a[1][0]-b[1][0]);
 };
 const alag=(a,b)=>a[1][2]<=b[1][1]||b[1][2]<=a[1][1];
 // सबसे पास वाला नाम। कई बराबर मिलें तो तभी, जब आख़िरी शब्द साझा हो: "हरी मिर्च" और "सूखी मिर्च" = मिर्च
 const ek=l=>{const n=[...new Set(l.filter(x=>x[1][0]-l[0][1][0]<.03).map(x=>x[0].split("|")[0]))],aam=(n[0]||"").split(" ").pop();return n.length<2?n[0]:n.every(x=>x===aam||x.endsWith(" "+aam))?aam:""};
 const jagah=khoje(naamSuchi.places.filter(x=>rajya.has(x[1].split("|")[1])),.13,naamSuchi.jile);let fasal=khoje(naamSuchi.crops.filter(x=>x[3].includes("*")||x[3].includes(l)),.1);
 // "নদিয়ায়" नदिया है, नारियल (नादिया) नहीं: फ़सल का नाम दूसरे शब्द में भी मिले तो वही
 if(jagah[0]&&fasal.some(x=>alag(x,jagah[0])))fasal=fasal.filter(x=>alag(x,jagah[0]));
 const f=ek(fasal);if(!f)return"";
 const j=ek(jagah.filter(x=>alag(x,fasal[0])));
 return j?j+" में "+f+" का भाव":"";
}
// माइक कई अंदाज़े देता है: जिसमें फ़सल, जगह या योजना का विषय पहचान में आए वह, बराबरी में पहला।
// saaf: हर शब्द समझ में आया और जगह एक ही राज्य की है, यानी worker.js से दोबारा पूछने की ज़रूरत नहीं
async function best(said,alts){
 let b;try{b=await names()}catch{return{q:said,saaf:false}}
 const mark=(q,sure)=>{
  const u=understand(q,b),odd=u.rest.filter(w=>(u.crops.length||u.spots.length)&&!PLAN.test(q)&&!popular(q).length||!topic(w)).length,plan=!u.price&&(popular(q).length||u.rest.some(topic));
  if(mausamKaSawal(q)&&!u.price)return{q,poora:u.spots.length>0||!!u.state,n:3+(u.spots.length||u.state?2:0),saaf:sure};
  // "पंजाब की योजना", "पंजाब की आशीर्वाद योजना": राज्य समझ में आ गया, तो बात पूरी है
  if(u.state&&!u.price&&(PLAN.test(q)||!u.rest.length&&!u.crops.length&&!u.spots.length))return{q,poora:true,n:3+(plan?2:0)-odd*.3,saaf:sure};
  return{q,poora:u.crops.length>0&&u.spots.length>0||plan&&PLAN.test(q),n:(u.crops.length?2:0)+(u.spots.length?2:0)+(u.price?1:0)+(plan?2:0)-odd*.3,saaf:sure&&!(new Set(u.spots.map(x=>x.k)).size>1&&!u.state)&&!(plan&&!PLAN.test(q)&&(u.crops.length||q.split(/\s+/).some(x=>PRICE2.test(x))))&&(Object.keys(about(q).o).length>0||!!langAsked(q)||/(^|\s)(मेरी|मुझे|meri|mujhe|my)(\s|$)/i.test(q)&&!u.price&&!plan&&PLAN.test(q)||(plan?planWords(q).every(topic):!odd&&u.crops.length+u.spots.length>0))};
 };
 const all=[];
 for(const q of new Set([said,...alts])){all.push(mark(q,true));const s=suno(q,b);if(s)all.push(mark(s,!andaza))}
 return all.reduce((x,y)=>y.n>x.n?y:x);
}
async function listen(code,again){
 const note=k=>{$("micmsg").textContent=k==="micno"&&IOS?t(k).replace(CHROME,"Safari"):t(k)};
 if(rec){rec.tap();return}
 if(!SR){note("micno");return}
 hush();
 let said="",alts=[],bad="",done=false,tapped=false,timer,n;
 const r=new SR(),me=rec={};
 r.over=new Promise(ok=>r.shut=ok);
 const after=(ms,f)=>{clearTimeout(timer);timer=setTimeout(f,ms)};
 const finish=()=>{
  if(done)return;done=true;clearTimeout(timer);rec=null;$("mic").setAttribute("aria-pressed","false");
  // अपने आप ख़त्म न हो तो थोड़ी देर बाद माइक बंद
  if(session===r)setTimeout(()=>{if(session===r)try{r.abort()}catch{}},4000);
  if(said){
   note("load");
   (async()=>{const{q}=await best(said,alts);missed=false;await ask(q);if(missed&&$("ask").value===q&&!rec){ear++;note("micfail")}})();
   return;
  }
  khatam(n);
  if(bad==="language-not-supported"&&code!=="hi-IN"){listen("hi-IN");return}
  // iPhone का माइक कभी-कभी चालू दिखकर भी कुछ नहीं सुनता: एक बार अपने आप नए सिरे से
  if(IOS&&!again&&!tapped&&!/not-allowed|service|language/.test(bad)){listen(code,true);return}
  note(bad==="not-allowed"?"micdeny":/network|service|audio-capture|language/.test(bad)?"micno":"micfail");
  if(again&&!bad)$("micmsg").textContent+=" "+t("micno").replace(CHROME,"Safari");// दोबारा भी कुछ नहीं सुना: लिखकर पूछने का रास्ता
 };
 const quiet=()=>{if(IOS)finish();else{r.stop();after(1500,finish)}};
 me.tap=()=>{tapped=true;quiet()};
 r.lang=code;r.interimResults=true;r.maxAlternatives=5;
 r.onresult=e=>{if(done)return;const a=[...e.results];said=joined(a)||said;alts=a.length===1?[...a[0]].map(x=>x.transcript.trim()):[];$("ask").value=said;after(a.every(x=>x.isFinal)?700:IOS?1800:4000,quiet)};
 r.onerror=e=>{bad=e.error;after(500,finish)};
 r.onend=()=>{if(session===r)session=null;r.shut();finish()};
 $("ans").hidden=true;$("ask").value="";$("mic").setAttribute("aria-pressed","true");
 n=shuru();
 if(IOS){
  $("micmsg").textContent=t("load");
  if(session){const o=session;await Promise.race([o.over,pause(again?0:2500)]);if(session===o)try{o.abort()}catch{}}
  if(started||uttered.length)await cue();
  if(done)return;
 }
 note("hear");
 try{session=r;r.start();started=true;after(IOS&&!again?7000:12000,quiet)}catch{session=null;bad="service";finish()}
}
// ब्राउज़र एक बार में एक ही भाषा सुनता है। हिंदी वाला "गुड़ प्राइस इन शामली" भी सही लिखता है, अंग्रेज़ी वाला हिंदी को बिगाड़ देता है ("Gudu Kari"),
// इसलिए हिंदी राज्य में अंग्रेज़ी चुनी हो तब भी पहले हिंदी। बात समझ न आए तो अगली बार दूसरी भाषा से सुनते हैं; जो चली वही आगे भी
let ear=0,earFor="";
function ears(){
 const l=$("lang").value,own=STATES[$("state").value][1];
 return [...new Set(l!=="en"?[l,own,"hi","en"]:own==="hi"?["hi","en"]:["en",own,"hi"])].filter(x=>SPEECH[x]);
}
function earCode(){const a=ears(),k=a.join();if(k!==earFor){earFor=k;ear=0}return SPEECH[a[ear%a.length]]}
// पब्लिक साइट पर आवाज़ रिकॉर्ड होकर worker.js के पास जाती है: वह बोली गई भाषा खुद पहचानता है, ऐप में जो भी चुनी हो।
// वह न मिले (इंटरनेट, मुफ़्त सीमा, पुराना फ़ोन, file://) तो ऊपर वाला ब्राउज़र का तरीका
const SUNO=/\.workers\.dev$|^localhost$/.test(location.hostname)&&window.MediaRecorder&&navigator.mediaDevices&&(window.AudioContext||window.webkitAudioContext);
let sunoOff=false;
// worker.js के अंदाज़े एक-एक करके आते हैं। जिस पहले अंदाज़े में सब साफ़ हो (फ़सल और जगह दोनों, या योजना), वही जवाब है; वरना पूरी सूची
async function dhara(r,boli){
 const rd=r.body.getReader(),dec=new TextDecoder();let buf="";
 for(;;){
  const {done,value}=await rd.read();buf+=done?"\n":dec.decode(value,{stream:true});
  let i;while((i=buf.indexOf("\n"))>=0){
   const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!l)continue;
   const x=JSON.parse(l);if(x.text){boli(x.lc||"");return x.text}if(!x.ek)throw 0;
   const g=await best(x.ek,[x.ek]);if(g.saaf&&g.poora){rd.cancel().catch(()=>{});return[x.ek]}
  }
  if(done)throw 0;
 }
}
// बोलने के दौरान ही चुने हुए राज्य के भाव और योजनाओं की फ़ाइलें खुलती हैं, सवाल के बाद नहीं। बहुत धीमे या कम डेटा वाले नेट पर नहीं
function taiyaari(){
 const n=navigator.connection||{},k=$("state").value,m=slug(k);if(n.saveData||/2g/.test(n.effectiveType||""))return;
 Promise.resolve(MANDI[m]||script("mandi/"+m+".js",()=>MANDI[m])).catch(()=>{}).then(()=>Promise.allSettled([load(k),load("Central"),side("apply",k),side("apply","Central")]));
}
async function record(){
 hush();
 const me=rec={tap(){}},asked=arun,mic=$("mic"),note=k=>{$("micmsg").textContent=t(k)};
 const n=shuru(),drop=()=>{if(rec===me)rec=null;khatam(n);mic.setAttribute("aria-pressed","false")},plain=()=>{drop();listen(earCode())};
 $("ans").hidden=true;$("ask").value="";note("load");mic.setAttribute("aria-pressed","true");
 names().catch(()=>{});// बोलने के दौरान ही नामों की सूची तैयार, ताकि जवाब के समय इंतज़ार न हो
 taiyaari();
 let ctx,stream,blob,spoke=false,early=null;
 // aur: worker.js आवाज़ को बाकी भाषाएँ मानकर भी सुनता है। deep: सुने हुए शब्दों का मतलब एक हिंदी लाइन में लौटाता है ("शामली में गुड़ का भाव"); सवाल न हो तो ख़ाली
 let said,paas,lc="";// lc: Sarvam ने सुना हो तो बोली गई भाषा; उसका लिखा भरोसे लायक है, इसलिए दोबारा नहीं सुना जाता
 const send=async(kaam,body=blob,cut=new AbortController())=>{
  const late=setTimeout(()=>cut.abort(),15000),k=$("state").value,p=new URLSearchParams({lang:$("lang").value,own:STATES[k][1]});
  if(!kaam)p.set("dhara",1);
  if(kaam==="aur")p.set("aur",said.join(" ").slice(0,200));
  if(kaam==="deep"){for(const[x,y]of Object.entries({deep:1,crops:paas.crops.join("; "),places:paas.places.join("; "),rajya:paas.rajya,heard:said.slice(0,6).map(x=>x.slice(0,200)).join("\n")}))p.set(x,y);body="-"}
  try{
   const r=await fetch("suno?"+p,{method:"POST",body,signal:cut.signal});
   if(!r.ok){if(!kaam&&body===blob)sunoOff=true;throw 0}
   if(kaam||!r.body)return JSON.parse((await r.text()).trim().split("\n").pop()).text;
   try{return await dhara(r,l=>lc=l)}catch(e){if(body===blob&&!cut.signal.aborted)sunoOff=true;throw e}
  }finally{clearTimeout(late)}
 };
 try{
  ctx=new SUNO();ctx.resume().catch(()=>{});
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
 }catch(e){if(ctx)ctx.close();if(/NotAllowed|Security/.test(e.name)){drop();note("micdeny")}else plain();return}
 try{
  const type=["audio/webm;codecs=opus","audio/mp4"].find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x));
  const opt={...(type&&{mimeType:type}),audioBitsPerSecond:24000},m=new MediaRecorder(stream,opt),bits=[];
  // jaldi: दूसरी रिकॉर्डिंग, जो 0.6 सेकंड की चुप्पी पर ही भेज दी जाती है। चुप्पी बनी रही तो यही जवाब चलता है; फिर से बोले तो इसे छोड़कर पूरी रिकॉर्डिंग जाती है
  let jaldi=null;try{jaldi=new MediaRecorder(stream,opt)}catch{}
  const part=[];
  if(jaldi){
   jaldi.ondataavailable=e=>{if(e.data.size)part.push(e.data)};
   jaldi.onstop=()=>{if(early&&part.length)early.said=send("",new Blob(part,{type:jaldi.mimeType}),early.cut).then(x=>x.length?x:null,()=>null)};
  }
  const see=ctx.createAnalyser(),wave=new Float32Array(see.fftSize=2048);ctx.createMediaStreamSource(stream).connect(see);
  await new Promise((ok,no)=>{
   let floor=1,last=0,loud=0;const from=Date.now();
   const stop=()=>{clearInterval(tick);if(jaldi&&jaldi.state!=="inactive")jaldi.stop();if(m.state!=="inactive")m.stop()};
   // चुप होते ही रुकना: आवाज़ कमरे के शोर से काफ़ी ऊपर हो तभी बोलना माना जाता है
   const tick=setInterval(()=>{
    const now=Date.now();
    if(ctx.state!=="running"){spoke=true;if(now-from>7000)stop();return}
    see.getFloatTimeDomainData(wave);
    const v=Math.sqrt(wave.reduce((a,x)=>a+x*x,0)/wave.length);
    if(v>0)floor=Math.min(floor*1.01,v);
    if(v>Math.max(.008,floor*2.5)){last=now;if(++loud>1)spoke=true;if(early){early.cut.abort();early=null}}
    else if(spoke&&jaldi&&jaldi.state==="recording"&&now-last>600){early={cut:new AbortController()};jaldi.stop()}
    if(spoke?now-last>1500||now-from>15000:now-from>8000)stop();
   },100);
   m.ondataavailable=e=>{if(e.data.size)bits.push(e.data)};
   m.onerror=e=>{clearInterval(tick);no(e.error)};
   m.onstop=()=>{clearInterval(tick);blob=new Blob(bits,{type:m.mimeType});ok()};
   me.tap=()=>{me.tap=()=>{};spoke=spoke||Date.now()-from>1000;stop()};
   m.start();try{jaldi&&jaldi.start()}catch{jaldi=null}
   note("hear");
  });
 }catch{plain();return}finally{stream.getTracks().forEach(x=>x.stop());ctx.close()}
 me.tap=()=>{};mic.setAttribute("aria-pressed","false");
 if(!spoke){drop();note("micfail");return}
 note("load");
 try{said=early&&await early.said||await send()}catch{if(arun===asked)plain();else drop();return}
 const theek=x=>x.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\bmandy\b/gi,"mandi");
 said=said.map(theek);
 let got=said.length?await best(said[0],said):{};
 // Sarvam: भाषा पक्की है, तो उसी भाषा के नाम सबसे पहले ("கடலூரில்" कडलूर है, चना (कडलै) नहीं)
 if(lc&&said.length&&arun===asked)try{await names();const p=milte(said,lc).pakka;if(p)got=await best(p,[p]);else if(!got.saaf&&(popular(said[0]).length||PLAN.test(said[0])&&planWords(said[0]).length))got={q:said[0],saaf:true}}catch{}
 // फ़सल और जगह दोनों की आवाज़ पक्की मिल जाए तो न दूसरी भाषाओं में दोबारा सुनना, न भाषा मॉडल से पूछना
 if(said.length&&!lc&&!got.saaf&&arun===asked)try{await names();const p=milte(said).pakka;if(p)got=await best(p,[p])}catch{}
 if(said.length&&!lc&&!got.saaf&&arun===asked&&/^(hi|en)$/.test($("lang").value))try{const x=(await send("aur")).map(theek).filter(x=>!said.includes(x));if(x.length){said.push(...x);const g=await best(said[0],said);if(g.saaf)got=g}}catch{}
 if(said.length&&!got.saaf&&arun===asked)try{await names();paas=milte(said);const t=paas.pakka?[paas.pakka]:await send("deep");got=t[0]?await best(t[0],t):{}}catch{}
 drop();
 if(arun!==asked)return;// इस बीच लिखकर पूछ लिया
 if(got.q)ask(got.q);
 else if(said.length){$("ask").value=said[0];note("micnote");answer('"'+said[0]+'"',[t("notgot")])}
 else note("micfail");
}
$("mic").onclick=()=>{if(rec)rec.tap();else if(SUNO&&!sunoOff&&navigator.onLine)record();else listen(earCode())};

$("lang").onchange=()=>setLang($("lang").value);
// राज्य बदलने से भाषा नहीं बदलती: भाषा सिर्फ़ लोग खुद बदलते हैं
$("state").onchange=()=>{hush();arun++;store.set("state",$("state").value);$("ans").hidden=true;return taaza()};
// ---------- रंग ----------
// रंग gaon-saathi.html की CSS में [data-theme] से आते हैं; यहाँ सिर्फ़ चुनना और याद रखना है
function setTheme(name){
 const all=[...document.querySelectorAll("#themes button")],b=all.find(x=>x.dataset.v===name)||all[0];
 document.documentElement.dataset.theme=b.dataset.v;all.forEach(x=>x.setAttribute("aria-pressed",x===b));
 document.querySelector("meta[name=theme-color]").content=getComputedStyle(b.firstElementChild).getPropertyValue("--fill").trim();
}
document.querySelectorAll("#themes button").forEach(b=>b.onclick=()=>{setTheme(b.dataset.v);store.set("theme",b.dataset.v)});
$("paint").onclick=()=>{const p=$("themes"),open=p.hidden;p.hidden=!open;$("paint").setAttribute("aria-expanded",open)};
setTheme(store.get("theme"));

Promise.resolve(setLang(LANGS[store.get("lang")]?store.get("lang"):"hi")).finally(()=>document.documentElement.classList.remove("wait"));

// ---------- विज़िट की गिनती ----------
// सिर्फ़ पब्लिक साइट पर, Abacus (abacus.jasoncameron.dev) से। नाम, जगह या जवाब नहीं भेजे जाते; Abacus को IP पता दिख सकता है।
// एक टैब में एक ही बार गिनते हैं; पेज ताज़ा करने पर सिर्फ़ गिनती पढ़ते हैं। गिनती न आए तो लाइन छिपी रहती है।
async function countVisit(){
 if(location.protocol!=="https:")return;
 const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});
 // हर गिनती अलग याद रखते हैं, ताकि एक फ़ेल हो तो दूसरी दोबारा न बढ़े
 const num=async key=>{
  let how="hit";try{if(sessionStorage.getItem("gs-"+key))how="get"}catch{}
  const r=await fetch("https://abacus.jasoncameron.dev/"+how+"/gaon-saathi/"+key,{cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});
  if(!r.ok)throw Error(r.status);
  try{sessionStorage.setItem("gs-"+key,"1")}catch{}
  return(await r.json()).value;
 };
 try{
  const [all,day]=await Promise.all([num("visits"),num("day-"+today)]);
  $("vall").textContent=all.toLocaleString("en-IN");$("vday").textContent=day.toLocaleString("en-IN");$("visits").hidden=false;
 }catch{}
}
countVisit();

// ---------- बिना इंटरनेट ----------
// sw.js खोली हुई हर फ़ाइल की कॉपी फ़ोन में रखता है। पहली बार में जो फ़ाइलें उससे पहले आ गईं, वे यहाँ से रखी जाती हैं।
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))addEventListener("load",async()=>{
 try{
  const first=!navigator.serviceWorker.controller;
  await navigator.serviceWorker.register("sw.js");
  if(!first)return;
  await navigator.serviceWorker.ready;
  const box=await caches.open("gaon-saathi"),mine=performance.getEntriesByType("resource").map(r=>r.name).filter(u=>u.startsWith(location.origin)&&!u.endsWith("sw.js"));
  await Promise.allSettled([location.href.split("#")[0],...new Set(mine)].map(u=>box.add(u)));
 }catch{/* न चले तो ऐप पहले जैसी ही रहती है */}
});
