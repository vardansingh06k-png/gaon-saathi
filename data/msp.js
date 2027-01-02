// सरकारी दाम (MSP), ₹ प्रति क्विंटल। नया साल जोड़ते समय पुरानी लाइन रहने दें: तारीख निकलते ही वह अपने आप हट जाती है।
// s: [कब से, कब तक, दाम, ...]। दो दाम वाली फ़सल में g उनके नाम हैं। c: मंडी डेटा के फ़सल-नाम।
// no: वे किस्में जिन पर यह दाम लागू नहीं, या पक्का नहीं (दाल, बासमती, काबुली चना, बीज, ओटी हुई कपास)।
// साल: खरीफ़ 1 अक्टूबर से 30 सितंबर, रबी 1 अप्रैल से 31 मार्च (ies.gov.in)।
// खरीफ़ 2026-27: pib.gov.in PRID=2260617। रबी 2026-27: desagri.gov.in, MSP Statement 12.12.2025। रबी 2027-28: pib.gov.in PRID=2316941।
// तोरिया 2026-27: desagri.gov.in की सूचना, 21.11.2025। 2027-28 का दाम अभी नहीं मिला।
(()=>{
const rabi=(a,b)=>[["2026-04-01","2027-03-31",a],...b?[["2027-04-01","2028-03-31",b]]:[]],kharif=(...a)=>[["2026-10-01","2027-09-30",...a]];
GS_MSP([
 {c:["Wheat"],s:rabi(2585,2610)},
 {c:["Barley(Jau)"],s:rabi(2150,2286)},
 {c:["Bengal Gram(Gram)(Whole)"],no:/split|kabul|white/i,s:rabi(5875,5958)},
 {c:["Lentil(Masur)(Whole)"],no:/split/i,s:rabi(7000,7390)},
 {c:["Mustard"],s:rabi(6200,6613)},
 {c:["Safflower"],s:rabi(6540,7215)},
 {c:["Toria"],s:rabi(6200)},
 {c:["Paddy(Common)","Paddy(Fine/Superfine/Grade A)"],no:/basmati|\b(1121|1401|1509|1692|1718|1847|1885|1886)\b/i,g:["gcom","ga"],s:kharif(2441,2461)},
 {c:["Jowar(Sorghum)"],g:["ghyb","gmal"],s:kharif(4023,4073)},
 {c:["Bajra(Pearl Millet/Cumbu)"],s:kharif(2900)},
 {c:["Ragi(Finger Millet)"],no:/feed/i,s:kharif(5205)},
 {c:["Maize"],no:/feed|sweet|popcorn/i,s:kharif(2410)},
 {c:["Red gram/Arhar/Tur(whole)"],no:/split/i,s:kharif(8450)},
 {c:["Green Gram(Moong)(Whole)"],no:/split|dhall|\bdal\b/i,s:kharif(8780)},
 {c:["Black Gram(Urd Beans)(Whole)"],no:/split|dhall|\bdal\b/i,s:kharif(8200)},
 {c:["Groundnut"],no:/seed|kernel|shelled/i,s:kharif(7517)},
 {c:["Sunflower/Sunflower Seed"],s:kharif(8343)},
 {c:["Soyabean"],s:kharif(5708)},
 {c:["Sesamum(Sesame,Gingelly,Til)"],s:kharif(10346)},
 {c:["Niger Seed(Ramtil)"],s:kharif(10052)},
 {c:["Cotton"],no:/(^|\()ginned/i,g:["gmed","glong"],s:kharif(8267,8667)}
]);
})();
