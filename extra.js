// More day-to-day topics. Each word comes with an example sentence.
// Row: [Telugu script (voice only), Telugu in English letters, English,
//       Hindi, Hindi in English letters, sounds-alike flag (1/0),
//       example: Telugu script, Telugu English letters, Hindi, Hindi English letters, English]
const EXAMPLES = {};

function addUnit(id, icon, title, rows) {
  UNITS.push({ id, icon, title, ta: '', words: rows.map((r) => [r[0], r[1], r[2]]) });
  rows.forEach((r) => {
    HINDI[r[1]] = [r[3], r[5], r[4]];
    EXAMPLES[r[1]] = { te: r[6], tr: r[7], hd: r[8], hr: r[9], en: r[10] };
  });
}

addUnit('everyday', '💬', 'Everyday Verbs', [
  ['కావాలి', 'kaavaali', 'want, need', 'चाहिए', 'chaahiye', 0, 'నాకు నీళ్ళు కావాలి', 'naaku neellu kaavaali', 'मुझे पानी चाहिए', 'mujhe paani chaahiye', 'I need water.'],
  ['తెలుసు', 'telusu', 'know', 'पता है', 'pata hai', 0, 'నాకు తెలుసు', 'naaku telusu', 'मुझे पता है', 'mujhe pata hai', 'I know.'],
  ['ఇవ్వు', 'ivvu', 'give', 'देना', 'denaa', 0, 'నాకు నీళ్ళు ఇవ్వండి', 'naaku neellu ivvandi', 'मुझे पानी दीजिए', 'mujhe paani deejiye', 'Please give me water.'],
  ['తీసుకో', 'teesuko', 'take', 'लेना', 'lenaa', 0, 'ఇది తీసుకో', 'idi teesuko', 'यह ले लो', 'yeh le lo', 'Take this.'],
  ['కొను', 'konu', 'buy', 'खरीदना', 'khareednaa', 0, 'నేను పండ్లు కొంటాను', 'nenu pandlu kontaanu', 'मैं फल खरीदूँगा', 'main phal khareedoonga', 'I will buy fruit.'],
  ['అడుగు', 'adugu', 'ask', 'पूछना', 'poochhnaa', 0, 'నేను ఒక ప్రశ్న అడుగుతాను', 'nenu oka prashna adugutaanu', 'मैं एक सवाल पूछूँगा', 'main ek savaal poochhoonga', 'I will ask a question.'],
  ['చెప్పు', 'cheppu', 'tell, say', 'बताना', 'bataanaa', 0, 'నాకు చెప్పండి', 'naaku cheppandi', 'मुझे बताइए', 'mujhe bataiye', 'Please tell me.'],
  ['విను', 'vinu', 'listen', 'सुनना', 'sunnaa', 0, 'ఇది విను', 'idi vinu', 'यह सुनो', 'yeh suno', 'Listen to this.'],
  ['కూర్చో', 'koorcho', 'sit', 'बैठना', 'baithnaa', 0, 'ఇక్కడ కూర్చోండి', 'ikkada koorchondi', 'यहाँ बैठिए', 'yahaan baithiye', 'Please sit here.'],
  ['నిలబడు', 'nilabadu', 'stand', 'खड़े होना', 'khade honaa', 0, 'ఇక్కడ నిలబడండి', 'ikkada nilabadandi', 'यहाँ खड़े हो जाइए', 'yahaan khade ho jaaiye', 'Please stand here.'],
  ['ఆగు', 'aagu', 'wait, stop', 'रुकना', 'ruknaa', 0, 'కొంచెం ఆగండి', 'konchem aagandi', 'थोड़ा रुकिए', 'thodaa rukiye', 'Please wait a little.'],
  ['నేర్చుకో', 'nerchuko', 'learn', 'सीखना', 'seekhnaa', 0, 'నేను తెలుగు నేర్చుకుంటున్నాను', 'nenu telugu nerchukuntunnaanu', 'मैं तेलुगु सीख रहा हूँ', 'main telugu seekh rahaa hoon', 'I am learning Telugu.'],
  ['నిద్రపో', 'nidrapo', 'sleep', 'सोना', 'sonaa', 0, 'నేను నిద్రపోతున్నాను', 'nenu nidrapotunnaanu', 'मैं सो रहा हूँ', 'main so rahaa hoon', 'I am sleeping.'],
  ['లే', 'le', 'get up', 'उठना', 'uthnaa', 0, 'నేను ఉదయం లేస్తాను', 'nenu udayam lestaanu', 'मैं सुबह उठता हूँ', 'main subah uthtaa hoon', 'I get up in the morning.'],
  ['ఉండు', 'undu', 'be, stay', 'रहना', 'rehnaa', 0, 'నేను ఇక్కడ ఉన్నాను', 'nenu ikkada unnaanu', 'मैं यहाँ हूँ', 'main yahaan hoon', 'I am here.'],
  ['పెట్టు', 'pettu', 'put', 'रखना', 'rakhnaa', 0, 'ఇది బల్ల మీద పెట్టండి', 'idi balla meeda pettandi', 'इसे मेज़ पर रखिए', 'ise mez par rakhiye', 'Please put this on the desk.'],
  ['తెరువు', 'teruvu', 'open', 'खोलना', 'kholnaa', 0, 'తలుపు తెరవండి', 'talupu teravandi', 'दरवाज़ा खोलिए', 'darwaaza kholiye', 'Please open the door.'],
  ['మూయి', 'mooyi', 'close', 'बंद करना', 'band karnaa', 0, 'తలుపు మూయండి', 'talupu mooyandi', 'दरवाज़ा बंद कीजिए', 'darwaaza band keejiye', 'Please close the door.']
]);

