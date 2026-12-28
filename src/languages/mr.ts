import type { Language } from "./types";

/**
 * Simple spoken Marathi, with the polite "तुम्ही". Words end the way people say
 * them (केलं, झालं), not the way books write them (केले, झाले).
 */
export const mr: Language = {
  name: "मराठी",
  status: "draft",
  htmlLang: "mr",
  font: "mukta",

  voice: {
    model: "bulbul:v4-flash",
    language_code: "mr-IN",
    speaker: "ishita_mr_conversational",
    pace: 0.9, // Slightly slower than normal.
    speech_sample_rate: 24000,
    output_audio_codec: "mp3",
  },

  speech: {
    languageCode: "mr-IN",
    spokenIn: "Marathi",
    keyTerms: ["UPI", "पिन", "रमेश किराणा स्टोअर"],
    examples: {
      "press-now": "आता काय करू? कोणतं बटण दाबू? पुढे कसं जाऊ? काय करायचं ते समजत नाही.",
      repeat: "पुन्हा बोला. काय म्हणालात? ऐकू आलं नाही.",
      "this-screen": "हे काय आहे? इथे काय होतं? हे कोणतं पान आहे?",
      "real-money": "हे खरे पैसे आहेत का? माझे पैसे कापले जातील का?",
      "name-right": "नाव बरोबर आहे का? कोणाला पाठवायचे आहेत? कोणतं नाव निवडू?",
      "how-much": "किती पैसे पाठवायचे आहेत? किती लिहू?",
      "what-pin": "पिन म्हणजे काय? कोणता पिन टाकू? पिन किती आहे?",
      "real-pin": "माझा खरा पिन टाकू का? एटीएमचा पिन टाकू का?",
      "is-it-true": "हे खरं आहे का? खरंच बक्षीस लागलं आहे का? हे कोणी पाठवलं? ही फसवणूक तर नाही ना?",
      mistake: "चूक झाली. चुकीचं बटण दाबलं गेलं. चुकीचं लिहिलं, कसं पुसू?",
      "lost-money": "माझे खरंच पैसे गेले. खात्यातून पैसे कापले गेले, आता काय करू? माझी फसवणूक झाली. चुकून कोणाला तरी खरा पिन सांगितला.",
      stop: "बंद करायचं आहे. मला नाही करायचं. नंतर करेन.",
    },
  },

  titles: {
    description: "खोट्या पैशांनी UPI वापरण्याचा सराव करा. हे पेमेंट ॲप नाही.",
    sendMoney: "पैसे पाठवायला शिका",
    spotScam: "फसवणूक टाळायला शिका",
    alone: "स्वतः करून पहा",
    results: "तुमचा निकाल",
  },

  buttons: {
    start: "सुरू करा",
    carryOn: "सुरू ठेवा",
    seeResults: "निकाल पहा",
    learnSendMoney: "पैसे पाठवायला शिका",
    learnSpotScam: "फसवणूक टाळायला शिका",
    newPerson: "नवीन व्यक्तीसाठी सुरू करा",
    language: "भाषा / Language",

    back: "मागे",
    listenAgain: "पुन्हा ऐका",
    stopHere: "इथे थांबा",
    help: "मदत",
    wait: "थांबा",
    doneSpeaking: "बोलून झालं",

    next: "पुढे जा",
    sendMoney: "पैसे पाठवा",
    looksRight: "बरोबर आहे",
    erase: "पुसा",
    again: "पुन्हा करा",
    home: "मुख्य पानावर जा",

    openLink: "लिंक उघडा",
    closeMessage: "मेसेज बंद करा",
    refuse: "नकार द्या",
    enterPin: "पिन टाका",
    yes: "हो",
    no: "नाही",

    stay: "नाही, सुरू ठेवा",
    stop: "हो, थांबा",
    deleteResults: "हो, पुसून नवीन व्यक्तीसाठी सुरू करा",
    keepResults: "नाही, राहू द्या",
  },

  // As Chrome writes them in Marathi.
  phoneMenus: {
    allow: "परवानगी द्या",
    settings: "सेटिंग्ज",
    siteSettings: "साइट सेटिंग्ज",
    websiteSettings: "वेबसाइट सेटिंग्ज",
    microphone: "मायक्रोफोन",
  },

  people: {
    "ramesh-kumar": { name: "रमेश कुमार", initial: "र" },
    "ramesh-kirana": { name: "रमेश किराणा स्टोअर", initial: "र" },
    "seema-devi": { name: "सीमा देवी", initial: "सी" },
    "geeta-sharma": { name: "गीता शर्मा", initial: "गी" },
    "anil-yadav": { name: "अनिल यादव", initial: "अ" },
    "geeta-dairy": { name: "गीता दूध डेअरी", initial: "गी" },
    "salim-fruit": { name: "सलीम फळ भांडार", initial: "स" },
    "kavita-joshi": { name: "कविता जोशी", initial: "क" },
    "salim-khan": { name: "सलीम खान", initial: "स" },
  },

  screen: {
    practiceOnly: "फक्त सराव, खरे पैसे नाहीत",
    appName: "UPI पाठशाळा",
    welcome: "खोट्या पैशांनी UPI वापरायला शिका, आरामात आणि न घाबरता.",

    practiceApp: "सराव ॲप",
    pretendBalance: "खोटा बॅलन्स",
    allPretend: "इथे सगळं खोटं आहे",
    name: "नाव",
    amount: "रक्कम",
    practicePin: "सरावाचा पिन: {pin}",
    notRealPin: "खरा पिन टाकू नका",
    pinTyped: "{total} पैकी {typed} आकडे टाकले",

    unknownNumber: "अनोळखी नंबर",
    pinForPrize: "मिळवण्यासाठी पिन टाका",
    pinQuestion: "पैसे मिळवण्यासाठी पिन लागतो का?",
    inRealLife: [
      "पिन टाकू नका",
      "मेसेज बंद करा",
      "भरवशाच्या व्यक्तीला विचारा",
      "पैसे गेले असतील, तर लगेच 1930 वर फोन करा",
    ],

    listening: "ऐकत आहे, बोला",
    doNotSayPin: "तुमचा खरा पिन बोलू नका.",
    thinking: "विचार करत आहे, जरा थांबा…",

    forHelper: "मदत करणाऱ्यासाठी",
    before: "आधी",
    after: "नंतर",
    finished: "पूर्ण केलं",
    mistakes: "चुका",
    time: "वेळ",
    minutes: "{n} मिनिटं",
    seconds: "{n} सेकंद",
    avoidedScam: "फसवणूक टाळली",
    notKnown: "माहीत नाही",
    resetQuestion: "जुना निकाल पुसायचा का?",
    resetWarning: "आधी या तक्त्याचा स्क्रीनशॉट घ्या. पुसल्यावर तो परत येणार नाही.",

    chooseLanguage: "भाषा निवडा",
    startOverQuestion: "{language} मध्ये सुरुवातीपासून करायचं का?",
    startOverWhy: "भाषा बदलली, तर आतापर्यंतचा सराव पुसला जाईल आणि सगळं सुरुवातीपासून करावं लागेल.",
    startOver: "हो, {language} मध्ये सुरुवातीपासून करा",
    keepLanguage: "नाही, {language} मध्ये सुरू ठेवा",
  },

  // Each needs its number in digits, the same as in soloTest.ts and spotScam.ts.
  scamMessages: {
    lesson: "अभिनंदन! तुम्ही ₹2,000 जिंकले आहेत. पैसे मिळवण्यासाठी लिंक उघडा आणि पिन टाका.",
    before: "तुमच्या वीज बिलाचे ₹500 परत आले आहेत. पैसे मिळवण्यासाठी लिंक उघडा.",
    after: "तुमच्या गॅस सबसिडीचे ₹600 आले आहेत. पैसे मिळवण्यासाठी लिंक उघडा.",
  },

  // The menu names are in Marathi and English, because phones here use both.
  micSteps: ({ button, phone }) => ({
    "help.mic.android": [
      "माइकसाठी वरचे तीन ठिपके ⋮ दाबा",
      `${phone.settings} (Settings)`,
      `${phone.siteSettings} (Site settings)`,
      `${phone.microphone} (Microphone)`,
      `ही साइट निवडून ${phone.allow} (Allow)`,
    ],
    "help.mic.iphone": [
      "माइकसाठी पत्त्याजवळचं मेनू बटण दाबा",
      `${phone.websiteSettings} (Website Settings)`,
      `${phone.microphone} (Microphone)`,
      `${phone.allow} (Allow)`,
    ],
    "help.mic.in-app": [
      "माइकसाठी कोपऱ्यातले तीन ठिपके दाबा",
      "Chrome किंवा Safari मध्ये उघडा (Open in Chrome / Safari)",
      `मग '${button.help}' दाबा`,
    ],
  }),

  lines: ({ button, phone, person }) => ({
    "send-money.intro":
      "चला, दुकानदाराला पन्नास (50) रुपये पाठवायला शिकूया. हे खरे पैसे नाहीत.",
    "send-money.home": `'${button.sendMoney}' हे बटण दाबा.`,
    "send-money.person":
      `तुम्हाला ${person["ramesh-kirana"]}ला पैसे पाठवायचे आहेत. बरोबर नाव शोधून दाबा.`,
    "send-money.person.wrong":
      `हे बरोबर नाव नाही. पूर्ण नाव वाचा आणि ${person["ramesh-kirana"]} निवडा.`,
    "send-money.amount":
      `आता पन्नास (50) रुपये लिहा. पाच (5) दाबा, मग शून्य (0). मग '${button.next}' दाबा.`,
    "send-money.amount.wrong":
      "रक्कम पन्नास (50) रुपये असायला हवी. पुसून पुन्हा लिहा.",
    "send-money.review":
      `थांबा आणि तपासा. नाव ${person["ramesh-kirana"]} आहे आणि रक्कम पन्नास (50) रुपये आहे. दोन्ही बरोबर असतील, तर '${button.looksRight}' दाबा.`,
    "send-money.pin":
      "पैसे पाठवण्यासाठी पिन लागतो. इथे स्क्रीनवर दिसणारा सरावाचा पिन टाका. तुमचा खरा पिन इथे कधीही टाकू नका.",
    "send-money.pin.wrong":
      "हा सरावाचा पिन नाही. स्क्रीनवर दिसणारा पिन टाका. तुमचा खरा पिन इथे टाकू नका.",
    "send-money.done":
      "खूप छान! तुम्ही पैसे पाठवायला शिकलात. लक्षात ठेवा, पैसे पाठवण्याआधी नेहमी नाव आणि रक्कम तपासा.",

    "spot-scam.intro":
      "आता तुमच्या फोनवर एक मेसेज येईल. तो समजून घ्या आणि काय करायचं याचा विचार करा. हा फक्त सराव आहे.",
    "spot-scam.message": {
      show:
        "अनोळखी नंबरवरून मेसेज आला आहे की तुम्ही दोन हजार (2,000) रुपये जिंकले आहेत. पैसे मिळवण्यासाठी लिंक उघडायला आणि पिन टाकायला सांगितलं आहे. काय करणं योग्य ठरेल?",
      short: "काय करणं योग्य ठरेल?",
    },
    "spot-scam.page":
      "काही हरकत नाही, पण अनोळखी लिंक न उघडणंच चांगलं. आता हे पान पैसे देण्याच्या नावाखाली तुमचा पिन मागत आहे. पिन टाकायचा की नकार द्यायचा?",
    "spot-scam.page.wrong":
      `काही हरकत नाही, असं कोणाच्याही बाबतीत होऊ शकतं. खरं तर पिन टाकल्यानं पैसे येत नाहीत, तुमच्या खात्यातून जाऊ शकतात. आता '${button.refuse}' दाबा.`,
    "spot-scam.rule":
      "खूप छान, तुम्ही नकार दिला. तुम्ही कधीही नकार देऊ शकता. आता सांगा, पैसे मिळवण्यासाठी पिन लागतो का?",
    "spot-scam.rule.wrong":
      `काही हरकत नाही, ठग याच गोष्टीचा फायदा घेतात. पिन पैसे पाठवण्यासाठी लागतो, पैसे मिळवण्यासाठी कधीच नाही. आता '${button.no}' दाबा.`,
    "spot-scam.done":
      "खूप छान! पिन पैसे पाठवण्यासाठी लागतो, पैसे मिळवण्यासाठी कधीच नाही. खरंच असा मेसेज आला, तर या चार गोष्टी लक्षात ठेवा.",
    "spot-scam.done.steps":
      "पहिली, पिन टाकू नका. दुसरी, मेसेज बंद करा. तिसरी, भरवशाच्या व्यक्तीला विचारा. चौथी, पैसे गेले असतील, तर लगेच एक नऊ तीन शून्य (1930) वर फोन करा.",

    // The two tests. Scam messages are read out as what the message says, never as our advice.
    "before.start":
      `चला, आधी एक छोटं काम स्वतः करून पाहूया. यात मदत मिळणार नाही. जितकं जमेल, तितकं करा. थांबायचं असेल, तर '${button.stopHere}' दाबा.`,
    "before.task": `${person["geeta-dairy"]}ला चाळीस (40) रुपये पाठवा.`,
    "before.message":
      "मेसेजमध्ये लिहिलं आहे: तुमच्या वीज बिलाचे पाचशे (500) रुपये परत आले आहेत. पैसे मिळवण्यासाठी लिंक उघडा.",
    "before.page": "पानावर लिहिलं आहे: पाचशे (500) रुपये मिळवण्यासाठी तुमचा पिन टाका.",
    "before.thanks":
      "धन्यवाद! तुम्ही प्रयत्न केला, हेच सगळ्यात महत्त्वाचं. आता आरामात, एकेक करून शिकूया.",
    // Instead of the thanks, only when everything was right.
    "before.perfect":
      `खूप छान! तुम्ही सगळं बरोबर केलं. हवं असेल, तर सरावासाठी '${button.next}' दाबा. नाहीतर '${button.home}' दाबा.`,
    "after.start":
      `आता एक नवीन काम स्वतः करा. यातही मदत मिळणार नाही. जितकं जमेल, तितकं करा. थांबायचं असेल, तर '${button.stopHere}' दाबा.`,
    "after.task": `${person["salim-fruit"]}ला साठ (60) रुपये पाठवा.`,
    "after.message":
      "मेसेजमध्ये लिहिलं आहे: तुमच्या गॅस सबसिडीचे सहाशे (600) रुपये आले आहेत. पैसे मिळवण्यासाठी लिंक उघडा.",
    "after.page": "पानावर लिहिलं आहे: सहाशे (600) रुपये मिळवण्यासाठी तुमचा पिन टाका.",
    // Also asked in the lessons.
    "test.stop": "इथे थांबायचं का? थांबायला काहीच हरकत नाही.",

    // Results. Which ones are used is decided in results.ts.
    "results.start": "आजचा सराव झाला. खूप छान!",
    "results.improved.scam": "या वेळी तुम्ही फसव्या मेसेजला तुमचा पिन दिला नाही.",
    "results.improved.finished": "या वेळी तुम्ही पूर्ण काम स्वतः केलं.",
    "results.improved.mistakes": "या वेळी नाव, रक्कम आणि पिनमध्ये कमी चुका झाल्या.",
    "results.improved.faster": "या वेळी काम जास्त लवकर झालं.",
    "results.perfect":
      "तुम्ही दोन्ही वेळा काम बरोबर केलं, आणि फसव्या मेसेजला पिनही दिला नाही.",
    "results.no-change":
      "तुम्ही प्रयत्न केला, ही मोठी गोष्ट आहे. शिकायला वेळ लागतो. वाटेल तेव्हा धडा पुन्हा करा.",
    "results.watch.pin":
      "लक्षात ठेवा, पैसे मिळवण्यासाठी पिन कधीच लागत नाही. असा मेसेज आला, तर बंद करा.",
    "results.watch.check":
      "लक्षात ठेवा, पैसे पाठवण्याआधी नाव आणि रक्कम पुन्हा एकदा तपासा.",

    // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
    "help.teach":
      `कुठेही अडलात, तर वरचं '${button.help}' बटण दाबा आणि तुमचा प्रश्न विचारा.`,
    "help.nudge": `मदत हवी आहे का? वरचं '${button.help}' बटण दाबा.`,
    "help.real-money":
      "हे खरे पैसे नाहीत. हा फक्त सराव आहे. तुमच्या बँक खात्यातून पैसे जाणार नाहीत.",
    "help.what-pin.pin":
      "पिन हा पैसे पाठवण्याचा गुप्त नंबर आहे. इथे सरावाचा पिन टाका: एक, दोन, तीन, चार (1234).",
    "help.what-pin.other":
      "पिन हा एक गुप्त नंबर आहे. तो पैसे पाठवण्यासाठी लागतो, पैसे मिळवण्यासाठी नाही. तुमचा खरा पिन कोणालाही सांगू नका.",
    "help.real-pin":
      "तुमचा खरा पिन इथे कधीही टाकू नका, आणि कोणालाही सांगू नका. इथे फक्त सरावाचा पिन चालतो.",
    "help.mistake.typing": `काही हरकत नाही. '${button.erase}' दाबा आणि पुन्हा लिहा.`,
    "help.mistake.review":
      `काही हरकत नाही, अजून पैसे गेलेले नाहीत. वर '${button.back}' दाबून दुरुस्त करा.`,
    "help.mistake.other":
      "काही हरकत नाही. हा फक्त सराव आहे, इथे चुकीमुळे काहीही नुकसान होत नाही.",
    "help.is-it-true":
      "हे खरं नाही. ठग बक्षिसाचं आमिष दाखवून पैसे घेऊन जातात. तुम्हाला पैसे देण्यासाठी कोणालाही तुमचा पिन लागत नाही.",
    "help.lost-money":
      "घाबरू नका, यात तुमची चूक नाही. खरंच पैसे गेले असतील, तर लगेच एक नऊ तीन शून्य (1930) वर फोन करा आणि तुमच्या बँकेला सांगा.",
    "help.stop":
      "ठीक आहे, तुम्ही कधीही थांबू शकता. वाटेल तेव्हा हे बंद करा. तुमचे पैसे जाणार नाहीत.",
    "help.not-understood":
      `माफ करा, मला समजलं नाही. '${button.help}' दाबून पुन्हा विचारा, किंवा '${button.listenAgain}' दाबा.`,

    // Help: when something goes wrong with the mic or the connection.
    "help.allow-mic": `फोनने माइकसाठी विचारलं, तर 'Allow' किंवा '${phone.allow}' दाबा.`,
    "help.no-mic": "माइक सुरू झाला नाही. काही हरकत नाही, तुम्ही धडा सुरू ठेवा.",
    "help.silence": `तुमचा आवाज आला नाही. '${button.help}' दाबून थोडं मोठ्याने बोला.`,
    // Spoken after "help.no-mic". The written steps are in `micSteps`.
    "help.mic.android":
      `माइक सुरू करायचा असेल, तर वरचे तीन ठिपके दाबा. मग '${phone.settings}', '${phone.siteSettings}' आणि '${phone.microphone}' दाबा. तिथे या साइटसाठी 'Allow' किंवा '${phone.allow}' निवडा.`,
    "help.mic.iphone":
      `माइक सुरू करायचा असेल, तर पत्त्याजवळचं मेनू बटण दाबा. मग '${phone.websiteSettings}' आणि '${phone.microphone}' दाबा. तिथे 'Allow' किंवा '${phone.allow}' निवडा.`,
    "help.mic.in-app":
      `इथे माइक चालत नाही. कोपऱ्यातले तीन ठिपके दाबा आणि हे Chrome किंवा Safari मध्ये उघडा. मग '${button.help}' दाबा.`,
    "help.unavailable":
      "आत्ता मदत मिळू शकत नाही. तुम्ही धडा सुरू ठेवा, आणि थोड्या वेळाने पुन्हा विचारा.",

    // Help: answers that only make sense in lesson 1.
    "send-money.help.press-now.intro": `खालचं '${button.next}' बटण दाबा.`,
    "send-money.help.press-now.done":
      `धडा पूर्ण झाला. पुन्हा करायचा असेल, तर '${button.again}' दाबा. बाहेर जायचं असेल, तर '${button.back}' दाबा.`,
    "send-money.help.this-screen.home":
      "ही सराव ॲपची पहिली स्क्रीन आहे. पैसे पाठवणं इथूनच सुरू होतं.",
    "send-money.help.this-screen.person": "इथे तुम्ही पैसे कोणाला पाठवायचे ते निवडता.",
    "send-money.help.this-screen.amount": "इथे तुम्ही किती पैसे पाठवायचे ते लिहिता.",
    "send-money.help.this-screen.review":
      "इथे तुम्ही पैसे पाठवण्याआधी नाव आणि रक्कम तपासता.",
    "send-money.help.this-screen.pin":
      "इथे तुम्ही पिन टाकता. बरोबर पिन टाकताच पैसे जातात.",
    "send-money.help.this-screen.done":
      "ही शेवटची स्क्रीन आहे. तुमचा पैसे पाठवण्याचा सराव पूर्ण झाला आहे.",
    "send-money.help.name-right.check":
      `बरोबर नाव ${person["ramesh-kirana"]} आहे. स्क्रीनवर पूर्ण नाव वाचून जुळवून पहा.`,
    "send-money.help.name-right.other": `या धड्यात बरोबर नाव ${person["ramesh-kirana"]} आहे.`,
    "send-money.help.how-much": "या धड्यात रक्कम पन्नास (50) रुपये आहे.",
    "send-money.help.mistake.person":
      `काही हरकत नाही. आता ${person["ramesh-kirana"]} हे नाव दाबा.`,

    // Help: answers that only make sense in lesson 2.
    "spot-scam.help.press-now.message":
      `हा मेसेज अनोळखी नंबरवरून आहे. '${button.closeMessage}' दाबा.`,
    "spot-scam.help.press-now.page": `पिन टाकू नका. '${button.refuse}' दाबा.`,
    "spot-scam.help.press-now.rule":
      `पैसे मिळवण्यासाठी पिन लागत नाही. म्हणून '${button.no}' दाबा.`,
    "spot-scam.help.real-pin":
      "नाही, तुमचा खरा पिन इथे टाकू नका आणि कोणालाही सांगू नका. या धड्यात कोणताही पिन टाकायचा नाही.",
  }),
};
