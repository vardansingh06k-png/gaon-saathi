// myScheme वाले डेटा (बाकी data/*.js) से अलग जोड़ी या सुधारी गई योजनाएँ। build-data.ps1 इस फ़ाइल को नहीं छूता।
// हर योजना की जानकारी "src" वाली जगह से 26 दिसंबर 2026 को देखी गई। हिंदी रूप lang/yojana-*.js में इसी slug से है।
// a: आवेदन की सरकारी साइट, w: जानकारी का सरकारी पेज
const AUR={
"Uttar Pradesh":[
{s:"cm-kamal",n:"Mukhyamantri Kamal Yojana (CM Kamal)",c:["Women and Child","Business & Entrepreneurship"],g:"f",lo:18,hi:60,
 b:"• ₹20,000 grant in two instalments of ₹10,000 each, to start or grow own work.\n• The first instalment comes after the application is approved, the second after skill training.\n• Optional interest-free loan without guarantee: up to ₹5 lakh, and later up to ₹10 lakh, if the bank approves.",
 e:"• Woman aged 18 to 60, permanent resident of Uttar Pradesh, with her name on the voter list.\n• Only one woman per family.\n• Bank account linked to Aadhaar.\n• Not for income tax payers, government or contract employees, or elected representatives.",
 d:"Aadhaar card\nVoter ID card\nBank passbook",a:"https://cmkamal.up.gov.in/",w:"https://cmkamal.up.gov.in/",
 src:"https://www.aajtak.in/uttar-pradesh/story/cm-kamal-yojana-registration-begins-women-get-20000-know-steps-how-to-apply-direct-link-www-cmkamal-up-gov-in-lcly-dskc-2721969-2026-12-15 https://cmkamalyojana.quicksarkari.com/shasanadesh-pdf/"},
{s:"cm-yuva",n:"Mukhyamantri Yuva Udyami Vikas Abhiyan (CM YUVA)",c:["Business & Entrepreneurship"],lo:21,hi:40,
 b:"• Interest-free loan of up to ₹5 lakh, without collateral, to start own business.\n• 10% of the project cost as margin money subsidy.",
 e:"• Age 21 to 40 years.\n• At least class 8 pass, or certified training, diploma or degree.\n• Not getting a loan subsidy from any other central or state scheme.\n• Manufacturing, service and trade are all covered.",
 d:"Identity proof\nAge proof\nTraining certificate\nProject report",a:"https://msme.up.gov.in/",w:"https://msme1connect.up.gov.in/Home/SchemesList/66",src:"https://msme1connect.up.gov.in/Home/SchemesList/66"},
{s:"vssy-up",n:"Vishwakarma Shram Samman Yojana 2.0",c:["Skills & Employment","Business & Entrepreneurship"],lo:18,
 b:"• Free training of up to 10 days.\n• Toolkit worth up to ₹15,000 after training.\n• Loan of up to ₹10 lakh without collateral or interest, with 15% margin money subsidy.",
 e:"• Resident of Uttar Pradesh, aged 18 or above.\n• Works in one of the 25 covered trades, such as carpenter, tailor, potter or plumber.\n• Has not received any toolkit in the last two years.",
 d:"",a:"https://diupmsme.upsdc.gov.in/",w:"https://msme1connect.up.gov.in/Home/SchemesList/1",src:"https://msme1connect.up.gov.in/Home/SchemesList/1"},
{s:"nandini-up",n:"Nandini Krishak Samriddhi Yojana",c:["Agriculture,Rural & Environment"],
 b:"• 50% subsidy on a dairy unit of 25 cows, up to ₹31.25 lakh, paid in three instalments.\n• 15% is the farmer's own share and 35% is a bank loan.\n• Applications for this year closed on 18 December 2026. Check the site for the next round.",
 e:"• At least 3 years of experience of keeping cows or buffaloes, certified by the Chief Veterinary Officer.\n• 0.5 acre of land for the shed, and arrangement for green fodder.\n• Sahiwal, Gir, Tharparkar or Gangatiri breed.\n• Not for those who got Kamdhenu, Mini or Micro Kamdhenu earlier.",
 d:"Experience certificate from the Chief Veterinary Officer\nAffidavit on fodder\nBank statement of six months (if using own money)",a:"https://nandbabadugdhmission.up.gov.in/",w:"https://nandbabadugdhmission.up.gov.in/Nandani-Krishak-Samridhi-Yojna.php",src:"https://nandbabadugdhmission.up.gov.in/Nandani-Krishak-Samridhi-Yojna.php"},
{s:"mini-nandini-up",n:"Mini Nandini Krishak Samriddhi Yojana",c:["Agriculture,Rural & Environment"],
 b:"• 50% subsidy on a dairy unit of 10 cows, up to ₹11.80 lakh, paid in two instalments.\n• 15% is the farmer's own share and 35% is a bank loan.\n• Applications for this year closed on 18 December 2026. Check the site for the next round.",
 e:"• At least 3 years of experience of keeping cows or buffaloes, certified by the Chief Veterinary Officer.\n• About 0.20 acre of land, and arrangement for fodder.\n• Sahiwal, Gir or Tharparkar breed.\n• Not for those who got Kamdhenu, Nandini or Swadeshi Gau Samvardhan earlier.\n• At least half the places are for women.",
 d:"Experience certificate from the Chief Veterinary Officer\nAffidavit on fodder\nBank statement of six months (if using own money)",a:"https://nandbabadugdhmission.up.gov.in/",w:"https://nandbabadugdhmission.up.gov.in/mini_nandini.php",src:"https://nandbabadugdhmission.up.gov.in/mini_nandini.php"},
// रकम और कमाई की सीमा बढ़ चुकी है; myScheme पर पुरानी है
{s:"msvy",n:"Mukhyamantri Samuhik Vivah Yojana",c:["Social welfare & Empowerment"],
 b:"• ₹60,000 to the bride.\n• Wedding items worth ₹25,000.",
 e:"• Couple from Uttar Pradesh, from any community.\n• Family income up to ₹3,00,000 a year.\n• Bride aged 18 or above and groom 21 or above.\n• The wedding takes place in a mass marriage ceremony.",
 d:"Photo of bride and groom (couple)\nAadhaar card or Voter ID card of the couple (bride and groom)\nBirth certificate of the bride and groom (couple)\nBank passbook of the girl\nAddress proof\nIncome certificate of the applying family\nCaste Certificate (only for SC, ST and OBC)",
 a:"https://cmsvy.upsdc.gov.in/",w:"https://saharanpur.nic.in/scheme/chief-minister-mass-marriage-scheme/",src:"https://saharanpur.nic.in/scheme/chief-minister-mass-marriage-scheme/"}
],
"Central":[
{s:"ssy",n:"Sukanya Samriddhi Yojana",c:["Women and Child","Banking,Financial Services and Insurance"],
 b:"• Savings account in a daughter's name with 8.2% interest a year (October to December 2026; the rate can change every three months).\n• The account matures 21 years after opening.\n• Up to half the money can be taken out for her studies once she is 18 or has passed class 10.",
 e:"• For a girl below 10 years of age, opened by a parent or legal guardian.\n• Up to two girls in a family (more for twins or triplets).\n• Deposit at least ₹250 and at most ₹1,50,000 a year, for 15 years.",
 d:"Birth certificate of the girl\nAadhaar of the parent or guardian\nPAN card or Form 60\nAccount opening form",
 h:"post",w:"https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc2026121762801.pdf",src:"https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc2026121762801.pdf"},
{s:"mgnrega",n:"VB-G RAM G rural work guarantee (earlier MGNREGA)",c:["Skills & Employment","Social welfare & Empowerment"],lo:18,
 b:"• From 1 July 2026 a new law has replaced MGNREGA. A rural household is guaranteed 125 days of work a year.\n• Wages come weekly, or within 15 days, directly into the bank or post office account. Late payment carries compensation.\n• If work is not given in time after asking, there is an unemployment allowance.",
 e:"• Rural household whose adult members are ready for unskilled manual work.\n• Old MGNREGA job cards with e-KYC stay valid until the new card is issued.\n• Without a job card, register at the Gram Panchayat.",
 d:"Aadhaar card\nPhoto\nBank or post office passbook",h:"panchayat",w:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259703&reg=3&lang=1",src:"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259703&reg=3&lang=1"}
]};