addUnit('phrases', '🗣️', 'Useful Phrases', [
  ['దయచేసి', 'dayachesi', 'please', 'कृपया (दया)', 'kripayaa (dayaa)', 1, 'దయచేసి ఒక్క నిమిషం ఆగండి', 'dayachesi okka nimisham aagandi', 'कृपया एक मिनट रुकिए', 'kripayaa ek minat rukiye', 'Please wait one minute.'],
  ['స్వాగతం', 'svaagatam', 'welcome', 'स्वागत', 'swaagat', 1, 'మా ఇంటికి స్వాగతం', 'maa intiki svaagatam', 'हमारे घर में आपका स्वागत है', 'hamaare ghar mein aapkaa swaagat hai', 'Welcome to our home.'],
  ['బాగుంది', 'baagundi', 'it is good', 'अच्छा है', 'achchhaa hai', 0, 'భోజనం బాగుంది', 'bhojanam baagundi', 'खाना अच्छा है', 'khaanaa achchhaa hai', 'The food is good.'],
  ['పర్వాలేదు', 'parvaaledu', 'no problem', 'कोई बात नहीं', 'koi baat nahin', 0, 'క్షమించండి - పర్వాలేదు', 'kshaminchandi - parvaaledu', 'माफ़ कीजिए - कोई बात नहीं', 'maaf keejiye - koi baat nahin', 'Sorry - no problem.'],
  ['అర్థమైంది', 'arthamaindi', 'I understood', 'समझ गया', 'samajh gayaa', 0, 'అర్థమైంది, ధన్యవాదాలు', 'arthamaindi, dhanyavaadaalu', 'समझ गया, धन्यवाद', 'samajh gayaa, dhanyavaad', 'I understood, thank you.'],
  ['అర్థం కాలేదు', 'artham kaaledu', 'I did not understand', 'समझ नहीं आया', 'samajh nahin aayaa', 0, 'నాకు ఇది అర్థం కాలేదు', 'naaku idi artham kaaledu', 'मुझे यह समझ नहीं आया', 'mujhe yeh samajh nahin aayaa', 'I did not understand this.'],
  ['మళ్ళీ చెప్పండి', 'malli cheppandi', 'say it again', 'फिर से बोलिए', 'phir se boliye', 0, 'దయచేసి మళ్ళీ చెప్పండి', 'dayachesi malli cheppandi', 'कृपया फिर से बोलिए', 'kripayaa phir se boliye', 'Please say it again.'],
  ['నెమ్మదిగా మాట్లాడండి', 'nemmadigaa maatlaadandi', 'speak slowly', 'धीरे बोलिए', 'dheere boliye', 0, 'నాకు తెలుగు రాదు, నెమ్మదిగా మాట్లాడండి', 'naaku telugu raadu, nemmadigaa maatlaadandi', 'मुझे तेलुगु नहीं आती, धीरे बोलिए', 'mujhe telugu nahin aatee, dheere boliye', 'I do not know Telugu. Please speak slowly.'],
  ['నాకు తెలుగు రాదు', 'naaku telugu raadu', 'I do not know Telugu', 'मुझे तेलुगु नहीं आती', 'mujhe telugu nahin aatee', 0, 'నాకు కొంచెం తెలుగు వచ్చు', 'naaku konchem telugu vachchu', 'मुझे थोड़ी तेलुगु आती है', 'mujhe thodee telugu aatee hai', 'I know a little Telugu.'],
  ['సహాయం', 'sahaayam', 'help', 'मदद (सहायता)', 'madad (sahaayataa)', 1, 'నాకు సహాయం చేయండి', 'naaku sahaayam cheyandi', 'मेरी मदद कीजिए', 'meri madad keejiye', 'Please help me.'],
  ['వెళ్ళొస్తాను', 'vellostaanu', 'bye (I will go and come)', 'चलता हूँ', 'chaltaa hoon', 0, 'సరే, వెళ్ళొస్తాను', 'sare, vellostaanu', 'ठीक है, चलता हूँ', 'theek hai, chaltaa hoon', 'Okay, I will leave now. Bye.']
]);

