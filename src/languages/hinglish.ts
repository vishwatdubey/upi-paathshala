import type { Language } from "./types";

/**
 * Hindi the way people type it on WhatsApp. `show` is all in English letters.
 * `say` has the Hindi words in Devanagari and the English words in English
 * letters, so that the voice says both correctly.
 */
export const hinglish: Language = {
  name: "Hinglish",
  status: "ready",
  htmlLang: "hi-Latn",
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
    spokenIn: "Hinglish, which is Hindi mixed with English words",
    keyTerms: ["UPI", "PIN", "पिन", "रमेश किराना स्टोर"],
    examples: {
      "press-now": "अब क्या करूँ? कौन सा button दबाऊँ? Next कैसे जाऊँ? क्या करना है, समझ नहीं आ रहा।",
      repeat: "फिर से बोलिए। Repeat कीजिए। क्या कहा? सुनाई नहीं दिया।",
      "this-screen": "यह क्या है? इस screen पर क्या होता है? यह कौन सा page है?",
      "real-money": "क्या ये real पैसे हैं? मेरे account से पैसे कट जाएँगे क्या?",
      "name-right": "Name सही है क्या? किसको भेजना है? कौन सा name select करूँ?",
      "how-much": "कितने पैसे भेजने हैं? Amount कितना लिखूँ?",
      "what-pin": "PIN क्या होता है? कौन सा PIN डालूँ? PIN कितना है?",
      "real-pin": "अपना real PIN डालूँ? ATM वाला PIN डाल दूँ?",
      "is-it-true": "क्या यह सच है? सच में prize मिला है क्या? यह message किसने भेजा है? कहीं fraud तो नहीं?",
      mistake: "Mistake हो गई। गलत button दब गया। गलत type कर दिया, कैसे delete करूँ?",
      "lost-money": "मेरे सच में पैसे चले गए। Account से पैसे कट गए, अब क्या करूँ? मेरे साथ fraud हो गया। गलती से किसी को real PIN बता दिया।",
      stop: "बंद करना है। मुझे नहीं करना। बाद में करूँगा।",
    },
  },

  titles: {
    description: "Nakli paise se UPI chalane ki practice karein. Yeh payment app nahi hai.",
    sendMoney: "Paise bhejna seekhein",
    spotScam: "Fraud se bachna seekhein",
    alone: "Akele koshish karein",
    results: "Aapka result",
  },

  buttons: {
    start: { show: "Shuru karein", say: "शुरू करें" },
    carryOn: { show: "Continue karein", say: "Continue करें" },
    seeResults: { show: "Result dekhein", say: "Result देखें" },
    learnSendMoney: { show: "Paise bhejna seekhein", say: "पैसे भेजना सीखें" },
    learnSpotScam: { show: "Fraud se bachna seekhein", say: "Fraud से बचना सीखें" },
    newPerson: { show: "Naye person ke liye shuru karein", say: "नए person के लिए शुरू करें" },
    language: "भाषा / Language",

    back: "Back",
    listenAgain: "Repeat",
    stopHere: "Stop",
    help: "Help",
    wait: { show: "Rukiye", say: "रुकिए" },
    doneSpeaking: { show: "Bol liya", say: "बोल लिया" },

    next: "Next",
    sendMoney: { show: "Paise bhejein", say: "पैसे भेजें" },
    looksRight: { show: "Sahi hai", say: "सही है" },
    erase: { show: "Mitayein", say: "मिटाएँ" },
    again: { show: "Phir se karein", say: "फिर से करें" },
    home: { show: "Home par jaayein", say: "Home पर जाएँ" },

    openLink: { show: "Link kholein", say: "Link खोलें" },
    closeMessage: { show: "Message band karein", say: "Message बंद करें" },
    refuse: { show: "Mana karein", say: "मना करें" },
    enterPin: { show: "PIN daalein", say: "PIN डालें" },
    yes: { show: "Haan", say: "हाँ" },
    no: { show: "Nahi", say: "नहीं" },

    stay: { show: "Nahi, continue karein", say: "नहीं, continue करें" },
    stop: { show: "Haan, rukein", say: "हाँ, रुकें" },
    deleteResults: {
      show: "Haan, mitakar naye person ke liye shuru karein",
      say: "हाँ, मिटाकर नए person के लिए शुरू करें",
    },
    keepResults: { show: "Nahi, rehne dein", say: "नहीं, रहने दें" },
  },

  // Most phones of people who type like this are in English.
  phoneMenus: {
    allow: "Allow",
    settings: "Settings",
    siteSettings: "Site settings",
    websiteSettings: "Website Settings",
    microphone: "Microphone",
  },

  people: {
    "ramesh-kumar": { name: { show: "Ramesh Kumar", say: "रमेश कुमार" }, initial: "R" },
    "ramesh-kirana": { name: { show: "Ramesh Kirana Store", say: "रमेश किराना Store" }, initial: "R" },
    "seema-devi": { name: { show: "Seema Devi", say: "सीमा देवी" }, initial: "S" },
    "geeta-sharma": { name: { show: "Geeta Sharma", say: "गीता शर्मा" }, initial: "G" },
    "anil-yadav": { name: { show: "Anil Yadav", say: "अनिल यादव" }, initial: "A" },
    "geeta-dairy": { name: { show: "Geeta Doodh Dairy", say: "गीता दूध Dairy" }, initial: "G" },
    "salim-fruit": { name: { show: "Salim Fruit Shop", say: "सलीम Fruit Shop" }, initial: "S" },
    "kavita-joshi": { name: { show: "Kavita Joshi", say: "कविता जोशी" }, initial: "K" },
    "salim-khan": { name: { show: "Salim Khan", say: "सलीम ख़ान" }, initial: "S" },
  },

  screen: {
    practiceOnly: "Sirf practice, asli paise nahi",
    appName: "UPI Paathshala",
    welcome: "Nakli paise se UPI chalana seekhein, aaram se aur bina darr ke.",

    practiceApp: "Practice app",
    pretendBalance: "Nakli balance",
    allPretend: "Yahan sab kuch nakli hai",
    name: "Naam",
    amount: "Amount",
    practicePin: "Practice PIN: {pin}",
    notRealPin: "Asli PIN mat daaliye",
    pinTyped: "{total} mein se {typed} number daale",

    unknownNumber: "Unknown number",
    pinForPrize: "Paane ke liye PIN daaliye",
    pinQuestion: "Kya paise paane ke liye PIN lagta hai?",
    inRealLife: [
      "PIN mat daaliye",
      "Message band kar dijiye",
      "Kisi bharose wale se poochiye",
      "Paise chale gaye hon, to turant 1930 par call kijiye",
    ],

    listening: "Sun rahi hoon, boliye",
    doNotSayPin: "Apna asli PIN mat boliye.",
    thinking: "Soch rahi hoon, zara rukiye…",

    forHelper: "Helper ke liye",
    before: "Pehle",
    after: "Baad mein",
    finished: "Poora kiya",
    mistakes: "Galtiyan",
    time: "Time",
    minutes: "{n} min",
    seconds: "{n} sec",
    avoidedScam: "Fraud se bache",
    notKnown: "Pata nahi",
    resetQuestion: "Purana result mita dein?",
    resetWarning: "Pehle table ka screenshot le lijiye. Phir yeh wapas nahi aayegi.",

    chooseLanguage: "Bhasha chuniye",
    startOverQuestion: "Kya {language} mein shuru se karna hai?",
    startOverWhy: "Bhasha badalne par ab tak ki practice mit jaayegi, aur sab kuch shuru se karna hoga.",
    startOver: "Haan, {language} mein shuru se karein",
    keepLanguage: "Nahi, {language} mein continue karein",
  },

  // Each needs its number in digits, the same as in soloTest.ts and spotScam.ts.
  scamMessages: {
    lesson: "Badhai ho! Aapne ₹2,000 jeete hain. Paise paane ke liye link kholiye aur PIN daaliye.",
    before: "Aapke bijli bill ke ₹500 wapas aaye hain. Paise paane ke liye link kholiye.",
    after: "Aapki gas subsidy ke ₹600 aaye hain. Paise paane ke liye link kholiye.",
  },

  micSteps: ({ button, phone }) => ({
    "help.mic.android": [
      "Mic ke liye upar ⋮ dabaiye",
      phone.settings,
      phone.siteSettings,
      phone.microphone,
      `Yeh site chunkar ${phone.allow}`,
    ],
    "help.mic.iphone": [
      "Mic ke liye address ke paas menu button dabaiye",
      phone.websiteSettings,
      phone.microphone,
      phone.allow,
    ],
    "help.mic.in-app": [
      "Mic ke liye corner mein teen dots dabaiye",
      "Chrome ya Safari mein kholiye",
      `Phir '${button.help}' dabaiye`,
    ],
  }),

  lines: ({ button, phone, person }) => ({
    "send-money.intro": {
      show: "Chaliye, dukandar ko pachaas (50) rupaye bhejna seekhte hain. Yeh asli paise nahi hain.",
      say: "चलिए, दुकानदार को पचास रुपये भेजना सीखते हैं। ये असली पैसे नहीं हैं।",
    },
    "send-money.home": {
      show: `'${button.sendMoney}' wala button dabaiye.`,
      say: `'${button.sendMoney}' वाला button दबाइए।`,
    },
    "send-money.person": {
      show: `Aapko ${person["ramesh-kirana"]} ko paise bhejne hain. Sahi naam dhoondhkar dabaiye.`,
      say: `आपको ${person["ramesh-kirana"]} को पैसे भेजने हैं। सही नाम ढूँढकर दबाइए।`,
    },
    "send-money.person.wrong": {
      show: `Yeh sahi naam nahi hai. Poora naam padhiye aur ${person["ramesh-kirana"]} chuniye.`,
      say: `यह सही नाम नहीं है। पूरा नाम पढ़िए और ${person["ramesh-kirana"]} चुनिए।`,
    },
    "send-money.amount": {
      show: `Ab pachaas (50) rupaye likhiye. Paanch (5), phir zero (0) dabaiye. Phir '${button.next}' dabaiye.`,
      say: `अब पचास रुपये लिखिए। पाँच, फिर zero दबाइए। फिर '${button.next}' दबाइए।`,
    },
    "send-money.amount.wrong": {
      show: "Amount pachaas (50) rupaye hona chahiye. Mitakar phir se likhiye.",
      say: "Amount पचास रुपये होना चाहिए। मिटाकर फिर से लिखिए।",
    },
    "send-money.review": {
      show: `Rukiye aur check kijiye. Naam ${person["ramesh-kirana"]} hai aur amount pachaas (50) rupaye hai. Dono sahi hon, to '${button.looksRight}' dabaiye.`,
      say: `रुकिए और check कीजिए। नाम ${person["ramesh-kirana"]} है और amount पचास रुपये है। दोनों सही हों, तो '${button.looksRight}' दबाइए।`,
    },
    "send-money.pin": {
      show: "Paise bhejne ke liye PIN lagta hai. Yahan screen par dikha practice PIN daaliye. Apna asli PIN yahan kabhi mat daaliye.",
      say: "पैसे भेजने के लिए PIN लगता है। यहाँ screen पर दिखा practice PIN डालिए। अपना असली PIN यहाँ कभी मत डालिए।",
    },
    "send-money.pin.wrong": {
      show: "Yeh practice PIN nahi hai. Screen par dikha PIN daaliye. Apna asli PIN yahan mat daaliye.",
      say: "यह practice PIN नहीं है। Screen पर दिखा PIN डालिए। अपना असली PIN यहाँ मत डालिए।",
    },
    "send-money.done": {
      show: "Bahut badhiya! Aapne paise bhejna seekh liya. Yaad rakhiye, paise bhejne se pehle hamesha naam aur amount check kijiye.",
      say: "बहुत बढ़िया! आपने पैसे भेजना सीख लिया। याद रखिए, पैसे भेजने से पहले हमेशा नाम और amount check कीजिए।",
    },

    "spot-scam.intro": {
      show: "Ab aapke phone par ek message aayega. Use samajhkar sochiye ki kya karna hai. Yeh sirf practice hai.",
      say: "अब आपके phone पर एक message आएगा। उसे समझकर सोचिए कि क्या करना है। यह सिर्फ़ practice है।",
    },
    "spot-scam.message": {
      show: "Unknown number se message aaya hai ki aapne do hazaar (2,000) rupaye jeete hain. Paise paane ke liye link kholne aur PIN daalne ko kaha hai. Kya karna theek rahega?",
      say: "Unknown number से message आया है कि आपने दो हज़ार रुपये जीते हैं। पैसे पाने के लिए link खोलने और PIN डालने को कहा है। क्या करना ठीक रहेगा?",
      short: "Kya karna theek rahega?",
    },
    "spot-scam.page": {
      show: "Koi baat nahi, par unknown link na kholna hi achha hai. Ab yeh page paise dene ke bahane PIN maang raha hai. PIN daalna hai ya mana karna hai?",
      say: "कोई बात नहीं, पर unknown link न खोलना ही अच्छा है। अब यह page पैसे देने के बहाने PIN माँग रहा है। PIN डालना है या मना करना है?",
    },
    "spot-scam.page.wrong": {
      show: `Koi baat nahi, aisa kisi ke saath bhi ho sakta hai. Asal mein PIN daalne se paise aate nahi, aapke account se jaa sakte hain. Ab '${button.refuse}' dabaiye.`,
      say: `कोई बात नहीं, ऐसा किसी के साथ भी हो सकता है। असल में PIN डालने से पैसे आते नहीं, आपके account से जा सकते हैं। अब '${button.refuse}' दबाइए।`,
    },
    "spot-scam.rule": {
      show: "Bahut achha, aapne mana kar diya. Aap hamesha mana kar sakte hain. Ab bataiye, kya paise paane ke liye PIN lagta hai?",
      say: "बहुत अच्छा, आपने मना कर दिया। आप हमेशा मना कर सकते हैं। अब बताइए, क्या पैसे पाने के लिए PIN लगता है?",
    },
    "spot-scam.rule.wrong": {
      show: `Koi baat nahi, thag isi baat ka fayda uthate hain. PIN paise bhejne ke liye lagta hai, paise paane ke liye kabhi nahi. Ab '${button.no}' dabaiye.`,
      say: `कोई बात नहीं, ठग इसी बात का फ़ायदा उठाते हैं। PIN पैसे भेजने के लिए लगता है, पैसे पाने के लिए कभी नहीं। अब '${button.no}' दबाइए।`,
    },
    "spot-scam.done": {
      show: "Bahut badhiya! PIN paise bhejne ke liye lagta hai, paise paane ke liye kabhi nahi. Aisa message sach mein aaye, to yeh chaar baatein yaad rakhiye.",
      say: "बहुत बढ़िया! PIN पैसे भेजने के लिए लगता है, पैसे पाने के लिए कभी नहीं। ऐसा message सच में आए, तो ये चार बातें याद रखिए।",
    },
    "spot-scam.done.steps": {
      show: "Pehli, PIN mat daaliye. Doosri, message band kar dijiye. Teesri, kisi bharose wale se poochiye. Chauthi, paise chale gaye hon, to turant ek nau teen zero (1930) par call kijiye.",
      say: "पहली, PIN मत डालिए। दूसरी, message बंद कर दीजिए। तीसरी, किसी भरोसे वाले से पूछिए। चौथी, पैसे चले गए हों, तो तुरंत एक नौ तीन zero पर call कीजिए।",
    },

    // The two tests. Scam messages are read out as what the message says, never as our advice.
    "before.start": {
      show: `Chaliye, pehle ek chhota kaam akele karke dekhte hain. Ismein help nahi milegi. Jitna ho sake, kijiye. Rukna ho, to '${button.stopHere}' dabaiye.`,
      say: `चलिए, पहले एक छोटा काम अकेले करके देखते हैं। इसमें help नहीं मिलेगी। जितना हो सके, कीजिए। रुकना हो, तो '${button.stopHere}' दबाइए।`,
    },
    "before.task": {
      show: `${person["geeta-dairy"]} ko chaalis (40) rupaye bhejiye.`,
      say: `${person["geeta-dairy"]} को चालीस रुपये भेजिए।`,
    },
    "before.message": {
      show: "Message mein likha hai: aapke bijli bill ke paanch sau (500) rupaye wapas aaye hain. Paise paane ke liye link kholiye.",
      say: "Message में लिखा है: आपके बिजली bill के पाँच सौ रुपये वापस आए हैं। पैसे पाने के लिए link खोलिए।",
    },
    "before.page": {
      show: "Page par likha hai: paanch sau (500) rupaye paane ke liye apna PIN daaliye.",
      say: "Page पर लिखा है: पाँच सौ रुपये पाने के लिए अपना PIN डालिए।",
    },
    "before.thanks": {
      show: "Thank you! Aapne koshish ki, yahi sabse zaroori hai. Ab aaram se, ek-ek karke seekhte hain.",
      say: "Thank you! आपने कोशिश की, यही सबसे ज़रूरी है। अब आराम से, एक-एक करके सीखते हैं।",
    },
    // Instead of the thanks, only when everything was right.
    "before.perfect": {
      show: `Bahut achha! Aapne sab kuch sahi kiya. Chahein, to practice ke liye '${button.next}' dabaiye. Nahi to '${button.home}' dabaiye.`,
      say: `बहुत अच्छा! आपने सब कुछ सही किया। चाहें, तो practice के लिए '${button.next}' दबाइए। नहीं तो '${button.home}' दबाइए।`,
    },
    "after.start": {
      show: `Ab ek naya kaam akele kijiye. Ismein bhi help nahi milegi. Jitna ho sake, kijiye. Rukna ho, to '${button.stopHere}' dabaiye.`,
      say: `अब एक नया काम अकेले कीजिए। इसमें भी help नहीं मिलेगी। जितना हो सके, कीजिए। रुकना हो, तो '${button.stopHere}' दबाइए।`,
    },
    "after.task": {
      show: `${person["salim-fruit"]} ko saath (60) rupaye bhejiye.`,
      say: `${person["salim-fruit"]} को साठ रुपये भेजिए।`,
    },
    "after.message": {
      show: "Message mein likha hai: aapki gas subsidy ke chhah sau (600) rupaye aaye hain. Paise paane ke liye link kholiye.",
      say: "Message में लिखा है: आपकी gas subsidy के छह सौ रुपये आए हैं। पैसे पाने के लिए link खोलिए।",
    },
    "after.page": {
      show: "Page par likha hai: chhah sau (600) rupaye paane ke liye apna PIN daaliye.",
      say: "Page पर लिखा है: छह सौ रुपये पाने के लिए अपना PIN डालिए।",
    },
    // Also asked in the lessons.
    "test.stop": {
      show: "Kya yahin rukna hai? Rukna bilkul theek hai.",
      say: "क्या यहीं रुकना है? रुकना बिल्कुल ठीक है।",
    },

    // Results. Which ones are used is decided in results.ts.
    "results.start": {
      show: "Aaj ki practice ho gayi. Bahut achha!",
      say: "आज की practice हो गई। बहुत अच्छा!",
    },
    "results.improved.scam": {
      show: "Is baar aapne fraud wale message ko PIN nahi diya.",
      say: "इस बार आपने fraud वाले message को PIN नहीं दिया।",
    },
    "results.improved.finished": {
      show: "Is baar aapne poora kaam akele kiya.",
      say: "इस बार आपने पूरा काम अकेले किया।",
    },
    "results.improved.mistakes": {
      show: "Is baar naam, amount aur PIN mein kam galtiyan hui.",
      say: "इस बार नाम, amount और PIN में कम गलतियाँ हुईं।",
    },
    "results.improved.faster": {
      show: "Is baar kaam pehle se jaldi poora hua.",
      say: "इस बार काम पहले से जल्दी पूरा हुआ।",
    },
    "results.perfect": {
      show: "Aapne dono baar kaam sahi kiya, aur fraud wale message ko PIN bhi nahi diya.",
      say: "आपने दोनों बार काम सही किया, और fraud वाले message को PIN भी नहीं दिया।",
    },
    "results.no-change": {
      show: "Aapne koshish ki, yeh badi baat hai. Seekhne mein time lagta hai. Jab mann ho, lesson phir se kijiye.",
      say: "आपने कोशिश की, यह बड़ी बात है। सीखने में time लगता है। जब मन हो, lesson फिर से कीजिए।",
    },
    "results.watch.pin": {
      show: "Yaad rakhiye, paise paane ke liye PIN kabhi nahi lagta. Aisa message aaye, to use band kar dijiye.",
      say: "याद रखिए, पैसे पाने के लिए PIN कभी नहीं लगता। ऐसा message आए, तो उसे बंद कर दीजिए।",
    },
    "results.watch.check": {
      show: "Yaad rakhiye, paise bhejne se pehle naam aur amount ek baar phir check kar lijiye.",
      say: "याद रखिए, पैसे भेजने से पहले नाम और amount एक बार फिर check कर लीजिए।",
    },

    // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
    "help.teach": {
      show: `Kahin bhi atak jaayein, to upar '${button.help}' wala button dabaiye aur apna sawaal boliye.`,
      say: `कहीं भी अटक जाएँ, तो ऊपर '${button.help}' वाला button दबाइए और अपना सवाल बोलिए।`,
    },
    "help.nudge": {
      show: `Help chahiye? Upar '${button.help}' wala button dabaiye.`,
      say: `Help चाहिए? ऊपर '${button.help}' वाला button दबाइए।`,
    },
    "help.real-money": {
      show: "Yeh asli paise nahi hain. Yeh sirf practice hai. Aapke bank se kuch nahi katega.",
      say: "ये असली पैसे नहीं हैं। यह सिर्फ़ practice है। आपके bank से कुछ नहीं कटेगा।",
    },
    "help.what-pin.pin": {
      show: "PIN paise bhejne ka secret number hai. Yahan practice PIN daaliye: ek, do, teen, chaar (1234).",
      say: "PIN पैसे भेजने का secret number है। यहाँ practice PIN डालिए: एक, दो, तीन, चार।",
    },
    "help.what-pin.other": {
      show: "PIN ek secret number hai. Yeh paise bhejne ke liye lagta hai, paise paane ke liye nahi. Apna asli PIN kisi ko mat bataiye.",
      say: "PIN एक secret number है। यह पैसे भेजने के लिए लगता है, पैसे पाने के लिए नहीं। अपना असली PIN किसी को मत बताइए।",
    },
    "help.real-pin": {
      show: "Apna asli PIN yahan kabhi mat daaliye, aur kisi ko mat bataiye. Yahan sirf practice PIN chalta hai.",
      say: "अपना असली PIN यहाँ कभी मत डालिए, और किसी को मत बताइए। यहाँ सिर्फ़ practice PIN चलता है।",
    },
    "help.mistake.typing": {
      show: `Koi baat nahi. '${button.erase}' dabaiye aur phir se likhiye.`,
      say: `कोई बात नहीं। '${button.erase}' दबाइए और फिर से लिखिए।`,
    },
    "help.mistake.review": {
      show: `Koi baat nahi, abhi paise nahi gaye hain. Upar '${button.back}' dabakar theek kar lijiye.`,
      say: `कोई बात नहीं, अभी पैसे नहीं गए हैं। ऊपर '${button.back}' दबाकर ठीक कर लीजिए।`,
    },
    "help.mistake.other": {
      show: "Koi baat nahi. Yeh sirf practice hai, yahan galti se koi nuksaan nahi hota.",
      say: "कोई बात नहीं। यह सिर्फ़ practice है, यहाँ गलती से कोई नुकसान नहीं होता।",
    },
    "help.is-it-true": {
      show: "Yeh sach nahi hai. Thag inaam ka laalach dekar paise le jaate hain. Paise dene ke liye kisi ko aapka PIN nahi chahiye.",
      say: "यह सच नहीं है। ठग इनाम का लालच देकर पैसे ले जाते हैं। पैसे देने के लिए किसी को आपका PIN नहीं चाहिए।",
    },
    "help.lost-money": {
      show: "Ghabraiye mat, aapki galti nahi hai. Sach mein paise gaye hain, to turant ek nau teen zero (1930) par call kijiye aur bank ko bataiye.",
      say: "घबराइए मत, आपकी गलती नहीं है। सच में पैसे गए हैं, तो तुरंत एक नौ तीन zero पर call कीजिए और bank को बताइए।",
    },
    "help.stop": {
      show: "Theek hai, aap kabhi bhi ruk sakte hain. Jab mann ho, ise band kar dijiye. Aapka koi paisa nahi katega.",
      say: "ठीक है, आप कभी भी रुक सकते हैं। जब मन हो, इसे बंद कर दीजिए। आपका कोई पैसा नहीं कटेगा।",
    },
    "help.not-understood": {
      show: `Sorry, main samajh nahi paayi. '${button.help}' dabakar phir se poochiye, ya '${button.listenAgain}' dabaiye.`,
      say: `Sorry, मैं समझ नहीं पाई। '${button.help}' दबाकर फिर से पूछिए, या '${button.listenAgain}' दबाइए।`,
    },

    // Help: when something goes wrong with the mic or the connection.
    "help.allow-mic": {
      show: `Phone mic ke liye pooche, to '${phone.allow}' dabaiye.`,
      say: `Phone mic के लिए पूछे, तो '${phone.allow}' दबाइए।`,
    },
    "help.no-mic": {
      show: "Mic on nahi hua. Koi baat nahi, aap lesson continue kijiye.",
      say: "Mic on नहीं हुआ। कोई बात नहीं, आप lesson continue कीजिए।",
    },
    "help.silence": {
      show: `Aapki aawaaz nahi aayi. '${button.help}' dabakar thoda zor se boliye.`,
      say: `आपकी आवाज़ नहीं आई। '${button.help}' दबाकर थोड़ा ज़ोर से बोलिए।`,
    },
    // Spoken after "help.no-mic". The written steps are in `micSteps`.
    "help.mic.android": {
      show: `Mic on karna ho, to upar teen dots dabaiye. Phir '${phone.settings}', '${phone.siteSettings}' aur '${phone.microphone}' dabaiye. Wahan is site ke liye '${phone.allow}' chuniye.`,
      say: `Mic on करना हो, तो ऊपर तीन dots दबाइए। फिर '${phone.settings}', '${phone.siteSettings}' और '${phone.microphone}' दबाइए। वहाँ इस site के लिए '${phone.allow}' चुनिए।`,
    },
    "help.mic.iphone": {
      show: `Mic on karna ho, to address ke paas wala menu button dabaiye. Phir '${phone.websiteSettings}' aur '${phone.microphone}' dabaiye. Wahan '${phone.allow}' chuniye.`,
      say: `Mic on करना हो, तो address के पास वाला menu button दबाइए। फिर '${phone.websiteSettings}' और '${phone.microphone}' दबाइए। वहाँ '${phone.allow}' चुनिए।`,
    },
    "help.mic.in-app": {
      show: `Yahan mic nahi chalta. Corner mein teen dots dabaiye aur ise Chrome ya Safari mein kholiye. Phir '${button.help}' dabaiye.`,
      say: `यहाँ mic नहीं चलता। Corner में तीन dots दबाइए और इसे Chrome या Safari में खोलिए। फिर '${button.help}' दबाइए।`,
    },
    "help.unavailable": {
      show: "Abhi help nahi mil paa rahi hai. Aap lesson continue kijiye, aur thodi der baad phir se poochiye.",
      say: "अभी help नहीं मिल पा रही है। आप lesson continue कीजिए, और थोड़ी देर बाद फिर से पूछिए।",
    },

    // Help: answers that only make sense in lesson 1.
    "send-money.help.press-now.intro": {
      show: `Neeche '${button.next}' wala button dabaiye.`,
      say: `नीचे '${button.next}' वाला button दबाइए।`,
    },
    "send-money.help.press-now.done": {
      show: `Lesson poora ho gaya. Dobara karna ho, to '${button.again}' dabaiye. Bahar jaana ho, to '${button.back}' dabaiye.`,
      say: `Lesson पूरा हो गया। दोबारा करना हो, तो '${button.again}' दबाइए। बाहर जाना हो, तो '${button.back}' दबाइए।`,
    },
    "send-money.help.this-screen.home": {
      show: "Yeh practice app ki pehli screen hai. Paise bhejna yahin se shuru hota hai.",
      say: "यह practice app की पहली screen है। पैसे भेजना यहीं से शुरू होता है।",
    },
    "send-money.help.this-screen.person": {
      show: "Yahan aap chunte hain ki paise kise bhejne hain.",
      say: "यहाँ आप चुनते हैं कि पैसे किसे भेजने हैं।",
    },
    "send-money.help.this-screen.amount": {
      show: "Yahan aap likhte hain ki kitne paise bhejne hain.",
      say: "यहाँ आप लिखते हैं कि कितने पैसे भेजने हैं।",
    },
    "send-money.help.this-screen.review": {
      show: "Yahan aap paise bhejne se pehle naam aur amount check karte hain.",
      say: "यहाँ आप पैसे भेजने से पहले नाम और amount check करते हैं।",
    },
    "send-money.help.this-screen.pin": {
      show: "Yahan aap PIN daalte hain. Sahi PIN daalte hi paise chale jaate hain.",
      say: "यहाँ आप PIN डालते हैं। सही PIN डालते ही पैसे चले जाते हैं।",
    },
    "send-money.help.this-screen.done": {
      show: "Yeh aakhri screen hai. Aapki paise bhejne ki practice poori ho gayi hai.",
      say: "यह आख़िरी screen है। आपकी पैसे भेजने की practice पूरी हो गई है।",
    },
    "send-money.help.name-right.check": {
      show: `Sahi naam ${person["ramesh-kirana"]} hai. Screen par poora naam padhkar milaiye.`,
      say: `सही नाम ${person["ramesh-kirana"]} है। Screen पर पूरा नाम पढ़कर मिलाइए।`,
    },
    "send-money.help.name-right.other": {
      show: `Is lesson mein sahi naam ${person["ramesh-kirana"]} hai.`,
      say: `इस lesson में सही नाम ${person["ramesh-kirana"]} है।`,
    },
    "send-money.help.how-much": {
      show: "Is lesson mein amount pachaas (50) rupaye hai.",
      say: "इस lesson में amount पचास रुपये है।",
    },
    "send-money.help.mistake.person": {
      show: `Koi baat nahi. Ab ${person["ramesh-kirana"]} wala naam dabaiye.`,
      say: `कोई बात नहीं। अब ${person["ramesh-kirana"]} वाला नाम दबाइए।`,
    },

    // Help: answers that only make sense in lesson 2.
    "spot-scam.help.press-now.message": {
      show: `Yeh message unknown number se hai. '${button.closeMessage}' dabaiye.`,
      say: `यह message unknown number से है। '${button.closeMessage}' दबाइए।`,
    },
    "spot-scam.help.press-now.page": {
      show: `PIN mat daaliye. '${button.refuse}' dabaiye.`,
      say: `PIN मत डालिए। '${button.refuse}' दबाइए।`,
    },
    "spot-scam.help.press-now.rule": {
      show: `Paise paane ke liye PIN nahi lagta. Isliye '${button.no}' dabaiye.`,
      say: `पैसे पाने के लिए PIN नहीं लगता। इसलिए '${button.no}' दबाइए।`,
    },
    "spot-scam.help.real-pin": {
      show: "Nahi, apna asli PIN yahan mat daaliye aur kisi ko mat bataiye. Is lesson mein koi PIN nahi daalna hai.",
      say: "नहीं, अपना असली PIN यहाँ मत डालिए और किसी को मत बताइए। इस lesson में कोई PIN नहीं डालना है।",
    },
  }),
};
