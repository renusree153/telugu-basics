// Each word: [Telugu, English letters, English meaning]
// Field name "ta" below means "native script" (kept so the app code is shared).
const UNITS = [
  { id: 'pronouns', icon: '🙋', title: 'Me and You', ta: 'నేను, నువ్వు', words: [
    ['నేను', 'nenu', 'I'],
    ['నువ్వు', 'nuvvu', 'you (one friend)'],
    ['అతను', 'atanu', 'he'],
    ['ఆమె', 'aame', 'she'],
    ['మేము', 'memu', 'we'],
    ['మీరు', 'meeru', 'you (polite, or many)'],
    ['వాళ్ళు', 'vaallu', 'they'],
    ['ఇది', 'idi', 'this'],
    ['అది', 'adi', 'that'],
    ['ఏమిటి?', 'emiti?', 'what?'],
    ['ఎవరు?', 'evaru?', 'who?'],
    ['ఎక్కడ?', 'ekkada?', 'where?']
  ]},
  { id: 'greetings', icon: '👋', title: 'Greetings', ta: 'నమస్కారం', words: [
    ['నమస్కారం', 'namaskaaram', 'hello'],
    ['ధన్యవాదాలు', 'dhanyavaadaalu', 'thank you'],
    ['అవును', 'avunu', 'yes'],
    ['కాదు', 'kaadu', 'no'],
    ['సరే', 'sare', 'okay'],
    ['క్షమించండి', 'kshaminchandi', 'sorry'],
    ['శుభోదయం', 'shubhodayam', 'good morning'],
    ['శుభరాత్రి', 'shubharaatri', 'good night'],
    ['ఎలా ఉన్నారు?', 'elaa unnaaru?', 'how are you?'],
    ['నేను బాగున్నాను', 'nenu baagunnaanu', 'I am fine'],
    ['మీ పేరు ఏమిటి?', 'mee peru emiti?', 'what is your name?'],
    ['మళ్ళీ కలుద్దాం', 'malli kaluddaam', 'see you again']
  ]},
  { id: 'family', icon: '👨‍👩‍👧', title: 'Family', ta: 'కుటుంబం', words: [
    ['అమ్మ', 'amma', 'mother'],
    ['నాన్న', 'naanna', 'father'],
    ['అన్న', 'anna', 'older brother'],
    ['తమ్ముడు', 'tammudu', 'younger brother'],
    ['అక్క', 'akka', 'older sister'],
    ['చెల్లి', 'chelli', 'younger sister'],
    ['తాత', 'taata', 'grandfather'],
    ['అమ్మమ్మ', 'ammamma', 'grandmother (mother\'s mother)'],
    ['నానమ్మ', 'naanamma', 'grandmother (father\'s mother)'],
    ['కొడుకు', 'koduku', 'son'],
    ['కూతురు', 'kooturu', 'daughter'],
    ['భర్త', 'bhartha', 'husband'],
    ['భార్య', 'bhaarya', 'wife'],
    ['కుటుంబం', 'kutumbam', 'family'],
    ['స్నేహితుడు', 'snehitudu', 'friend (boy or man)'],
    ['ఇల్లు', 'illu', 'home']
  ]},
  { id: 'school', icon: '🏫', title: 'School', ta: 'బడి', words: [
    ['బడి', 'badi', 'school'],
    ['పుస్తకం', 'pustakam', 'book'],
    ['ఉపాధ్యాయుడు', 'upaadhyaayudu', 'teacher (man)'],
    ['విద్యార్థి', 'vidyaarthi', 'student'],
    ['పెన్సిల్', 'pensil', 'pencil'],
    ['పెన్ను', 'pennu', 'pen'],
    ['బల్ల', 'balla', 'desk'],
    ['కుర్చీ', 'kurchee', 'chair'],
    ['తరగతి', 'taragati', 'class'],
    ['పాఠం', 'paatham', 'lesson'],
    ['పరీక్ష', 'pareeksha', 'exam'],
    ['నల్లబల్ల', 'nallaballa', 'blackboard'],
    ['సంచి', 'sanchi', 'bag']
  ]},
  { id: 'work', icon: '💼', title: 'Work', ta: 'పని', words: [
    ['పని', 'pani', 'work, job'],
    ['ఆఫీసు', 'aaphisu', 'office'],
    ['సమావేశం', 'samaavesham', 'meeting'],
    ['మేనేజర్', 'menejar', 'manager'],
    ['జీతం', 'jeetam', 'salary'],
    ['కంప్యూటర్', 'kampyootar', 'computer'],
    ['ఫోన్', 'phon', 'phone'],
    ['సమయం', 'samayam', 'time'],
    ['సెలవు', 'selavu', 'holiday'],
    ['కంపెనీ', 'kampenee', 'company'],
    ['ఈమెయిల్', 'eemeyil', 'email']
  ]},
  { id: 'food', icon: '🍛', title: 'Food and Drink', ta: 'ఆహారం', words: [
    ['అన్నం', 'annam', 'rice'],
    ['నీళ్ళు', 'neellu', 'water'],
    ['పాలు', 'paalu', 'milk'],
    ['కాఫీ', 'kaafee', 'coffee'],
    ['టీ', 'tee', 'tea'],
    ['ఇడ్లీ', 'idlee', 'idli'],
    ['దోశ', 'dosha', 'dosa'],
    ['పండు', 'pandu', 'fruit'],
    ['కూరగాయలు', 'kooragaayalu', 'vegetables'],
    ['ఉప్పు', 'uppu', 'salt'],
    ['చక్కెర', 'chakkera', 'sugar'],
    ['ఆకలి', 'aakali', 'hunger'],
    ['భోజనం', 'bhojanam', 'meal']
  ]},
  { id: 'numbers', icon: '🔢', title: 'Numbers 1 to 10', ta: 'సంఖ్యలు', words: [
    ['ఒకటి', 'okati', '1 (one)'],
    ['రెండు', 'rendu', '2 (two)'],
    ['మూడు', 'moodu', '3 (three)'],
    ['నాలుగు', 'naalugu', '4 (four)'],
    ['ఐదు', 'aidu', '5 (five)'],
    ['ఆరు', 'aaru', '6 (six)'],
    ['ఏడు', 'edu', '7 (seven)'],
    ['ఎనిమిది', 'enimidi', '8 (eight)'],
    ['తొమ్మిది', 'tommidi', '9 (nine)'],
    ['పది', 'padi', '10 (ten)']
  ]},
  { id: 'actions', icon: '🏃', title: 'Daily Actions', ta: 'పనులు', words: [
    ['తిను', 'tinu', 'eat'],
    ['తాగు', 'taagu', 'drink'],
    ['చదువు', 'chaduvu', 'read, study'],
    ['రాయి', 'raayi', 'write'],
    ['వెళ్ళు', 'vellu', 'go'],
    ['రా', 'raa', 'come'],
    ['చూడు', 'choodu', 'see, watch'],
    ['మాట్లాడు', 'maatlaadu', 'speak']
  ]}
];

