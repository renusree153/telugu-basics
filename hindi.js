// Hindi match for each Telugu word. Key = Telugu in English letters.
// [Hindi, 1 if the two words sound alike, Hindi in English letters]
const HINDI = {
  // Me and You
  'nenu': ['मैं', 0, 'main'], 'nuvvu': ['तू / तुम', 0, 'too / tum'], 'atanu': ['वह (पुरुष)', 0, 'woh (he)'], 'aame': ['वह (स्त्री)', 0, 'woh (she)'],
  'memu': ['हम', 0, 'ham'], 'meeru': ['आप', 0, 'aap'], 'vaallu': ['वे', 0, 've'], 'idi': ['यह', 1, 'yeh'], 'adi': ['वह', 0, 'woh'],
  'emiti?': ['क्या?', 0, 'kya?'], 'evaru?': ['कौन?', 0, 'kaun?'], 'ekkada?': ['कहाँ?', 0, 'kahaan?'],
  // Greetings
  'namaskaaram': ['नमस्कार', 1, 'namaskaar'], 'dhanyavaadaalu': ['धन्यवाद', 1, 'dhanyavaad'], 'avunu': ['हाँ', 0, 'haan'], 'kaadu': ['नहीं', 0, 'nahin'],
  'sare': ['ठीक है', 0, 'theek hai'], 'kshaminchandi': ['क्षमा कीजिए', 1, 'kshama keejiye'], 'shubhodayam': ['शुभ प्रभात', 1, 'shubh prabhaat'],
  'shubharaatri': ['शुभ रात्रि', 1, 'shubh raatri'], 'elaa unnaaru?': ['आप कैसे हैं?', 0, 'aap kaise hain?'], 'nenu baagunnaanu': ['मैं ठीक हूँ', 0, 'main theek hoon'],
  'mee peru emiti?': ['आपका नाम क्या है?', 0, 'aapka naam kya hai?'], 'malli kaluddaam': ['फिर मिलेंगे', 0, 'phir milenge'],
  // Family
  'amma': ['माँ', 0, 'maa'], 'naanna': ['पिता जी', 0, 'pitaa ji'], 'anna': ['बड़ा भाई', 0, 'bada bhai'], 'tammudu': ['छोटा भाई', 0, 'chhota bhai'],
  'akka': ['बड़ी बहन', 0, 'badi bahan'], 'chelli': ['छोटी बहन', 0, 'chhoti bahan'], 'taata': ['दादा', 0, 'daada'], 'ammamma': ['नानी', 0, 'naani'],
  'naanamma': ['दादी', 0, 'daadi'], 'koduku': ['बेटा', 0, 'beta'], 'kooturu': ['बेटी', 0, 'beti'], 'bhartha': ['पति', 0, 'pati'],
  'bhaarya': ['पत्नी', 0, 'patni'], 'kutumbam': ['परिवार (कुटुंब)', 1, 'parivaar (kutumb)'], 'snehitudu': ['दोस्त (स्नेही)', 1, 'dost (snehi)'], 'illu': ['घर', 0, 'ghar'],
  // School
  'badi': ['स्कूल', 0, 'school'], 'pustakam': ['किताब (पुस्तक)', 1, 'kitaab (pustak)'], 'upaadhyaayudu': ['अध्यापक', 0, 'adhyaapak'], 'vidyaarthi': ['विद्यार्थी', 1, 'vidyaarthi'],
  'pensil': ['पेंसिल', 0, 'pencil'], 'pennu': ['पेन', 0, 'pen'], 'balla': ['मेज़', 0, 'mez'], 'kurchee': ['कुर्सी', 1, 'kursi'], 'taragati': ['कक्षा', 0, 'kaksha'],
  'paatham': ['पाठ', 1, 'paath'], 'pareeksha': ['परीक्षा', 1, 'pareeksha'], 'nallaballa': ['ब्लैकबोर्ड', 0, 'blackboard'], 'sanchi': ['बैग', 0, 'bag'],
  // Work
  'pani': ['काम', 0, 'kaam'], 'aaphisu': ['ऑफ़िस', 0, 'office'], 'samaavesham': ['बैठक', 0, 'baithak'], 'menejar': ['मैनेजर', 0, 'manager'], 'jeetam': ['वेतन', 0, 'vetan'],
  'kampyootar': ['कंप्यूटर', 0, 'computer'], 'phon': ['फ़ोन', 0, 'phone'], 'samayam': ['समय', 1, 'samay'], 'selavu': ['छुट्टी', 0, 'chhutti'],
  'kampenee': ['कंपनी', 0, 'company'], 'eemeyil': ['ईमेल', 0, 'email'],
  // Food
  'annam': ['चावल (अन्न)', 1, 'chaaval (ann)'], 'neellu': ['पानी', 0, 'paani'], 'paalu': ['दूध', 0, 'doodh'], 'kaafee': ['कॉफ़ी', 0, 'coffee'], 'tee': ['चाय', 0, 'chaay'],
  'idlee': ['इडली', 1, 'idli'], 'dosha': ['डोसा', 1, 'dosa'], 'pandu': ['फल', 0, 'phal'], 'kooragaayalu': ['सब्ज़ियाँ', 0, 'sabziyaan'], 'uppu': ['नमक', 0, 'namak'],
  'chakkera': ['चीनी (शक्कर)', 1, 'cheeni (shakkar)'], 'aakali': ['भूख', 0, 'bhookh'], 'bhojanam': ['भोजन', 1, 'bhojan'],
  // Numbers
  'okati': ['एक', 0, 'ek'], 'rendu': ['दो', 0, 'do'], 'moodu': ['तीन', 0, 'teen'], 'naalugu': ['चार', 0, 'chaar'], 'aidu': ['पाँच', 0, 'paanch'],
  'aaru': ['छह', 0, 'chhah'], 'edu': ['सात', 0, 'saat'], 'enimidi': ['आठ', 0, 'aath'], 'tommidi': ['नौ', 0, 'nau'], 'padi': ['दस', 0, 'das'],
  // Daily actions
  'tinu': ['खाना', 0, 'khaana'], 'taagu': ['पीना', 0, 'peena'], 'chaduvu': ['पढ़ना', 0, 'padhna'], 'raayi': ['लिखना', 0, 'likhna'],
  'vellu': ['जाना', 0, 'jaana'], 'raa': ['आना', 0, 'aana'], 'choodu': ['देखना', 0, 'dekhna'], 'maatlaadu': ['बोलना', 0, 'bolna']
};

