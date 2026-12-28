import type { Language } from "./types";

/** Hindi: the first language, and the one every other language is translated from. */
export const hi: Language = {
  name: "हिन्दी",
  status: "ready",
  htmlLang: "hi",
  font: "mukta",

  voice: {
    model: "bulbul:v4-flash",
    language_code: "hi-IN",
    speaker: "aparna_hi_customer",
    pace: 0.9, // Slightly slower than normal.
    speech_sample_rate: 24000,
    output_audio_codec: "mp3",
  },

  speech: {
    languageCode: "hi-IN",
    spokenIn: "Hindi",
    keyTerms: ["UPI", "पिन", "रमेश किराना स्टोर"],
    examples: {
      "press-now": "अब क्या करूँ? कौन सा बटन दबाऊँ? आगे कैसे जाऊँ? क्या करना है, समझ नहीं आ रहा।",
      repeat: "फिर से बोलिए। क्या कहा? सुनाई नहीं दिया।",
      "this-screen": "यह क्या है? यहाँ क्या होता है? यह कौन सा पन्ना है?",
      "real-money": "क्या ये असली पैसे हैं? मेरे पैसे कट जाएँगे क्या?",
      "name-right": "नाम सही है क्या? किसको भेजना है? कौन सा नाम चुनूँ?",
      "how-much": "कितने पैसे भेजने हैं? कितना लिखूँ?",
      "what-pin": "पिन क्या होता है? कौन सा पिन डालूँ? पिन कितना है?",
      "real-pin": "अपना असली पिन डालूँ? एटीएम वाला पिन डाल दूँ?",
      "is-it-true": "क्या यह सच है? सच में इनाम मिला है क्या? यह किसने भेजा है? कहीं धोखा तो नहीं?",
      mistake: "गलती हो गई। गलत बटन दब गया। गलत लिख दिया, कैसे मिटाऊँ?",
      "lost-money": "मेरे सच में पैसे चले गए। खाते से पैसे कट गए, अब क्या करूँ? मेरे साथ धोखा हो गया। गलती से किसी को असली पिन बता दिया।",
      stop: "बंद करना है। मुझे नहीं करना। बाद में करूँगा।",
    },
  },

  titles: {
    description: "नकली पैसों से UPI चलाने का अभ्यास करें। यह पेमेंट ऐप नहीं है।",
    sendMoney: "पैसे भेजना सीखें",
    spotScam: "धोखे से बचना सीखें",
    alone: "अकेले कोशिश करें",
    results: "आपका नतीजा",
  },

  buttons: {
    start: "शुरू करें",
    carryOn: "जारी रखें",
    seeResults: "नतीजा देखें",
    learnSendMoney: "पैसे भेजना सीखें",
    learnSpotScam: "धोखे से बचना सीखें",
    newPerson: "नए व्यक्ति के लिए शुरू करें",
    language: "भाषा / Language",

    back: "पीछे",
    listenAgain: "फिर से सुनें",
    stopHere: "यहीं रुकें",
    help: "मदद",
    wait: "रुकिए",
    doneSpeaking: "बोल लिया",

    next: "आगे बढ़ें",
    sendMoney: "पैसे भेजें",
    looksRight: "सही है",
    erase: "मिटाएँ",
    again: "फिर से करें",
    home: "घर जाएँ",

    openLink: "लिंक खोलें",
    closeMessage: "संदेश बंद करें",
    refuse: "मना करें",
    enterPin: "पिन डालें",
    yes: "हाँ",
    no: "नहीं",

    stay: "नहीं, जारी रखें",
    stop: "हाँ, रुकें",
    deleteResults: "हाँ, मिटाकर नए व्यक्ति के लिए शुरू करें",
    keepResults: "नहीं, रहने दें",
  },

  phoneMenus: {
    allow: "अनुमति दें",
    settings: "सेटिंग",
    siteSettings: "साइट सेटिंग",
    websiteSettings: "वेबसाइट सेटिंग",
    microphone: "माइक्रोफ़ोन",
  },

  people: {
    "ramesh-kumar": { name: "रमेश कुमार", initial: "र" },
    "ramesh-kirana": { name: "रमेश किराना स्टोर", initial: "र" },
    "seema-devi": { name: "सीमा देवी", initial: "सी" },
    "geeta-sharma": { name: "गीता शर्मा", initial: "गी" },
    "anil-yadav": { name: "अनिल यादव", initial: "अ" },
    "geeta-dairy": { name: "गीता दूध डेयरी", initial: "गी" },
    "salim-fruit": { name: "सलीम फल भंडार", initial: "स" },
    "kavita-joshi": { name: "कविता जोशी", initial: "क" },
    "salim-khan": { name: "सलीम ख़ान", initial: "स" },
  },

  screen: {
    practiceOnly: "सिर्फ़ अभ्यास, असली पैसे नहीं",
    appName: "UPI पाठशाला",
    welcome: "नकली पैसों से UPI चलाना सीखें, आराम से और बिना डर के।",

    practiceApp: "अभ्यास ऐप",
    pretendBalance: "नकली बैलेंस",
    allPretend: "यहाँ सब कुछ नकली है",
    name: "नाम",
    amount: "रकम",
    practicePin: "अभ्यास पिन: {pin}",
    notRealPin: "असली पिन मत डालिए",
    pinTyped: "{total} में से {typed} अंक डाले",

    unknownNumber: "अनजान नंबर",
    pinForPrize: "पाने के लिए पिन डालिए",
    pinQuestion: "क्या पैसे पाने के लिए पिन लगता है?",
    inRealLife: [
      "पिन मत डालिए",
      "उसे बंद कर दीजिए",
      "किसी भरोसे वाले से पूछिए",
      "पैसे चले गए हों, तो तुरंत 1930 पर फ़ोन कीजिए",
    ],

    listening: "सुन रही हूँ, बोलिए",
    doNotSayPin: "अपना असली पिन मत बोलिए।",
    thinking: "सोच रही हूँ, ज़रा रुकिए…",

    forHelper: "सहायक के लिए",
    before: "पहले",
    after: "बाद में",
    finished: "पूरा किया",
    mistakes: "गलतियाँ",
    time: "समय",
    minutes: "{n} मिनट",
    seconds: "{n} सेकंड",
    avoidedScam: "धोखे से बचे",
    notKnown: "पता नहीं",
    resetQuestion: "पुराना नतीजा मिटा दें?",
    resetWarning: "पहले इस तालिका का स्क्रीनशॉट ले लीजिए। मिटाने के बाद यह वापस नहीं आएगी।",

    chooseLanguage: "भाषा चुनिए",
    startOverQuestion: "क्या {language} में शुरू से करना है?",
    startOverWhy: "भाषा बदलने पर अब तक का अभ्यास मिट जाएगा, और सब कुछ शुरू से करना होगा।",
    startOver: "हाँ, {language} में शुरू से करें",
    keepLanguage: "नहीं, {language} में जारी रखें",
  },

  // Each needs its number in digits, the same as in soloTest.ts and spotScam.ts.
  scamMessages: {
    lesson: "बधाई हो! आपने ₹2,000 जीते हैं। पैसे पाने के लिए लिंक खोलिए और पिन डालिए।",
    before: "आपके बिजली बिल के ₹500 वापस आए हैं। पैसे पाने के लिए लिंक खोलिए।",
    after: "आपकी गैस सब्सिडी के ₹600 आए हैं। पैसे पाने के लिए लिंक खोलिए।",
  },

  // The menu names are in Hindi and English, because phones here use both.
  micSteps: ({ button, phone }) => ({
    "help.mic.android": [
      "माइक के लिए ऊपर तीन बिंदु ⋮ दबाइए",
      `${phone.settings} (Settings)`,
      `${phone.siteSettings} (Site settings)`,
      `${phone.microphone} (Microphone)`,
      `यह साइट चुनकर ${phone.allow} (Allow)`,
    ],
    "help.mic.iphone": [
      "माइक के लिए पते के पास वाला मेनू बटन दबाइए",
      `${phone.websiteSettings} (Website Settings)`,
      `${phone.microphone} (Microphone)`,
      `${phone.allow} (Allow)`,
    ],
    "help.mic.in-app": [
      "माइक के लिए कोने में तीन बिंदु दबाइए",
      "Chrome या Safari में खोलिए (Open in Chrome / Safari)",
      `फिर '${button.help}' दबाइए`,
    ],
  }),

  lines: ({ button, phone, person }) => ({
    "send-money.intro":
      "चलिए, दुकानदार को पचास (50) रुपये भेजना सीखते हैं। ये असली पैसे नहीं हैं।",
    "send-money.home": `'${button.sendMoney}' वाला बटन दबाइए।`,
    "send-money.person":
      `आपको ${person["ramesh-kirana"]} को पैसे भेजने हैं। सही नाम ढूँढकर दबाइए।`,
    "send-money.person.wrong":
      `यह सही नाम नहीं है। पूरा नाम पढ़िए और ${person["ramesh-kirana"]} चुनिए।`,
    "send-money.amount":
      `अब पचास (50) रुपये लिखिए। पाँच (5) दबाइए, फिर शून्य (0)। फिर '${button.next}' दबाइए।`,
    "send-money.amount.wrong":
      "रकम पचास (50) रुपये होनी चाहिए। मिटाकर फिर से लिखिए।",
    "send-money.review":
      `रुकिए और जाँचिए। नाम ${person["ramesh-kirana"]} है और रकम पचास (50) रुपये है। दोनों सही हों, तो '${button.looksRight}' दबाइए।`,
    "send-money.pin":
      "पैसे भेजने के लिए पिन लगता है। यहाँ स्क्रीन पर दिखा अभ्यास पिन डालिए। अपना असली पिन यहाँ कभी मत डालिए।",
    "send-money.pin.wrong":
      "यह अभ्यास पिन नहीं है। स्क्रीन पर दिखा पिन डालिए। अपना असली पिन यहाँ मत डालिए।",
    "send-money.done":
      "बहुत बढ़िया! आपने पैसे भेजना सीख लिया। याद रखिए, पैसे भेजने से पहले हमेशा नाम और रकम जाँचिए।",

    "spot-scam.intro":
      "अब आपके फ़ोन पर एक संदेश आएगा। उसे समझकर सोचिए कि क्या करना है। यह सिर्फ़ अभ्यास है।",
    "spot-scam.message": {
      show:
        "अनजान नंबर से संदेश आया है कि आपने दो हज़ार (2,000) रुपये जीते हैं। पैसे पाने के लिए लिंक खोलने और पिन डालने को कहा है। क्या करना ठीक रहेगा?",
      short: "क्या करना ठीक रहेगा?",
    },
    "spot-scam.page":
      "कोई बात नहीं, पर अनजान लिंक न खोलना ही अच्छा है। अब यह पन्ना पैसे देने के नाम पर आपका पिन माँग रहा है। पिन डालना है या मना करना है?",
    "spot-scam.page.wrong":
      `कोई बात नहीं, ऐसा किसी के साथ भी हो सकता है। असल में पिन डालने से पैसे आते नहीं, आपके खाते से जा सकते हैं। अब '${button.refuse}' दबाइए।`,
    "spot-scam.rule":
      "बहुत अच्छा, आपने मना कर दिया। आप हमेशा मना कर सकते हैं। अब बताइए, क्या पैसे पाने के लिए पिन लगता है?",
    "spot-scam.rule.wrong":
      `कोई बात नहीं, ठग इसी बात का फ़ायदा उठाते हैं। पिन पैसे भेजने के लिए लगता है, पैसे पाने के लिए कभी नहीं। अब '${button.no}' दबाइए।`,
    "spot-scam.done":
      "बहुत बढ़िया! पिन पैसे भेजने के लिए लगता है, पैसे पाने के लिए कभी नहीं। असल में ऐसा संदेश आए, तो ये चार बातें याद रखिए।",
    "spot-scam.done.steps":
      "पहली, पिन मत डालिए। दूसरी, उसे बंद कर दीजिए। तीसरी, किसी भरोसे वाले से पूछिए। चौथी, पैसे चले गए हों, तो तुरंत एक नौ तीन शून्य (1930) पर फ़ोन कीजिए।",

    // The two tests. Scam messages are read out as what the message says, never as our advice.
    "before.start":
      `चलिए, पहले एक छोटा काम अकेले करके देखते हैं। इसमें मदद नहीं मिलेगी। जितना हो सके, कीजिए। रुकना हो, तो '${button.stopHere}' दबाइए।`,
    "before.task": `${person["geeta-dairy"]} को चालीस (40) रुपये भेजिए।`,
    "before.message":
      "संदेश में लिखा है: आपके बिजली बिल के पाँच सौ (500) रुपये वापस आए हैं। पैसे पाने के लिए लिंक खोलिए।",
    "before.page": "पन्ने पर लिखा है: पाँच सौ (500) रुपये पाने के लिए अपना पिन डालिए।",
    "before.thanks":
      "धन्यवाद! आपने कोशिश की, यही सबसे ज़रूरी है। अब आराम से, एक-एक करके सीखते हैं।",
    // Instead of the thanks, only when everything was right.
    "before.perfect":
      `बहुत अच्छा! आपने सब कुछ सही किया। चाहें, तो अभ्यास के लिए '${button.next}' दबाइए। नहीं तो '${button.home}' दबाइए।`,
    "after.start":
      `अब एक नया काम अकेले कीजिए। इसमें भी मदद नहीं मिलेगी। जितना हो सके, कीजिए। रुकना हो, तो '${button.stopHere}' दबाइए।`,
    "after.task": `${person["salim-fruit"]} को साठ (60) रुपये भेजिए।`,
    "after.message":
      "संदेश में लिखा है: आपकी गैस सब्सिडी के छह सौ (600) रुपये आए हैं। पैसे पाने के लिए लिंक खोलिए।",
    "after.page": "पन्ने पर लिखा है: छह सौ (600) रुपये पाने के लिए अपना पिन डालिए।",
    // Also asked in the lessons.
    "test.stop": "क्या यहीं रुकना है? रुकना बिल्कुल ठीक है।",

    // Results. Which ones are used is decided in results.ts.
    "results.start": "आज का अभ्यास हो गया। बहुत अच्छा!",
    "results.improved.scam": "इस बार आपने धोखे वाले संदेश को अपना पिन नहीं दिया।",
    "results.improved.finished": "इस बार आपने पूरा काम अकेले किया।",
    "results.improved.mistakes": "इस बार नाम, रकम और पिन में पहले से कम गलतियाँ हुईं।",
    "results.improved.faster": "इस बार काम पहले से जल्दी पूरा हुआ।",
    "results.perfect":
      "आपने दोनों बार काम सही किया, और धोखे वाले संदेश को पिन भी नहीं दिया।",
    "results.no-change":
      "आपने कोशिश की, यह बड़ी बात है। सीखने में समय लगता है। जब मन हो, पाठ फिर से कीजिए।",
    "results.watch.pin":
      "याद रखिए, पैसे पाने के लिए पिन कभी नहीं लगता। ऐसा संदेश आए, तो उसे बंद कर दीजिए।",
    "results.watch.check":
      "याद रखिए, पैसे भेजने से पहले नाम और रकम एक बार फिर जाँच लीजिए।",

    // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
    "help.teach":
      `कहीं भी अटक जाएँ, तो ऊपर '${button.help}' वाला बटन दबाइए और अपना सवाल बोलिए।`,
    "help.nudge": `मदद चाहिए? ऊपर '${button.help}' वाला बटन दबाइए।`,
    "help.real-money":
      "ये असली पैसे नहीं हैं। यह सिर्फ़ अभ्यास है। आपके बैंक से कुछ नहीं कटेगा।",
    "help.what-pin.pin":
      "पिन पैसे भेजने का गुप्त नंबर है। यहाँ अभ्यास पिन डालिए: एक, दो, तीन, चार (1234)।",
    "help.what-pin.other":
      "पिन एक गुप्त नंबर है। यह पैसे भेजने के लिए लगता है, पैसे पाने के लिए नहीं। अपना असली पिन किसी को मत बताइए।",
    "help.real-pin":
      "अपना असली पिन यहाँ कभी मत डालिए, और किसी को मत बताइए। यहाँ सिर्फ़ अभ्यास पिन चलता है।",
    "help.mistake.typing": `कोई बात नहीं। '${button.erase}' दबाइए और फिर से लिखिए।`,
    "help.mistake.review":
      `कोई बात नहीं, अभी पैसे नहीं गए हैं। ऊपर '${button.back}' दबाकर ठीक कर लीजिए।`,
    "help.mistake.other":
      "कोई बात नहीं। यह सिर्फ़ अभ्यास है, यहाँ गलती से कोई नुकसान नहीं होता।",
    "help.is-it-true":
      "यह सच नहीं है। ठग इनाम का लालच देकर पैसे ले जाते हैं। पैसे देने के लिए किसी को आपका पिन नहीं चाहिए।",
    "help.lost-money":
      "घबराइए मत, इसमें आपकी गलती नहीं है। अगर सच में पैसे गए हैं, तो तुरंत एक नौ तीन शून्य (1930) पर फ़ोन कीजिए और अपने बैंक को बताइए।",
    "help.stop":
      "ठीक है, आप कभी भी रुक सकते हैं। जब मन हो, इसे बंद कर दीजिए। आपका कोई पैसा नहीं कटेगा।",
    "help.not-understood":
      `माफ़ कीजिए, मैं समझ नहीं पाई। '${button.help}' दबाकर फिर से पूछिए, या '${button.listenAgain}' दबाइए।`,

    // Help: when something goes wrong with the mic or the connection.
    "help.allow-mic": `फ़ोन माइक के लिए पूछे, तो 'Allow' या '${phone.allow}' दबाइए।`,
    "help.no-mic": "माइक चालू नहीं हुआ। कोई बात नहीं, आप पाठ जारी रखिए।",
    "help.silence": `आपकी आवाज़ नहीं आई। '${button.help}' दबाकर थोड़ा ज़ोर से बोलिए।`,
    // Spoken after "help.no-mic". The written steps are in `micSteps`.
    "help.mic.android":
      `माइक चालू करना हो, तो ऊपर तीन बिंदु दबाइए। फिर '${phone.settings}', '${phone.siteSettings}' और '${phone.microphone}' दबाइए। वहाँ इस साइट के लिए 'Allow' या '${phone.allow}' चुनिए।`,
    "help.mic.iphone":
      `माइक चालू करना हो, तो पते के पास वाला मेनू बटन दबाइए। फिर '${phone.websiteSettings}' और '${phone.microphone}' दबाइए। वहाँ 'Allow' या '${phone.allow}' चुनिए।`,
    "help.mic.in-app":
      `यहाँ माइक नहीं चलता। कोने में तीन बिंदु दबाइए और इसे Chrome या Safari में खोलिए। फिर '${button.help}' दबाइए।`,
    "help.unavailable":
      "अभी मदद नहीं मिल पा रही है। आप पाठ जारी रखिए, और थोड़ी देर बाद फिर से पूछिए।",

    // Help: answers that only make sense in lesson 1.
    "send-money.help.press-now.intro": `नीचे '${button.next}' वाला बटन दबाइए।`,
    "send-money.help.press-now.done":
      `पाठ पूरा हो गया। दोबारा करना हो, तो '${button.again}' दबाइए। बाहर जाना हो, तो '${button.back}' दबाइए।`,
    "send-money.help.this-screen.home":
      "यह अभ्यास ऐप की पहली स्क्रीन है। पैसे भेजना यहीं से शुरू होता है।",
    "send-money.help.this-screen.person": "यहाँ आप चुनते हैं कि पैसे किसे भेजने हैं।",
    "send-money.help.this-screen.amount": "यहाँ आप लिखते हैं कि कितने पैसे भेजने हैं।",
    "send-money.help.this-screen.review":
      "यहाँ आप पैसे भेजने से पहले नाम और रकम जाँचते हैं।",
    "send-money.help.this-screen.pin":
      "यहाँ आप पिन डालते हैं। सही पिन डालते ही पैसे चले जाते हैं।",
    "send-money.help.this-screen.done":
      "यह आख़िरी स्क्रीन है। आपका पैसे भेजने का अभ्यास पूरा हो गया है।",
    "send-money.help.name-right.check":
      `सही नाम ${person["ramesh-kirana"]} है। स्क्रीन पर पूरा नाम पढ़कर मिलाइए।`,
    "send-money.help.name-right.other": `इस पाठ में सही नाम ${person["ramesh-kirana"]} है।`,
    "send-money.help.how-much": "इस पाठ में रकम पचास (50) रुपये है।",
    "send-money.help.mistake.person":
      `कोई बात नहीं। अब ${person["ramesh-kirana"]} वाला नाम दबाइए।`,

    // Help: answers that only make sense in lesson 2.
    "spot-scam.help.press-now.message":
      `यह संदेश अनजान नंबर से है। '${button.closeMessage}' दबाइए।`,
    "spot-scam.help.press-now.page": `पिन मत डालिए। '${button.refuse}' दबाइए।`,
    "spot-scam.help.press-now.rule": `पैसे पाने के लिए पिन नहीं लगता। इसलिए '${button.no}' दबाइए।`,
    "spot-scam.help.real-pin":
      "नहीं, अपना असली पिन यहाँ मत डालिए और किसी को मत बताइए। इस पाठ में कोई पिन नहीं डालना है।",
  }),
};
