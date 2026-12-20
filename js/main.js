// ---- Content (photos from facebook.com/sanjaysharmaaofficial; date is optional) ----
// Each post has Hindi (title/text/body) and English (titleEn/textEn/bodyEn) copy.
// text = short card summary, body = full details shown in the "Read more" popup.
const events = [
  { img: 'images/events/janganana-2027.jpg', photos: ['images/events/janganana-2027-2.jpg'],
    title: 'जनगणना-2027 जन-जागरूकता कार्यक्रम', text: 'जनपद बुलंदशहर में "शुभ जनगणना" कार्यक्रम — अब हर नागरिक बनेगा भागीदार...',
    body: 'जनपद बुलंदशहर में आयोजित "शुभ जनगणना" जन-जागरूकता कार्यक्रम में सहभागिता की और क्षेत्रवासियों से जनगणना-2027 में बढ़-चढ़कर भाग लेने का आह्वान किया — "अब हर नागरिक बनेगा भागीदार"।\n\nकार्यक्रम में जनगणना की प्रक्रिया की जानकारी दी गई: पहले चरण में नागरिक स्व-गणना (Self Enumeration) कर सकेंगे, और दूसरे चरण में घर-घर जाकर सर्वेक्षण किया जाएगा। सही आँकड़े ही सही योजनाओं का आधार हैं, इसलिए हर परिवार की भागीदारी ज़रूरी है।',
    titleEn: 'Census-2027 Awareness Programme', textEn: '"Shubh Janganana" programme in Bulandshahr district — now every citizen becomes a participant...',
    bodyEn: 'Took part in the "Shubh Janganana" awareness programme in Bulandshahr district and urged residents to participate fully in Census-2027 — "now every citizen becomes a participant".\n\nThe programme explained how the census will work: in the first phase citizens can count themselves through Self Enumeration, and in the second phase a house-to-house survey will be carried out. Accurate data is the foundation of good schemes, so every family\'s participation matters.' },
  { img: 'images/events/bhagwat-katha.jpg', photos: ['images/events/bhagwat-katha-2.jpg', 'images/events/bhagwat-katha-3.jpg', 'images/events/bhagwat-katha-4.jpg', 'images/events/bhagwat-katha-5.jpg', 'images/events/bhagwat-katha-6.jpg'],
    title: 'श्रीमद्भागवत कथा में सहभागिता', text: 'कथा आयोजन में पहुँचकर क्षेत्रवासियों के साथ धर्मलाभ लिया...',
    body: 'नगर अनूपशहर में आयोजित श्रीमद्भागवत कथा में पहुँचकर कथा श्रवण किया और क्षेत्रवासियों के साथ धर्मलाभ लिया। कथा व्यास जी का स्वागत एवं सम्मान कर प्रभु श्रीकृष्ण से क्षेत्र की सुख-समृद्धि की कामना की।\n\nबड़ी संख्या में श्रद्धालु माताएँ-बहनें और क्षेत्रवासी कथा में उपस्थित रहे।',
    titleEn: 'Attended Shrimad Bhagwat Katha', textEn: 'Joined residents at the Katha and received blessings...',
    bodyEn: 'Attended the Shrimad Bhagwat Katha held in Anupshahr town, listened to the Katha and joined residents in prayer. Welcomed and honoured the Katha Vyas ji and prayed to Lord Krishna for the happiness and prosperity of the region.\n\nA large number of devotees and residents were present.' },
  { img: 'images/events/ramlila.jpg', photos: ['images/events/ramlila-2.jpg', 'images/events/ramlila-3.jpg', 'images/events/ramlila-4.jpg', 'images/events/ramlila-5.jpg'],
    title: 'रामलीला मंचन में सहभागिता', text: 'रामलीला कार्यक्रम में पहुँचकर कलाकारों का उत्साहवर्धन किया...',
    body: 'रामलीला कार्यक्रम में पहुँचकर मंचन देखा, कलाकारों का तिलक कर स्वागत किया और उनका उत्साहवर्धन किया।\n\nरामलीला हमारी संस्कृति और मर्यादा पुरुषोत्तम श्रीराम के आदर्शों को नई पीढ़ी तक पहुँचाने का माध्यम है।',
    titleEn: 'Attended the Ramlila', textEn: 'Visited the Ramlila programme and encouraged the artists...',
    bodyEn: 'Visited the Ramlila programme, watched the performance, welcomed the artists with a tilak and encouraged them.\n\nThe Ramlila carries our culture and the ideals of Maryada Purushottam Shri Ram to the next generation.' },
  { img: 'images/events/chaupal.jpg', photos: ['images/events/chaupal-2.jpg', 'images/events/chaupal-3.jpg', 'images/events/chaupal-4.jpg'],
    title: 'जनसंवाद एवं चौपाल', text: 'क्षेत्रवासियों के बीच बैठकर उनकी समस्याएँ एवं सुझाव सुने...',
    body: 'क्षेत्रवासियों के बीच बैठकर चौपाल लगाई, उनकी समस्याएँ एवं सुझाव सुने और समाधान का भरोसा दिलाया।\n\nजनता से सीधा संवाद ही जनसेवा की सबसे मज़बूत कड़ी है।',
    titleEn: 'Jan Samvad & Chaupal', textEn: 'Sat with residents to listen to their problems and suggestions...',
    bodyEn: 'Held a chaupal among residents, listened to their problems and suggestions, and assured them of solutions.\n\nDirect conversation with the people is the strongest link in public service.' },
  { img: 'images/events/baithak.jpg', photos: ['images/events/baithak-2.jpg', 'images/events/baithak-3.jpg', 'images/events/baithak-4.jpg', 'images/events/baithak-5.jpg'],
    title: 'बैठक में सहभागिता', text: 'क्षेत्र के लोगों के साथ बैठक कर विभिन्न विषयों पर चर्चा...',
    body: 'क्षेत्र के लोगों के साथ बैठक कर विभिन्न विषयों पर चर्चा की और उनके सुझाव सुने।',
    titleEn: 'Attended a Meeting', textEn: 'Met people of the area and discussed various issues...',
    bodyEn: 'Met people of the area, discussed various issues and listened to their suggestions.' },
  { img: 'images/events/snatak-chunav.jpg', photos: ['images/events/snatak-chunav-2.jpg', 'images/events/snatak-chunav-3.jpg', 'images/events/snatak-chunav-4.jpg', 'images/events/snatak-chunav-5.jpg', 'images/events/snatak-chunav-6.jpg'],
    title: 'मेरठ खंड स्नातक क्षेत्र चुनाव शिविर', text: 'भाजपा प्रत्याशी श्री दिनेश कुमार गोयल के समर्थन में आयोजित शिविर...',
    body: 'मेरठ खंड स्नातक क्षेत्र से भारतीय जनता पार्टी के प्रत्याशी श्री दिनेश कुमार गोयल के समर्थन में आयोजित शिविर में सहभागिता की।\n\nशिविर में स्नातक मतदाताओं से श्री दिनेश कुमार गोयल के नाम के आगे वरीयता क्रम "1" लिखकर आशीर्वाद प्रदान करने का अनुरोध किया गया।',
    titleEn: 'Meerut Division Graduates\' Constituency Camp', textEn: 'Camp organised in support of BJP candidate Shri Dinesh Kumar Goyal...',
    bodyEn: 'Took part in a camp organised in support of Shri Dinesh Kumar Goyal, the BJP candidate for the Meerut Division Graduates\' constituency.\n\nGraduate voters were requested to give their blessings by marking preference "1" against Shri Dinesh Kumar Goyal\'s name.' },
];