addUnit('questions', '❓', 'Questions', [
  ['ఎందుకు?', 'enduku?', 'why?', 'क्यों?', 'kyon?', 0, 'నువ్వు ఎందుకు వెళ్తున్నావు?', 'nuvvu enduku veltunnaavu?', 'तुम क्यों जा रहे हो?', 'tum kyon jaa rahe ho?', 'Why are you going?'],
  ['ఎప్పుడు?', 'eppudu?', 'when?', 'कब?', 'kab?', 0, 'మీరు ఎప్పుడు వస్తారు?', 'meeru eppudu vastaaru?', 'आप कब आएँगे?', 'aap kab aayenge?', 'When will you come?'],
  ['ఎలా?', 'elaa?', 'how?', 'कैसे?', 'kaise?', 0, 'ఇది ఎలా చేయాలి?', 'idi elaa cheyaali?', 'यह कैसे करना है?', 'yeh kaise karnaa hai?', 'How do I do this?'],
  ['ఏది?', 'edi?', 'which?', 'कौन सा?', 'kaun saa?', 0, 'మీ ఇల్లు ఏది?', 'mee illu edi?', 'आपका घर कौन सा है?', 'aapkaa ghar kaun saa hai?', 'Which one is your house?'],
  ['ఎంత?', 'enta?', 'how much?', 'कितना?', 'kitnaa?', 0, 'ఇది ఎంత?', 'idi enta?', 'यह कितने का है?', 'yeh kitne kaa hai?', 'How much is this?'],
  ['ఎన్ని?', 'enni?', 'how many?', 'कितने?', 'kitne?', 0, 'మీకు ఎన్ని పుస్తకాలు ఉన్నాయి?', 'meeku enni pustakaalu unnaayi?', 'आपके पास कितनी किताबें हैं?', 'aapke paas kitni kitaaben hain?', 'How many books do you have?'],
  ['ఏమైంది?', 'emaindi?', 'what happened?', 'क्या हुआ?', 'kya huaa?', 0, 'ఏమైంది? నువ్వు బాగున్నావా?', 'emaindi? nuvvu baagunnaavaa?', 'क्या हुआ? तुम ठीक हो?', 'kya huaa? tum theek ho?', 'What happened? Are you okay?']
]);