// Hindi people: d = Devanagari, r = English letters. o/or = the "ne" form (past tense with a thing done).
const HP = [
  { n: 'मैं', rn: 'main', obl: 'मैंने', robl: 'maine' },
  { n: 'तुम', rn: 'tum', obl: 'तुमने', robl: 'tumne' },
  { n: 'वह', rn: 'woh', obl: 'उसने', robl: 'usne' },
  { n: 'वह', rn: 'woh', obl: 'उसने', robl: 'usne' },
  { n: 'हम', rn: 'ham', obl: 'हमने', robl: 'hamne' },
  { n: 'आप', rn: 'aap', obl: 'आपने', robl: 'aapne' },
  { n: 'वे', rn: 've', obl: 'उन्होंने', robl: 'unhone' }
];
const HI_AUX = ['रहा हूँ', 'रहे हो', 'रहा है', 'रही है', 'रहे हैं', 'रहे हैं', 'रहे हैं'];
const HI_AUX_R = ['rahaa hoon', 'rahe ho', 'rahaa hai', 'rahi hai', 'rahe hain', 'rahe hain', 'rahe hain'];
// Telugu ending in English letters (for the bridge table). Index 3 is "she".
const TE_END_SHOW = ['-aanu', '-aavu', '-aadu', '-adi / -indi / -undi', '-aamu', '-aaru', '-aaru'];