const mereVichar = [
  { date: '2026-10-24', img: 'images/vichar/itbp-diwas.jpg',
    title: 'जहाँ साँस थम जाए, वहाँ डटे हैं हिमवीर', text: 'भारत तिब्बत सीमा पुलिस बल के स्थापना दिवस पर सभी हिमवीरों को नमन...',
    body: 'भारत तिब्बत सीमा पुलिस बल (ITBP) के स्थापना दिवस पर सभी हिमवीरों को नमन। बर्फ़ीली चोटियों और कठिन परिस्थितियों में देश की सीमाओं की रक्षा करने वाले जवानों का साहस हम सबके लिए प्रेरणा है।',
    titleEn: 'Where breath falters, the Himveers stand firm', textEn: 'Salute to all Himveers on the Raising Day of the Indo-Tibetan Border Police...',
    bodyEn: 'On the Raising Day of the Indo-Tibetan Border Police (ITBP), a salute to all Himveers. The courage of the jawans who guard our borders on icy peaks and in the harshest conditions inspires us all.' },
  { date: '2026-10-24', img: 'images/vichar/polio-diwas.jpg',
    title: 'दो बूँद ज़िंदगी की, हर बच्चे को, हर बार', text: 'विश्व पोलियो दिवस पर हर बच्चे को पोलियो की दो बूँद पिलाने का संकल्प...',
    body: 'विश्व पोलियो दिवस पर आइए संकल्प लें कि 5 वर्ष तक के हर बच्चे को पोलियो की दो बूँद ज़रूर पिलाएँगे — हर बच्चे को, हर बार। स्वस्थ बचपन ही स्वस्थ भारत की नींव है।',
    titleEn: 'Two drops of life, for every child, every time', textEn: 'On World Polio Day, a pledge to give every child the two polio drops...',
    bodyEn: 'On World Polio Day, let us pledge that every child up to 5 years of age gets the two polio drops — every child, every time. A healthy childhood is the foundation of a healthy India.' },
  { date: '2026-10-22', img: 'images/vichar/ashfaqulla-khan.jpg',
    title: 'मज़हब अलग, सपना एक, आज़ाद हिंदुस्तान', text: 'काकोरी के वीर शहीद अशफ़ाक़उल्ला ख़ाँ जी की जयंती पर शत शत नमन...',
    body: 'काकोरी के वीर शहीद अशफ़ाक़उल्ला ख़ाँ जी की जयंती पर शत शत नमन। मज़हब अलग थे, पर सपना एक था — आज़ाद हिंदुस्तान। उनका बलिदान देश की एकता का अमर संदेश है।',
    titleEn: 'Different faiths, one dream — a free India', textEn: 'Tributes to Kakori hero Shaheed Ashfaqulla Khan on his birth anniversary...',
    bodyEn: 'Heartfelt tributes to Kakori hero Shaheed Ashfaqulla Khan on his birth anniversary. Different faiths, one dream — a free India. His sacrifice is an undying message of national unity.' },
  { date: '2026-10-22', img: 'images/vichar/amit-shah-janmdin.jpg',
    title: 'देश के सजग प्रहरी को जन्मदिन की बधाई', text: 'माननीय गृह मंत्री श्री अमित शाह जी, आप स्वस्थ रहें, दीर्घायु हों...',
    body: 'देश के सजग प्रहरी, माननीय गृह मंत्री श्री अमित शाह जी को जन्मदिन की हार्दिक बधाई एवं शुभकामनाएँ। आप स्वस्थ रहें, दीर्घायु हों।',
    titleEn: 'Birthday wishes to the nation\'s vigilant guardian', textEn: 'Hon\'ble Home Minister Shri Amit Shah ji, wishing you good health and a long life...',
    bodyEn: 'Warm birthday greetings to the nation\'s vigilant guardian, Hon\'ble Home Minister Shri Amit Shah ji. Wishing you good health and a long life.' },
  { date: '2026-10-21', img: 'images/vichar/jansangh-sthapna.jpg',
    title: '1951 में जो दीया जला, आज करोड़ों घरों में रोशन है', text: 'जनसंघ के 75 वर्ष, डॉ. श्यामा प्रसाद मुखर्जी को नमन...',
    body: 'जनसंघ के 75 वर्ष — डॉ. श्यामा प्रसाद मुखर्जी को नमन। 1951 में जो दीया जला, वह आज करोड़ों घरों में रोशन है।',
    titleEn: 'The lamp lit in 1951 now shines in crores of homes', textEn: '75 years of the Jan Sangh — tributes to Dr. Syama Prasad Mookerjee...',
    bodyEn: '75 years of the Jan Sangh — tributes to Dr. Syama Prasad Mookerjee. The lamp lit in 1951 now shines in crores of homes.' },
  { date: '2026-10-21', img: 'images/vichar/police-smriti-diwas.jpg',
    title: 'हमारी हर चैन की नींद, उनकी जागती रातों से है', text: 'कर्तव्य पथ पर शहीद हुए पुलिस जवानों को नमन...',
    body: 'पुलिस स्मृति दिवस पर कर्तव्य पथ पर शहीद हुए सभी पुलिस जवानों को नमन। हमारी हर चैन की नींद, उनकी जागती रातों से है।',
    titleEn: 'Our peaceful sleep comes from their sleepless nights', textEn: 'Salute to the police personnel martyred in the line of duty...',
    bodyEn: 'On Police Commemoration Day, a salute to all police personnel martyred in the line of duty. Our every peaceful sleep comes from their sleepless nights.' },
  { date: '2026-10-21', img: 'images/vichar/azad-hind-sarkar.jpg',
    title: 'आज़ादी से पहले ही नेताजी ने आज़ाद हिंद सरकार बना दी', text: 'नेताजी सुभाष चंद्र बोस को शत शत नमन...',
    body: '21 अक्टूबर 1943 — आज़ादी से पहले ही नेताजी सुभाष चंद्र बोस ने आज़ाद हिंद सरकार की स्थापना कर दी थी। आज़ाद हिंद सरकार के स्थापना दिवस पर नेताजी को शत शत नमन।',
    titleEn: 'Even before independence, Netaji formed the Azad Hind Government', textEn: 'Heartfelt tributes to Netaji Subhas Chandra Bose...',
    bodyEn: '21 October 1943 — even before independence, Netaji Subhas Chandra Bose established the Azad Hind Government. On its foundation day, heartfelt tributes to Netaji.' },
  { img: 'images/vichar/bharat-milap.jpg',
    title: 'जहाँ भाई गले मिलें, वहीं राम राज्य है', text: 'भरत मिलाप की आप सभी को हार्दिक शुभकामनाएँ...',
    body: 'जहाँ भाई गले मिलें, वहीं राम राज्य है। भरत मिलाप की आप सभी को हार्दिक शुभकामनाएँ।',
    titleEn: 'Where brothers embrace, there is Ram Rajya', textEn: 'Warm wishes to everyone on Bharat Milap...',
    bodyEn: 'Where brothers embrace, there is Ram Rajya. Warm wishes to everyone on Bharat Milap.' },
];