addUnit('time', '🕒', 'Time and Days', [
  ['ఈరోజు', 'eeroju', 'today', 'आज', 'aaj', 0, 'ఈరోజు సెలవు', 'eeroju selavu', 'आज छुट्टी है', 'aaj chhutti hai', 'Today is a holiday.'],
  ['రేపు', 'repu', 'tomorrow', 'कल', 'kal', 0, 'రేపు నేను వస్తాను', 'repu nenu vastaanu', 'कल मैं आऊँगा', 'kal main aaoonga', 'I will come tomorrow.'],
  ['నిన్న', 'ninna', 'yesterday', 'कल', 'kal', 0, 'నిన్న నేను ఇంట్లో ఉన్నాను', 'ninna nenu intlo unnaanu', 'कल मैं घर पर था', 'kal main ghar par thaa', 'I was at home yesterday.'],
  ['ఇప్పుడు', 'ippudu', 'now', 'अभी', 'abhi', 0, 'నేను ఇప్పుడు వెళ్తున్నాను', 'nenu ippudu veltunnaanu', 'मैं अभी जा रहा हूँ', 'main abhi jaa rahaa hoon', 'I am going now.'],
  ['ఉదయం', 'udayam', 'morning', 'सुबह', 'subah', 0, 'ఉదయం టీ తాగుతాను', 'udayam tee taagutaanu', 'मैं सुबह चाय पीता हूँ', 'main subah chaay peetaa hoon', 'I drink tea in the morning.'],
  ['సాయంత్రం', 'saayantram', 'evening', 'शाम', 'shaam', 0, 'సాయంత్రం ఇంటికి వస్తాను', 'saayantram intiki vastaanu', 'मैं शाम को घर आऊँगा', 'main shaam ko ghar aaoonga', 'I will come home in the evening.'],
  ['రాత్రి', 'raatri', 'night', 'रात (रात्रि)', 'raat (raatri)', 1, 'రాత్రి నిద్రపోతాను', 'raatri nidrapotaanu', 'मैं रात को सोता हूँ', 'main raat ko sotaa hoon', 'I sleep at night.'],
  ['సోమవారం', 'somavaaram', 'Monday', 'सोमवार', 'somvaar', 1, 'సోమవారం పని ఉంది', 'somavaaram pani undi', 'सोमवार को काम है', 'somvaar ko kaam hai', 'There is work on Monday.'],
  ['మంగళవారం', 'mangalavaaram', 'Tuesday', 'मंगलवार', 'mangalvaar', 1, 'మంగళవారం బడి ఉంది', 'mangalavaaram badi undi', 'मंगलवार को स्कूल है', 'mangalvaar ko school hai', 'There is school on Tuesday.'],
  ['బుధవారం', 'budhavaaram', 'Wednesday', 'बुधवार', 'budhvaar', 1, 'బుధవారం సమావేశం ఉంది', 'budhavaaram samaavesham undi', 'बुधवार को बैठक है', 'budhvaar ko baithak hai', 'There is a meeting on Wednesday.'],
  ['గురువారం', 'guruvaaram', 'Thursday', 'गुरुवार', 'guruvaar', 1, 'గురువారం పరీక్ష ఉంది', 'guruvaaram pareeksha undi', 'गुरुवार को परीक्षा है', 'guruvaar ko pareeksha hai', 'There is an exam on Thursday.'],
  ['శుక్రవారం', 'shukravaaram', 'Friday', 'शुक्रवार', 'shukravaar', 1, 'శుక్రవారం నేను ఇంట్లో ఉంటాను', 'shukravaaram nenu intlo untaanu', 'शुक्रवार को मैं घर पर रहूँगा', 'shukravaar ko main ghar par rahoonga', 'I will be at home on Friday.'],
  ['శనివారం', 'shanivaaram', 'Saturday', 'शनिवार', 'shanivaar', 1, 'శనివారం సినిమా చూస్తాను', 'shanivaaram sinimaa choostaanu', 'शनिवार को मैं फ़िल्म देखूँगा', 'shanivaar ko main film dekhoonga', 'I will watch a movie on Saturday.'],
  ['ఆదివారం', 'aadivaaram', 'Sunday', 'रविवार', 'ravivaar', 0, 'ఆదివారం సెలవు', 'aadivaaram selavu', 'रविवार को छुट्टी है', 'ravivaar ko chhutti hai', 'Sunday is a holiday.']
]);