// People for conjugation. third = English adds "s" for he/she in present.
const PERSONS = [
  { ta: 'నేను', lat: 'nenu', en: 'I', third: false },
  { ta: 'నువ్వు', lat: 'nuvvu', en: 'You', third: false },
  { ta: 'అతను', lat: 'atanu', en: 'He', third: true },
  { ta: 'ఆమె', lat: 'aame', en: 'She', third: true },
  { ta: 'మేము', lat: 'memu', en: 'We', third: false },
  { ta: 'మీరు', lat: 'meeru', en: 'You (polite)', third: false },
  { ta: 'వాళ్ళు', lat: 'vaallu', en: 'They', third: false }
];

// Endings join to a stem that ends in a bare consonant letter.
// "She" (index 3) is different for every verb, so each tense stores it in `she`.
const TA_END = ['ాను', 'ావు', 'ాడు', '', 'ాము', 'ారు', 'ారు'];
const LAT_END = ['aanu', 'aavu', 'aadu', '', 'aamu', 'aaru', 'aaru'];

const TENSES = [
  { id: 'pres', label: 'Now', hint: 'I am eating' },
  { id: 'past', label: 'Before', hint: 'I ate' },
  { id: 'fut', label: 'Later', hint: 'I will eat' }
];

// st[tense] = [Telugu stem, Latin stem, she Telugu, she Latin]
const VERBS = [
  { ta: 'తిను', lat: 'tinu', en: 'eat', enS: 'eats', enP: 'ate',
    st: { pres: ['తింటున్న', 'tintunn', 'తింటున్నది', 'tintunnadi'], past: ['తిన్న', 'tinn', 'తిన్నది', 'tinnadi'], fut: ['తింట', 'tint', 'తింటుంది', 'tintundi'] },
    objs: [['అన్నం', 'annam', 'rice'], ['ఇడ్లీ', 'idlee', 'idli'], ['దోశ', 'dosha', 'dosa']] },
  { ta: 'తాగు', lat: 'taagu', en: 'drink', enS: 'drinks', enP: 'drank',
    st: { pres: ['తాగుతున్న', 'taagutunn', 'తాగుతున్నది', 'taagutunnadi'], past: ['తాగ', 'taag', 'తాగింది', 'taagindi'], fut: ['తాగుత', 'taagut', 'తాగుతుంది', 'taagutundi'] },
    objs: [['నీళ్ళు', 'neellu', 'water'], ['కాఫీ', 'kaafee', 'coffee'], ['పాలు', 'paalu', 'milk']] },
  { ta: 'చదువు', lat: 'chaduvu', en: 'read', enS: 'reads', enP: 'read',
    st: { pres: ['చదువుతున్న', 'chaduvutunn', 'చదువుతున్నది', 'chaduvutunnadi'], past: ['చదివ', 'chadiv', 'చదివింది', 'chadivindi'], fut: ['చదువుత', 'chaduvut', 'చదువుతుంది', 'chaduvutundi'] },
    objs: [['పుస్తకం', 'pustakam', 'a book']] },
  { ta: 'రాయి', lat: 'raayi', en: 'write', enS: 'writes', enP: 'wrote',
    st: { pres: ['రాస్తున్న', 'raastunn', 'రాస్తున్నది', 'raastunnadi'], past: ['రాశ', 'raash', 'రాసింది', 'raasindi'], fut: ['రాస్త', 'raast', 'రాస్తుంది', 'raastundi'] },
    objs: [['ఉత్తరం', 'uttaram', 'a letter'], ['ఈమెయిల్', 'eemeyil', 'an email']] },
  { ta: 'వెళ్ళు', lat: 'vellu', en: 'go', enS: 'goes', enP: 'went',
    st: { pres: ['వెళ్తున్న', 'veltunn', 'వెళ్తున్నది', 'veltunnadi'], past: ['వెళ్ళ', 'vell', 'వెళ్ళింది', 'vellindi'], fut: ['వెళ్త', 'velt', 'వెళ్తుంది', 'veltundi'] },
    objs: [['బడికి', 'badiki', 'to school'], ['ఆఫీసుకి', 'aaphisuki', 'to the office'], ['ఇంటికి', 'intiki', 'home']] },
  { ta: 'రా', lat: 'raa', en: 'come', enS: 'comes', enP: 'came',
    st: { pres: ['వస్తున్న', 'vastunn', 'వస్తున్నది', 'vastunnadi'], past: ['వచ్చ', 'vachch', 'వచ్చింది', 'vachchindi'], fut: ['వస్త', 'vast', 'వస్తుంది', 'vastundi'] },
    objs: [['బడికి', 'badiki', 'to school'], ['ఆఫీసుకి', 'aaphisuki', 'to the office'], ['ఇంటికి', 'intiki', 'home']] },
  { ta: 'చూడు', lat: 'choodu', en: 'watch', enS: 'watches', enP: 'watched',
    st: { pres: ['చూస్తున్న', 'choostunn', 'చూస్తున్నది', 'choostunnadi'], past: ['చూశ', 'choosh', 'చూసింది', 'choosindi'], fut: ['చూస్త', 'choost', 'చూస్తుంది', 'choostundi'] },
    objs: [['సినిమా', 'sinimaa', 'a movie']] },
  { ta: 'మాట్లాడు', lat: 'maatlaadu', en: 'speak', enS: 'speaks', enP: 'spoke',
    st: { pres: ['మాట్లాడుతున్న', 'maatlaadutunn', 'మాట్లాడుతున్నది', 'maatlaadutunnadi'], past: ['మాట్లాడ', 'maatlaad', 'మాట్లాడింది', 'maatlaadindi'], fut: ['మాట్లాడత', 'maatlaadat', 'మాట్లాడుతుంది', 'maatlaadutundi'] },
    objs: [['తెలుగు', 'telugu', 'Telugu'], ['ఇంగ్లీషు', 'ingleeshu', 'English']] }
];

function conjugate(verb, tense, personIdx) {
  const [taStem, latStem, taShe, latShe] = verb.st[tense];
  if (personIdx === 3) return { ta: taShe, lat: latShe };
  return { ta: taStem + TA_END[personIdx], lat: latStem + LAT_END[personIdx] };
}

function englishVerb(verb, tense, personIdx) {
  if (tense === 'past') return verb.enP;
  if (tense === 'fut') return 'will ' + verb.en;
  return PERSONS[personIdx].third ? verb.enS : verb.en;
}