// Same order as VERBS in data.js. tr = takes a thing done (past uses "ne").
// objs: [Hindi word, gender m/f, English letters] same order as the Telugu objs.
const HV = [
  { stem: 'खा', rs: 'khaa', tr: true, pastM: 'खाया', pastF: 'खाई', rpastM: 'khaaya', rpastF: 'khaai',
    fut: ['खाऊँगा', 'खाओगे', 'खाएगा', 'खाएगी', 'खाएँगे', 'खाएँगे', 'खाएँगे'],
    rfut: ['khaaoonga', 'khaaoge', 'khaayega', 'khaayegi', 'khaayenge', 'khaayenge', 'khaayenge'],
    objs: [['चावल', 'm', 'chaaval'], ['इडली', 'f', 'idli'], ['डोसा', 'm', 'dosa']] },
  { stem: 'पी', rs: 'pee', tr: true, pastM: 'पिया', pastF: 'पी', rpastM: 'piya', rpastF: 'pee',
    fut: ['पिऊँगा', 'पिओगे', 'पिएगा', 'पिएगी', 'पिएँगे', 'पिएँगे', 'पिएँगे'],
    rfut: ['pioonga', 'pioge', 'piyega', 'piyegi', 'piyenge', 'piyenge', 'piyenge'],
    objs: [['पानी', 'm', 'paani'], ['कॉफ़ी', 'f', 'coffee'], ['दूध', 'm', 'doodh']] },
  { stem: 'पढ़', rs: 'padh', tr: true, pastM: 'पढ़ा', pastF: 'पढ़ी', rpastM: 'padhaa', rpastF: 'padhi',
    fut: ['पढ़ूँगा', 'पढ़ोगे', 'पढ़ेगा', 'पढ़ेगी', 'पढ़ेंगे', 'पढ़ेंगे', 'पढ़ेंगे'],
    rfut: ['padhoonga', 'padhoge', 'padhega', 'padhegi', 'padhenge', 'padhenge', 'padhenge'],
    objs: [['किताब', 'f', 'kitaab']] },
  { stem: 'लिख', rs: 'likh', tr: true, pastM: 'लिखा', pastF: 'लिखी', rpastM: 'likhaa', rpastF: 'likhi',
    fut: ['लिखूँगा', 'लिखोगे', 'लिखेगा', 'लिखेगी', 'लिखेंगे', 'लिखेंगे', 'लिखेंगे'],
    rfut: ['likhoonga', 'likhoge', 'likhega', 'likhegi', 'likhenge', 'likhenge', 'likhenge'],
    objs: [['चिट्ठी', 'f', 'chitthi'], ['ईमेल', 'm', 'email']] },
  { stem: 'जा', rs: 'jaa', tr: false, pastM: 'गया', pastF: 'गई', pastPL: 'गए', rpastM: 'gayaa', rpastF: 'gayi', rpastPL: 'gaye',
    fut: ['जाऊँगा', 'जाओगे', 'जाएगा', 'जाएगी', 'जाएँगे', 'जाएँगे', 'जाएँगे'],
    rfut: ['jaaoonga', 'jaaoge', 'jaayega', 'jaayegi', 'jaayenge', 'jaayenge', 'jaayenge'],
    objs: [['स्कूल', 'm', 'school'], ['ऑफ़िस', 'm', 'office'], ['घर', 'm', 'ghar']] },
  { stem: 'आ', rs: 'aa', tr: false, pastM: 'आया', pastF: 'आई', pastPL: 'आए', rpastM: 'aayaa', rpastF: 'aayi', rpastPL: 'aaye',
    fut: ['आऊँगा', 'आओगे', 'आएगा', 'आएगी', 'आएँगे', 'आएँगे', 'आएँगे'],
    rfut: ['aaoonga', 'aaoge', 'aayega', 'aayegi', 'aayenge', 'aayenge', 'aayenge'],
    objs: [['स्कूल', 'm', 'school'], ['ऑफ़िस', 'm', 'office'], ['घर', 'm', 'ghar']] },
  { stem: 'देख', rs: 'dekh', tr: true, pastM: 'देखा', pastF: 'देखी', rpastM: 'dekhaa', rpastF: 'dekhi',
    fut: ['देखूँगा', 'देखोगे', 'देखेगा', 'देखेगी', 'देखेंगे', 'देखेंगे', 'देखेंगे'],
    rfut: ['dekhoonga', 'dekhoge', 'dekhega', 'dekhegi', 'dekhenge', 'dekhenge', 'dekhenge'],
    objs: [['फ़िल्म', 'f', 'film']] },
  { stem: 'बोल', rs: 'bol', tr: true, pastM: 'बोला', pastF: 'बोली', rpastM: 'bolaa', rpastF: 'boli',
    fut: ['बोलूँगा', 'बोलोगे', 'बोलेगा', 'बोलेगी', 'बोलेंगे', 'बोलेंगे', 'बोलेंगे'],
    rfut: ['boloonga', 'bologe', 'bolega', 'bolegi', 'bolenge', 'bolenge', 'bolenge'],
    objs: [['तेलुगु', 'f', 'telugu'], ['अंग्रेज़ी', 'f', 'angrezi']] }
];

// Returns three parts (who, what, action). Each part is { d: Devanagari, r: English letters }.
function hindiParts(vi, tense, pi, oi) {
  const h = HV[vi], p = HP[pi], obj = h.objs[oi] || h.objs[0];
  const what = { d: obj[0], r: obj[2] };
  if (tense === 'pres') {
    return [{ d: p.n, r: p.rn }, what, { d: `${h.stem} ${HI_AUX[pi]}`, r: `${h.rs} ${HI_AUX_R[pi]}` }];
  }
  if (tense === 'fut') {
    return [{ d: p.n, r: p.rn }, what, { d: h.fut[pi], r: h.rfut[pi] }];
  }
  if (h.tr) {
    const f = obj[1] === 'f';
    return [{ d: p.obl, r: p.robl }, what, { d: f ? h.pastF : h.pastM, r: f ? h.rpastF : h.rpastM }];
  }
  const k = pi === 3 ? 'F' : (pi === 0 || pi === 2) ? 'M' : 'PL';
  return [{ d: p.n, r: p.rn }, what, { d: h['past' + k], r: h['rpast' + k] }];
}
function hindiSentence(vi, tense, pi, oi) {
  const parts = hindiParts(vi, tense, pi, oi);
  return { d: parts.map((x) => x.d).join(' '), r: parts.map((x) => x.r).join(' ') };
}