addUnit('feelings', '🩺', 'Feelings and Health', [
  ['సంతోషం', 'santosham', 'happy, joy', 'खुशी (संतोष)', 'khushi (santosh)', 1, 'నేను సంతోషంగా ఉన్నాను', 'nenu santoshamgaa unnaanu', 'मैं खुश हूँ', 'main khush hoon', 'I am happy.'],
  ['అలసట', 'alasata', 'tired', 'थकान', 'thakaan', 0, 'నాకు అలసటగా ఉంది', 'naaku alasatagaa undi', 'मैं थक गया हूँ', 'main thak gayaa hoon', 'I am tired.'],
  ['దాహం', 'daaham', 'thirst', 'प्यास', 'pyaas', 0, 'నాకు దాహంగా ఉంది', 'naaku daahamgaa undi', 'मुझे प्यास लगी है', 'mujhe pyaas lagi hai', 'I am thirsty.'],
  ['తలనొప్పి', 'talanoppi', 'headache', 'सिरदर्द', 'sirdard', 0, 'నాకు తలనొప్పిగా ఉంది', 'naaku talanoppigaa undi', 'मुझे सिरदर्द है', 'mujhe sirdard hai', 'I have a headache.'],
  ['జ్వరం', 'jvaram', 'fever', 'बुखार (ज्वर)', 'bukhaar (jvar)', 1, 'నాకు జ్వరం ఉంది', 'naaku jvaram undi', 'मुझे बुखार है', 'mujhe bukhaar hai', 'I have a fever.'],
  ['మందు', 'mandu', 'medicine', 'दवा', 'dawaa', 0, 'ఈ మందు తీసుకో', 'ee mandu teesuko', 'यह दवा लो', 'yeh dawaa lo', 'Take this medicine.'],
  ['విశ్రాంతి', 'vishraanti', 'rest', 'आराम (विश्राम)', 'aaraam (vishraam)', 1, 'కొంచెం విశ్రాంతి తీసుకోండి', 'konchem vishraanti teesukondi', 'थोड़ा आराम कीजिए', 'thodaa aaraam keejiye', 'Please rest a little.'],
  ['కోపం', 'kopam', 'anger', 'गुस्सा', 'gussaa', 0, 'నాకు కోపం వచ్చింది', 'naaku kopam vachchindi', 'मुझे गुस्सा आया', 'mujhe gussaa aayaa', 'I got angry.'],
  ['బాధ', 'baadha', 'sadness, pain', 'दुख', 'dukh', 0, 'నాకు బాధగా ఉంది', 'naaku baadhagaa undi', 'मुझे दुख हो रहा है', 'mujhe dukh ho rahaa hai', 'I feel sad.'],
  ['భయం', 'bhayam', 'fear', 'डर (भय)', 'dar (bhay)', 1, 'నాకు భయంగా ఉంది', 'naaku bhayamgaa undi', 'मुझे डर लग रहा है', 'mujhe dar lag rahaa hai', 'I feel scared.']
]);

addUnit('directions', '🧭', 'Directions and Places', [
  ['కుడి', 'kudi', 'right', 'दायाँ', 'daayaan', 0, 'ఇల్లు కుడి వైపు ఉంది', 'illu kudi vaipu undi', 'घर दाईं तरफ़ है', 'ghar daayeen taraf hai', 'The house is on the right.'],
  ['ఎడమ', 'edama', 'left', 'बायाँ', 'baayaan', 0, 'బడి ఎడమ వైపు ఉంది', 'badi edama vaipu undi', 'स्कूल बाईं तरफ़ है', 'school baayeen taraf hai', 'The school is on the left.'],
  ['నేరుగా', 'nerugaa', 'straight', 'सीधे', 'seedhe', 0, 'నేరుగా వెళ్ళండి', 'nerugaa vellandi', 'सीधे जाइए', 'seedhe jaaiye', 'Go straight.'],
  ['తిరుగు', 'tirugu', 'turn', 'मुड़ना', 'mudnaa', 0, 'ఇక్కడ ఎడమకు తిరగండి', 'ikkada edamaku tiragandi', 'यहाँ बाएँ मुड़िए', 'yahaan baayen mudiye', 'Turn left here.'],
  ['దగ్గర', 'daggara', 'near', 'पास', 'paas', 0, 'బడి ఇక్కడ దగ్గర ఉంది', 'badi ikkada daggara undi', 'स्कूल यहाँ पास में है', 'school yahaan paas mein hai', 'The school is near here.'],
  ['దూరం', 'dooram', 'far', 'दूर', 'door', 1, 'ఆఫీసు చాలా దూరం', 'aaphisu chaalaa dooram', 'ऑफ़िस बहुत दूर है', 'office bahut door hai', 'The office is very far.'],
  ['ఇక్కడ', 'ikkada', 'here', 'यहाँ', 'yahaan', 0, 'ఇక్కడ ఆగండి', 'ikkada aagandi', 'यहाँ रुकिए', 'yahaan rukiye', 'Stop here.'],
  ['అక్కడ', 'akkada', 'there', 'वहाँ', 'vahaan', 0, 'అక్కడ చూడండి', 'akkada choodandi', 'वहाँ देखिए', 'vahaan dekhiye', 'Look there.'],
  ['రోడ్డు', 'roddu', 'road', 'सड़क', 'sadak', 0, 'ఈ రోడ్డు పెద్దది', 'ee roddu peddadi', 'यह सड़क बड़ी है', 'yeh sadak badi hai', 'This road is big.']
]);