// Development work posters (from instagram.com/sanjaysharmaaofficial, #DevelopmentForAnupshahr)
const vikasKarya = [
  { date: '2026-12-13', img: 'images/vikas/vikas-01.jpg',
    title: 'विकास की ओर बढ़ते कदम', text: 'नगर पंचायत औरंगाबाद, वार्ड 03, मोहल्ला अजीजाबाद — निर्माण लागत: ₹6.52 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 03, मोहल्ला अजीजाबाद: लखमी के मकान से सुरेन्द्र के मकान तक इंटरलॉकिंग सड़क एवं नाली निर्माण कार्य।\n\nनिर्माण लागत: ₹6.52 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: 'Steps Towards Development', textEn: 'Nagar Panchayat Aurangabad, Ward 03, Mohalla Ajijabad — Construction cost: ₹6.52 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 03, Mohalla Ajijabad: Interlocking road and drain from Lakhmi\'s house to Surendra\'s house.\n\nConstruction cost: ₹6.52 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
  { date: '2026-12-12', img: 'images/vikas/vikas-02.jpg',
    title: 'इंटरलॉकिंग सड़क एवं नाली निर्माण', text: 'नगर पंचायत औरंगाबाद, वार्ड 14, मोहल्ला जंगली पीर — निर्माण लागत: ₹6.52 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 14, मोहल्ला जंगली पीर: हरि के मकान से राजकुमार के मकान तक इंटरलॉकिंग सड़क एवं नाली निर्माण।\n\nनिर्माण लागत: ₹6.52 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: 'Interlocking Road and Drain Construction', textEn: 'Nagar Panchayat Aurangabad, Ward 14, Mohalla Jangli Peer — Construction cost: ₹6.52 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 14, Mohalla Jangli Peer: Interlocking road and drain from Hari\'s house to Rajkumar\'s house.\n\nConstruction cost: ₹6.52 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
  { date: '2026-12-11', img: 'images/vikas/vikas-03.jpg',
    title: 'सुगम आवागमन, बेहतर जल निकासी', text: 'नगर पंचायत औरंगाबाद, वार्ड 03, मोहल्ला अजीजाबाद — अनुमानित निर्माण लागत: ₹9.76 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 03, मोहल्ला अजीजाबाद: देवपाल के मकान से गपूली के मकान तक इंटरलॉकिंग सड़क एवं नाली का निर्माण।\n\nअनुमानित निर्माण लागत: ₹9.76 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: 'Easier Travel, Better Drainage', textEn: 'Nagar Panchayat Aurangabad, Ward 03, Mohalla Ajijabad — Estimated construction cost: ₹9.76 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 03, Mohalla Ajijabad: Interlocking road and drain from Devpal\'s house to Gapuli\'s house.\n\nEstimated construction cost: ₹9.76 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
  { date: '2026-12-11', img: 'images/vikas/vikas-04.jpg',
    title: 'सी.सी. सड़क एवं नाली निर्माण', text: 'नगर पंचायत औरंगाबाद, वार्ड 07, मोहल्ला अजीजाबाद (दादा साहेब की मड़ैया) — निर्माण लागत: ₹7.65 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 07, मोहल्ला अजीजाबाद (दादा साहेब की मड़ैया): गुरु दयाल के मकान से हुकम सिंह के मकान तक सी.सी. सड़क एवं नाली का निर्माण।\n\nनिर्माण लागत: ₹7.65 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: 'C.C. Road and Drain Construction', textEn: 'Nagar Panchayat Aurangabad, Ward 07, Mohalla Ajijabad (Dada Saheb ki Madaiya) — Construction cost: ₹7.65 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 07, Mohalla Ajijabad (Dada Saheb ki Madaiya): C.C. road and drain from Guru Dayal\'s house to Hukam Singh\'s house.\n\nConstruction cost: ₹7.65 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
  { date: '2026-12-10', img: 'images/vikas/vikas-05.jpg',
    title: 'बेहतर सड़कें, बेहतर सुविधाएँ', text: 'नगर पंचायत औरंगाबाद, वार्ड 07, मोहल्ला अजीजाबाद (दादा साहेब की मड़ैया) — निर्माण लागत: ₹9.23 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 07, मोहल्ला अजीजाबाद (दादा साहेब की मड़ैया): कांछिद के मकान से शिवकुमार के मकान तक सी.सी. सड़क एवं नाली का निर्माण।\n\nनिर्माण लागत: ₹9.23 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: 'Better Roads, Better Facilities', textEn: 'Nagar Panchayat Aurangabad, Ward 07, Mohalla Ajijabad (Dada Saheb ki Madaiya) — Construction cost: ₹9.23 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 07, Mohalla Ajijabad (Dada Saheb ki Madaiya): C.C. road and drain from Kanchhid\'s house to Shivkumar\'s house.\n\nConstruction cost: ₹9.23 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
  { date: '2026-12-08', img: 'images/vikas/vikas-06.jpg',
    title: 'मेरे प्रस्ताव पर ₹20.10 लाख स्वीकृत', text: 'नगर पंचायत औरंगाबाद, वार्ड 13, मोहल्ला सिप्टेनगढ़ी — स्वीकृत धनराशि: ₹20.10 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 13, मोहल्ला सिप्टेनगढ़ी: गुड्डू की दुकान से रविन्द्र कुमार के मकान तक सी.सी. सड़क एवं नाली निर्माण कार्य हेतु धनराशि स्वीकृत।\n\nस्वीकृत धनराशि: ₹20.10 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: '₹20.10 Lakh Sanctioned on My Proposal', textEn: 'Nagar Panchayat Aurangabad, Ward 13, Mohalla Siptengarhi — Sanctioned: ₹20.10 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 13, Mohalla Siptengarhi: Funds sanctioned for a C.C. road and drain from Guddu\'s shop to Ravindra Kumar\'s house.\n\nSanctioned: ₹20.10 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
  { date: '2026-12-07', img: 'images/vikas/vikas-07.jpg',
    title: 'मेरे प्रस्ताव पर ₹7.70 लाख स्वीकृत', text: 'नगर पंचायत औरंगाबाद, वार्ड 06, मोहल्ला अंधेरी बाग — स्वीकृत धनराशि: ₹7.70 लाख',
    body: 'नगर पंचायत औरंगाबाद, वार्ड 06, मोहल्ला अंधेरी बाग: दयानन्द के मकान से रूप किशोर के मकान तक सी.सी. सड़क एवं नाली निर्माण कार्य हेतु धनराशि स्वीकृत।\n\nस्वीकृत धनराशि: ₹7.70 लाख\n\nमाननीय नगर विकास मंत्री श्री अरविंद कुमार शर्मा जी का कोटि-कोटि आभार।',
    titleEn: '₹7.70 Lakh Sanctioned on My Proposal', textEn: 'Nagar Panchayat Aurangabad, Ward 06, Mohalla Andheri Bagh — Sanctioned: ₹7.70 lakh',
    bodyEn: 'Nagar Panchayat Aurangabad, Ward 06, Mohalla Andheri Bagh: Funds sanctioned for a C.C. road and drain from Dayanand\'s house to Roop Kishore\'s house.\n\nSanctioned: ₹7.70 lakh\n\nHeartfelt thanks to Hon\'ble Urban Development Minister Shri Arvind Kumar Sharma ji.' },
];

// Extended biography for the "Read More" popup (from facebook.com/sanjaysharmaaofficial/about)
const bioMore = {
  title: 'संजय शर्मा', titleEn: 'Sanjay Sharma',
  img: 'images/sanjay-sharma.jpg',
  body: 'संजय शर्मा उत्तर प्रदेश के बुलंदशहर जिले की अनूपशहर विधानसभा सीट से भारतीय जनता पार्टी (BJP) के विधायक (MLA) हैं और उत्तर प्रदेश विधानसभा, लखनऊ में क्षेत्र का प्रतिनिधित्व करते हैं।\n\n"सबका साथ, सबका विकास, सबका प्रयास" के मंत्र के साथ वे सड़क, शिक्षा, स्वास्थ्य, किसान कल्याण और युवाओं के अवसरों पर विशेष ध्यान देते हुए अनूपशहर के हर गाँव तक विकास पहुँचाने के लिए कार्यरत हैं।',
  bodyEn: 'Sanjay Sharma is the Bharatiya Janata Party (BJP) MLA from the Anupshahr constituency in Bulandshahr district, Uttar Pradesh, and represents the area in the U.P. Legislative Assembly, Lucknow.\n\nGuided by "Sabka Saath, Sabka Vikas, Sabka Prayas", he works to take development to every village of Anupshahr, with special focus on roads, education, healthcare, farmers\' welfare and opportunities for the youth.',
  facts: [
    ['fa-landmark', 'विधायक, उत्तर प्रदेश विधानसभा, लखनऊ', 'M.L.A., U.P. Legislative Assembly, Lucknow'],
    ['fa-briefcase', 'पूर्व में: जल शक्ति मंत्रालय (जल संसाधन, नदी विकास एवं गंगा संरक्षण विभाग) तथा कृषि एवं ग्रामीण उद्योग मंत्रालय', 'Past: Ministry of Jal Shakti (Dept. of Water Resources, RD & GR) and Ministry of Agro and Rural Industries'],
    ['fa-graduation-cap', 'एलएलबी (LLB), दिल्ली विश्वविद्यालय (2010–2014)', 'Bachelor of Laws (LLB), University of Delhi (2010–2014)'],
    ['fa-house', 'निवास: अनूपशहर · मूल निवासी: बुलंदशहर', 'Lives in Anupshahr · From Bulandshahr'],
    ['fa-cake-candles', 'जन्मदिन: 19 अक्टूबर', 'Birthday: 19 October'],
  ],
};

let lang = 'hi';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtDate = s => { const d = new Date(s); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
const t = (p, key) => (lang === 'en' ? p[key + 'En'] : p[key]);
const CARD_TAGS = { 'vikas-cards': ['कार्यक्रम', 'Event'], 'vikas-karya-cards': ['विकास कार्य', 'Development'], 'vichar-cards': ['विचार', 'Thought'] };
const cardData = { 'vikas-cards': events, 'vikas-karya-cards': vikasKarya, 'vichar-cards': mereVichar };

function renderCards(containerId, posts) {
  const el = document.getElementById(containerId);
  const tag = CARD_TAGS[containerId][lang === 'en' ? 1 : 0];
  el.innerHTML = posts.map((p, i) => {
    const title = t(p, 'title');
    const count = 1 + (p.photos ? p.photos.length : 0);
    return `
      <article class="card" data-index="${i}" tabindex="0">
        <div class="card-img">
          <img src="${p.img}" alt="${title}" loading="lazy">
          <span class="card-tag">${tag}</span>
          ${p.date ? `<span class="card-date"><i class="fa-regular fa-calendar"></i> ${fmtDate(p.date)}</span>` : ''}
          ${count > 1 ? `<span class="card-count"><i class="fa-regular fa-images"></i> ${count}</span>` : ''}
        </div>
        <div class="card-body">
          <h3>${title}</h3>
          <p>${t(p, 'text')}</p>
          <button type="button" class="more">Read more <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </article>`;
  }).join('');
}

// open the popup for a card (whole card is clickable, plus keyboard Enter)
Object.keys(cardData).forEach(id => {
  const el = document.getElementById(id);
  const open = e => {
    const card = e.target.closest('.card');
    if (!card) return;
    const p = cardData[id][card.dataset.index];
    openModal({
      tag: CARD_TAGS[id][lang === 'en' ? 1 : 0],
      title: t(p, 'title'), date: p.date, body: t(p, 'body'),
      photos: [p.img, ...(p.photos || [])], poster: id !== 'vikas-cards',
    });
  };
  el.addEventListener('click', open);
  el.addEventListener('keydown', e => { if (e.key === 'Enter') open(e); });
});

// ---- Popup (Read more + gallery lightbox) ----
const modal = document.getElementById('modal');
const modalImg = modal.querySelector('.modal-img');
const modalThumbs = modal.querySelector('.modal-thumbs');
const modalBody = modal.querySelector('.modal-content');
let modalPhotos = [];
let modalIndex = 0;

function showPhoto(i) {
  modalIndex = (i + modalPhotos.length) % modalPhotos.length;
  modalImg.src = modalPhotos[modalIndex];
  modalThumbs.querySelectorAll('img').forEach((im, k) => im.classList.toggle('active', k === modalIndex));
  modal.querySelector('.modal-counter').textContent = modalPhotos.length > 1 ? `${modalIndex + 1} / ${modalPhotos.length}` : '';
}

function openModal({ tag, title, date, body, photos, poster, facts, lightbox }) {
  modalPhotos = photos;
  modal.classList.toggle('poster', !!poster);
  modal.classList.toggle('lightbox', !!lightbox);
  modal.classList.toggle('multi', photos.length > 1);
  modalThumbs.innerHTML = photos.length > 1 ? photos.map(src => `<img src="${src}" alt="">`).join('') : '';
  modalBody.innerHTML = lightbox ? '' : `
    ${tag ? `<span class="modal-tag">${tag}</span>` : ''}
    <h2>${title}</h2>
    ${date ? `<p class="modal-date"><i class="fa-regular fa-calendar"></i> ${fmtDate(date)}</p>` : ''}
    ${body.split('\n\n').map(para => `<p>${para}</p>`).join('')}
    ${facts ? `<ul class="modal-facts">${facts.map(f => `<li><i class="fa-solid ${f[0]}"></i><span>${lang === 'en' ? f[2] : f[1]}</span></li>`).join('')}</ul>` : ''}
    <a class="btn btn-solid" href="https://www.facebook.com/sanjaysharmaaofficial/" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-f"></i> ${lang === 'en' ? 'More on Facebook' : 'फ़ेसबुक पर और देखें'}</a>`;
  showPhoto(0);
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
}

modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
modal.querySelector('.modal-prev').addEventListener('click', () => showPhoto(modalIndex - 1));
modal.querySelector('.modal-next').addEventListener('click', () => showPhoto(modalIndex + 1));
modalThumbs.addEventListener('click', e => {
  const k = [...modalThumbs.children].indexOf(e.target);
  if (k >= 0) showPhoto(k);
});
document.addEventListener('keydown', e => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') showPhoto(modalIndex - 1);
  if (e.key === 'ArrowRight') showPhoto(modalIndex + 1);
});

// biography "Read More"
document.getElementById('bio-more').addEventListener('click', () => {
  openModal({ title: t(bioMore, 'title'), body: t(bioMore, 'body'), photos: [bioMore.img], facts: bioMore.facts, poster: true });
});

// gallery tiles open in the lightbox (delegated, so tiles added by the social sync work too)
const gallery = document.getElementById('gallery');
gallery.addEventListener('click', e => {
  const a = e.target.closest('figure > a:first-child');
  if (!a) return; // e.g. the "view original post" badge
  e.preventDefault();
  const galleryLinks = [...gallery.querySelectorAll('figure > a:first-child')];
  openModal({ photos: galleryLinks.map(l => l.getAttribute('href')), lightbox: true });
  showPhoto(galleryLinks.indexOf(a));
});

// newspaper cuttings open in the lightbox too
const newsGrid = document.getElementById('news-grid');
newsGrid.addEventListener('click', e => {
  const a = e.target.closest('figure > a');
  if (!a) return;
  e.preventDefault();
  const newsLinks = [...newsGrid.querySelectorAll('figure > a')];
  openModal({ photos: newsLinks.map(l => l.getAttribute('href')), lightbox: true });
  showPhoto(newsLinks.indexOf(a));
});

// ---- Media coverage: load Instagram's embed script only when the section comes near the screen ----
const coverage = document.getElementById('media-coverage');
new IntersectionObserver((entries, obs) => {
  if (!entries.some(e => e.isIntersecting)) return;
  obs.disconnect();
  const s = document.createElement('script');
  s.src = 'https://www.instagram.com/embed.js';
  s.async = true;
  document.body.appendChild(s);
}, { rootMargin: '400px 0px' }).observe(coverage);

// ---- Social photo sync: newest Instagram/Facebook photos (from the backend) go first ----
// If the API is unavailable the manual gallery above is shown exactly as before.
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => (typeof u === 'string' && /^(https:\/\/|\/(?!\/))/.test(u) ? u : '');
const SOCIAL = { instagram: ['fa-instagram', 'Instagram'], facebook: ['fa-facebook-f', 'Facebook'] };
function shortCaption(text) {
  const first = [...String(text || '').split('\n')[0].trim()]; // spread keeps emoji intact
  return first.length > 60 ? first.slice(0, 57).join('') + '…' : first.join('');
}
fetch(gallery.dataset.api || '/api/gallery')
  .then(r => (r.ok ? r.json() : null))
  .then(data => {
    const posts = (data && Array.isArray(data.posts) ? data.posts : []).filter(p => safeUrl(p.image) && SOCIAL[p.platform]);
    if (!posts.length) return;
    gallery.insertAdjacentHTML('afterbegin', posts.map(p => {
      const [icon, name] = SOCIAL[p.platform];
      const caption = escapeHtml(shortCaption(p.caption) || name);
      const link = safeUrl(p.permalink);
      return `<figure class="social">
        <a href="${escapeHtml(p.image)}"><img src="${escapeHtml(p.image)}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></a>
        ${link ? `<a class="gallery-source" href="${escapeHtml(link)}" target="_blank" rel="noopener" aria-label="View on ${name}"><i class="fa-brands ${icon}"></i></a>` : ''}
      </figure>`;
    }).join(''));
    observeReveal(gallery);
  })
  .catch(() => {});

// ---- Videos (reels from instagram.com/sanjaysharmaaofficial) ----
const videos = [
  { src: 'videos/four-lane-sadak', code: 'De1DCYSM3Ke', date: '2026-10-23',
    title: 'गड्ढों वाली सड़क से फोर-लेन तक', titleEn: 'From Pothole Roads to a Four-Lane Highway' },
  { src: 'videos/marg-chaudikaran', code: 'DeI27F3MB-t', date: '2026-10-06',
    title: 'औरंगाबाद-पवसरा बागवाला मार्ग का चौड़ीकरण', titleEn: 'Widening of the Aurangabad–Pavsara Bagwala Road' },
  { src: 'videos/bhagwat-aarti', code: 'DeyhVTfMavP', date: '2026-10-22',
    title: 'आरती में मिला प्रभु का आशीर्वाद', titleEn: 'Blessings at the Bhagwat Katha Aarti' },
  { src: 'videos/ration-vitran', code: 'DetZPKpDv9a', date: '2026-10-20',
    title: 'राशन वितरण व्यवस्था में हुआ सुधार', titleEn: 'A Better Ration Distribution System' },
  { src: 'videos/sachchai-atmabal', code: 'DeW7lVdB4o1', date: '2026-10-11',
    title: 'सच्चाई, आत्मबल, विश्वास', titleEn: 'Truth, Inner Strength, Faith' },
  { src: 'videos/samvidhan', code: 'DeZgZ1pBV9e', date: '2026-10-12',
    title: 'सरकार का एक ही धर्मग्रंथ, भारत का संविधान', titleEn: 'The Government\'s One Holy Book: the Constitution' },
];

const videoGrid = document.getElementById('video-grid');
videoGrid.innerHTML = videos.map(v => {
  const d = new Date(v.date);
  return `
    <article class="reel">
      <div class="reel-media">
        <video src="${v.src}.mp4" poster="${v.src}.jpg" muted loop playsinline preload="none"></video>
        <button class="reel-play" aria-label="Play"><i class="fa-solid fa-play"></i></button>
        <button class="reel-sound" aria-label="Unmute"><i class="fa-solid fa-volume-xmark"></i></button>
        <span class="reel-date">${fmtDate(v.date)}</span>
      </div>
      <div class="reel-body">
        <h3 data-en="${v.titleEn}">${v.title}</h3>
        <a href="https://www.instagram.com/reel/${v.code}/" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i> View on Instagram</a>
      </div>
    </article>`;
}).join('');

const reels = [...videoGrid.querySelectorAll('.reel')];
function setSound(reel, on) {
  const video = reel.querySelector('video');
  const btn = reel.querySelector('.reel-sound');
  video.muted = !on;
  btn.innerHTML = `<i class="fa-solid ${on ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`;
  btn.setAttribute('aria-label', on ? 'Mute' : 'Unmute');
}
reels.forEach(reel => {
  const video = reel.querySelector('video');
  const sync = () => reel.classList.toggle('paused', video.paused);
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  sync();
  const toggle = () => (video.paused ? video.play() : video.pause());
  video.addEventListener('click', toggle);
  reel.querySelector('.reel-play').addEventListener('click', toggle);
  reel.querySelector('.reel-sound').addEventListener('click', () => {
    const on = video.muted;
    if (on) reels.forEach(r => r !== reel && setSound(r, false)); // only one reel plays sound
    setSound(reel, on);
    if (on && video.paused) video.play();
  });
});
// autoplay (muted) while on screen, pause when scrolled away
const reelObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const video = e.target.querySelector('video');
    if (e.isIntersecting) video.play().catch(() => {});
    else { video.pause(); setSound(e.target, false); }
  });
}, { threshold: 0.6 });
reels.forEach(r => reelObserver.observe(r));

// reels carousel arrows: scroll by one "page" of cards
document.querySelector('.reels-prev').addEventListener('click', () => videoGrid.scrollBy({ left: -videoGrid.clientWidth, behavior: 'smooth' }));
document.querySelector('.reels-next').addEventListener('click', () => videoGrid.scrollBy({ left: videoGrid.clientWidth, behavior: 'smooth' }));

// ---- Podcast: swap the thumbnail for the YouTube player on click ----
const podcast = document.getElementById('podcast-player');
function playPodcast() {
  if (podcast.querySelector('iframe')) return;
  reels.forEach(r => { r.querySelector('video').pause(); setSound(r, false); });
  podcast.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${podcast.dataset.yt}?autoplay=1&rel=0"
    title="Sanjay Sharma podcast" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
}
podcast.addEventListener('click', playPodcast);
podcast.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playPodcast(); } });