addUnit('describing', '🎨', 'Describing Things', [
  ['పెద్ద', 'pedda', 'big', 'बड़ा', 'badaa', 0, 'ఇది పెద్ద ఇల్లు', 'idi pedda illu', 'यह बड़ा घर है', 'yeh badaa ghar hai', 'This is a big house.'],
  ['చిన్న', 'chinna', 'small', 'छोटा', 'chhotaa', 0, 'ఇది చిన్న పుస్తకం', 'idi chinna pustakam', 'यह छोटी किताब है', 'yeh chhoti kitaab hai', 'This is a small book.'],
  ['కొత్త', 'kotta', 'new', 'नया', 'nayaa', 0, 'ఇది కొత్త పెన్ను', 'idi kotta pennu', 'यह नया पेन है', 'yeh nayaa pen hai', 'This is a new pen.'],
  ['పాత', 'paata', 'old', 'पुराना', 'puraanaa', 0, 'ఇది పాత ఇల్లు', 'idi paata illu', 'यह पुराना घर है', 'yeh puraanaa ghar hai', 'This is an old house.'],
  ['మంచి', 'manchi', 'good', 'अच्छा', 'achchhaa', 0, 'ఇది మంచి భోజనం', 'idi manchi bhojanam', 'यह अच्छा भोजन है', 'yeh achchhaa bhojan hai', 'This is good food.'],
  ['చాలా', 'chaalaa', 'very, a lot', 'बहुत', 'bahut', 0, 'నాకు చాలా ఆకలిగా ఉంది', 'naaku chaalaa aakaligaa undi', 'मुझे बहुत भूख लगी है', 'mujhe bahut bhookh lagi hai', 'I am very hungry.'],
  ['కొంచెం', 'konchem', 'a little', 'थोड़ा', 'thodaa', 0, 'కొంచెం నీళ్ళు ఇవ్వండి', 'konchem neellu ivvandi', 'थोड़ा पानी दीजिए', 'thodaa paani deejiye', 'Please give a little water.'],
  ['ఎక్కువ', 'ekkuva', 'more', 'ज़्यादा', 'zyaadaa', 0, 'నాకు ఎక్కువ అన్నం కావాలి', 'naaku ekkuva annam kaavaali', 'मुझे ज़्यादा चावल चाहिए', 'mujhe zyaadaa chaaval chaahiye', 'I want more rice.'],
  ['తక్కువ', 'takkuva', 'less', 'कम', 'kam', 0, 'తక్కువ ఉప్పు వేయండి', 'takkuva uppu veyandi', 'कम नमक डालिए', 'kam namak daaliye', 'Please add less salt.'],
  ['వేడి', 'vedi', 'hot', 'गरम', 'garam', 0, 'టీ వేడిగా ఉంది', 'tee vedigaa undi', 'चाय गरम है', 'chaay garam hai', 'The tea is hot.'],
  ['చల్లని', 'challani', 'cold', 'ठंडा', 'thandaa', 0, 'నీళ్ళు చల్లగా ఉన్నాయి', 'neellu challagaa unnaayi', 'पानी ठंडा है', 'paani thandaa hai', 'The water is cold.']
]);

addUnit('colors', '🌈', 'Colors', [
  ['ఎర్ర', 'erra', 'red', 'लाल', 'laal', 0, 'ఇది ఎర్ర పండు', 'idi erra pandu', 'यह लाल फल है', 'yeh laal phal hai', 'This is a red fruit.'],
  ['నీలం', 'neelam', 'blue', 'नीला', 'neelaa', 1, 'ఆకాశం నీలం', 'aakaasham neelam', 'आसमान नीला है', 'aasmaan neelaa hai', 'The sky is blue.'],
  ['పచ్చ', 'pachcha', 'green', 'हरा', 'haraa', 0, 'ఆకు పచ్చ', 'aaku pachcha', 'पत्ता हरा है', 'pattaa haraa hai', 'The leaf is green.'],
  ['పసుపు', 'pasupu', 'yellow', 'पीला', 'peelaa', 0, 'ఇది పసుపు పువ్వు', 'idi pasupu puvvu', 'यह पीला फूल है', 'yeh peelaa phool hai', 'This is a yellow flower.'],
  ['నల్ల', 'nalla', 'black', 'काला', 'kaalaa', 0, 'ఇది నల్ల బల్ల', 'idi nalla balla', 'यह काली मेज़ है', 'yeh kaali mez hai', 'This is a black desk.'],
  ['తెల్ల', 'tella', 'white', 'सफ़ेद', 'safed', 0, 'ఇది తెల్ల చొక్కా', 'idi tella chokka', 'यह सफ़ेद कमीज़ है', 'yeh safed kameez hai', 'This is a white shirt.']
]);