// ---- Scroll reveal animations ----
const revealTargets = '.heading, .bio-photo, .bio-text, .card, .gallery figure, .news-grid figure, .coverage-item, .podcast, .reel, .feed-box, .contact-grid > *, .footer-grid > div';
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    revealObserver.unobserve(el);
    // drop the reveal classes afterwards so hover transitions stay snappy
    setTimeout(() => el.classList.remove('reveal', 'in'), 800 + parseInt(el.style.getPropertyValue('--d') || 0, 10));
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
function observeReveal(root = document) {
  root.querySelectorAll(revealTargets).forEach(el => {
    if (el.classList.contains('reveal')) return;
    // stagger siblings in the same grid a little
    const i = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`);
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}
observeReveal();

// ---- X feed: the timeline embed is blank for logged-out visitors, so fall back to an embedded post ----
setTimeout(() => {
  const box = document.querySelector('.x-feed');
  const frame = box.querySelector('iframe');
  if (frame && frame.offsetHeight > 50) return;
  box.innerHTML = `
    <blockquote class="twitter-tweet" data-dnt="true">
      <a href="https://twitter.com/sanjayshrmabjp/status/1945498393419346044">Post by @sanjayshrmabjp</a>
    </blockquote>`;
  if (window.twttr && twttr.widgets) twttr.widgets.load(box);
}, 6000);

// ---- Volunteer / complaint form: send the details to the office WhatsApp number ----
const OFFICE_WHATSAPP = '918383842305';
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(contactForm);
  const text = [
    '*वेबसाइट से नया पंजीकरण / New website registration*',
    `नाम / Name: ${f.get('name')}`,
    `मोबाइल / Mobile: ${f.get('mobile')}`,
    `गाँव / क्षेत्र: ${f.get('area') || '-'}`,
    `संदेश / Message: ${f.get('message') || '-'}`,
  ].join('\n');
  window.open(`https://wa.me/${OFFICE_WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  contactForm.querySelector('.form-msg').hidden = false;
  contactForm.reset();
});

// ---- Language switch (Hindi default; nav/headings stay English in both) ----
const i18nEls = document.querySelectorAll('[data-en]');
const i18nInputs = document.querySelectorAll('[data-en-placeholder]');
i18nEls.forEach(el => { el.dataset.hi = el.innerHTML; });
i18nInputs.forEach(el => { el.dataset.hiPlaceholder = el.placeholder; });
const langBtns = document.querySelectorAll('.lang-switch button');

function setLang(next) {
  lang = next === 'en' ? 'en' : 'hi';
  document.documentElement.lang = lang;
  i18nEls.forEach(el => { el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.hi; });
  i18nInputs.forEach(el => { el.placeholder = lang === 'en' ? el.dataset.enPlaceholder : el.dataset.hiPlaceholder; });
  langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  renderCards('vikas-cards', events);
  renderCards('vikas-karya-cards', vikasKarya);
  renderCards('vichar-cards', mereVichar);
  // first render animates in on scroll; later re-renders (language switch) show at once
  document.querySelectorAll('#vikas-cards .card, #vikas-karya-cards .card, #vichar-cards .card').forEach(c => cardsRendered && c.classList.add('in'));
  ['vikas', 'vikas-karya', 'vichar'].forEach(id => observeReveal(document.getElementById(id)));
  cardsRendered = true;
  try { localStorage.setItem('lang', lang); } catch (e) {}
}
let cardsRendered = false;

langBtns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
let savedLang = 'hi';
try { savedLang = localStorage.getItem('lang') || 'hi'; } catch (e) {}
setLang(savedLang);

// ---- Hero slider ----
const slides = document.querySelectorAll('.slide');
const dotsWrap = document.querySelector('.dots');
let current = 0;
let timer;

slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Slide ${i + 1}`);
  b.addEventListener('click', () => { go(i); restart(); });
  dotsWrap.appendChild(b);
});
const dots = dotsWrap.querySelectorAll('button');

function go(i) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (i + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}
function restart() {
  clearInterval(timer);
  timer = setInterval(() => go(current + 1), 5000);
}
document.querySelector('.slide-nav.prev').addEventListener('click', () => { go(current - 1); restart(); });
document.querySelector('.slide-nav.next').addEventListener('click', () => { go(current + 1); restart(); });
dots[0].classList.add('active');
restart();

// ---- Mobile menu ----
const nav = document.querySelector('.main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const siteHeader = document.querySelector('.site-header');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuToggle.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
// the drop-down menu sits right under the (sticky) header on tablets/phones
const setHeaderHeight = () => document.documentElement.style.setProperty('--hdr', `${siteHeader.offsetHeight}px`);
setHeaderHeight();
window.addEventListener('resize', setHeaderHeight);
menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
});

// ---- Active nav link on scroll + back-to-top ----
const links = [...nav.querySelectorAll('a')];
const toTop = document.querySelector('.to-top');
const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  toTop.classList.toggle('show', window.scrollY > 500);
  let id = 'home';
  document.querySelectorAll('section[id]').forEach(s => {
    if (s.getBoundingClientRect().top < 120) id = s.id;
  });
  const match = links.find(a => a.getAttribute('href') === '#' + id);
  links.forEach(a => a.classList.toggle('active', a === match));
}, { passive: true });

document.getElementById('year').textContent = new Date().getFullYear();

// ---- Cards tilt slightly towards the mouse (desktop only, skipped for reduced motion) ----
if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  ['vikas-cards', 'vikas-karya-cards', 'vichar-cards'].forEach(id => {
    const grid = document.getElementById(id);
    grid.addEventListener('mousemove', e => {
      const card = e.target.closest('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilt');
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-5px)`;
    });
    grid.addEventListener('mouseout', e => {
      const card = e.target.closest('.card');
      if (card && !card.contains(e.relatedTarget)) { card.classList.remove('tilt'); card.style.transform = ''; }
    });
  });
}