addUnit('shopping', '🛒', 'Shopping', [
  ['డబ్బు', 'dabbu', 'money', 'पैसे', 'paise', 0, 'నా దగ్గర డబ్బు ఉంది', 'naa daggara dabbu undi', 'मेरे पास पैसे हैं', 'mere paas paise hain', 'I have money.'],
  ['ధర', 'dhara', 'price', 'कीमत', 'keemat', 0, 'ధర ఎంత?', 'dhara enta?', 'कीमत क्या है?', 'keemat kya hai?', 'What is the price?'],
  ['చౌక', 'chowka', 'cheap', 'सस्ता', 'sastaa', 0, 'ఇది చౌక', 'idi chowka', 'यह सस्ता है', 'yeh sastaa hai', 'This is cheap.'],
  ['ఖరీదైన', 'khareedaina', 'expensive', 'महँगा', 'mahangaa', 0, 'ఇది చాలా ఖరీదైనది', 'idi chaalaa khareedainadi', 'यह बहुत महँगा है', 'yeh bahut mahangaa hai', 'This is very expensive.'],
  ['అమ్ము', 'ammu', 'sell', 'बेचना', 'bechnaa', 0, 'నేను పండ్లు అమ్ముతాను', 'nenu pandlu ammutaanu', 'मैं फल बेचता हूँ', 'main phal bechtaa hoon', 'I sell fruit.'],
  ['దుకాణం', 'dukaanam', 'shop', 'दुकान', 'dukaan', 1, 'దుకాణం ఎక్కడ ఉంది?', 'dukaanam ekkada undi?', 'दुकान कहाँ है?', 'dukaan kahaan hai?', 'Where is the shop?']
]);

// Examples for the original Daily Actions verbs: [key, Telugu script, English letters, Hindi, Hindi English letters, English]
[
  ['tinu', 'నేను అన్నం తింటాను', 'nenu annam tintaanu', 'मैं चावल खाता हूँ', 'main chaaval khaataa hoon', 'I eat rice.'],
  ['taagu', 'నేను నీళ్ళు తాగుతాను', 'nenu neellu taagutaanu', 'मैं पानी पीता हूँ', 'main paani peetaa hoon', 'I drink water.'],
  ['chaduvu', 'నేను పుస్తకం చదువుతాను', 'nenu pustakam chaduvutaanu', 'मैं किताब पढ़ता हूँ', 'main kitaab padhtaa hoon', 'I read a book.'],
  ['raayi', 'నేను ఉత్తరం రాస్తాను', 'nenu uttaram raastaanu', 'मैं चिट्ठी लिखता हूँ', 'main chitthi likhtaa hoon', 'I write a letter.'],
  ['vellu', 'నేను బడికి వెళ్తాను', 'nenu badiki veltaanu', 'मैं स्कूल जाता हूँ', 'main school jaataa hoon', 'I go to school.'],
  ['raa', 'మీరు ఇంటికి రండి', 'meeru intiki randi', 'आप घर आइए', 'aap ghar aaiye', 'Please come home.'],
  ['choodu', 'నేను సినిమా చూస్తాను', 'nenu sinimaa choostaanu', 'मैं फ़िल्म देखता हूँ', 'main film dekhtaa hoon', 'I watch a movie.'],
  ['maatlaadu', 'నేను తెలుగు మాట్లాడతాను', 'nenu telugu maatlaadataanu', 'मैं तेलुगु बोलता हूँ', 'main telugu boltaa hoon', 'I speak Telugu.']
].forEach((r) => { EXAMPLES[r[0]] = { te: r[1], tr: r[2], hd: r[3], hr: r[4], en: r[5] }; });
