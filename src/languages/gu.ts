import type { Language } from "./types";

/**
 * Simple spoken Gujarati, with the polite "તમે". "Real" is always અસલી: સાચો
 * also means "correct", so "સાચો પિન" could be taken for the right PIN to type.
 */
export const gu: Language = {
  name: "ગુજરાતી",
  status: "draft",
  htmlLang: "gu",
  font: "muktaVaani",

  voice: {
    model: "bulbul:v4-flash",
    language_code: "gu-IN",
    speaker: "pooja_gu_conversational",
    pace: 0.9, // Slightly slower than normal.
    speech_sample_rate: 24000,
    output_audio_codec: "mp3",
  },

  speech: {
    languageCode: "gu-IN",
    spokenIn: "Gujarati",
    keyTerms: ["UPI", "પિન", "રમેશ કરિયાણા સ્ટોર"],
    examples: {
      "press-now": "હવે શું કરું? કયું બટન દબાવું? આગળ કેવી રીતે જાઉં? શું કરવું તે સમજાતું નથી.",
      repeat: "ફરી બોલો. શું કહ્યું? સંભળાયું નહીં.",
      "this-screen": "આ શું છે? અહીં શું થાય છે? આ કયું પેજ છે?",
      "real-money": "શું આ અસલી પૈસા છે? મારા પૈસા કપાઈ જશે?",
      "name-right": "નામ સાચું છે? કોને મોકલવાના છે? કયું નામ પસંદ કરું?",
      "how-much": "કેટલા પૈસા મોકલવાના છે? કેટલું લખું?",
      "what-pin": "પિન એટલે શું? કયો પિન નાખું? પિન કેટલો છે?",
      "real-pin": "મારો અસલી પિન નાખું? એટીએમવાળો પિન નાખી દઉં?",
      "is-it-true": "શું આ સાચું છે? ખરેખર ઇનામ લાગ્યું છે? આ કોણે મોકલ્યું છે? ક્યાંક છેતરપિંડી તો નથી ને?",
      mistake: "ભૂલ થઈ ગઈ. ખોટું બટન દબાઈ ગયું. ખોટું લખાઈ ગયું, કેવી રીતે ભૂંસું?",
      "lost-money": "મારા ખરેખર પૈસા જતા રહ્યા. ખાતામાંથી પૈસા કપાઈ ગયા, હવે શું કરું? મારી સાથે છેતરપિંડી થઈ ગઈ. ભૂલથી કોઈને અસલી પિન કહી દીધો.",
      stop: "બંધ કરવું છે. મારે નથી કરવું. પછી કરીશ.",
    },
  },

  titles: {
    description: "નકલી પૈસાથી UPI ચલાવવાની પ્રેક્ટિસ કરો. આ પેમેન્ટ એપ નથી.",
    sendMoney: "પૈસા મોકલતાં શીખો",
    spotScam: "છેતરપિંડીથી બચતાં શીખો",
    alone: "જાતે પ્રયત્ન કરો",
    results: "તમારું પરિણામ",
  },

  buttons: {
    start: "શરૂ કરો",
    carryOn: "ચાલુ રાખો",
    seeResults: "પરિણામ જુઓ",
    learnSendMoney: "પૈસા મોકલતાં શીખો",
    learnSpotScam: "છેતરપિંડીથી બચતાં શીખો",
    newPerson: "નવી વ્યક્તિ માટે શરૂ કરો",
    language: "ભાષા / Language",

    back: "પાછળ",
    listenAgain: "ફરી સાંભળો",
    stopHere: "અહીં અટકો",
    help: "મદદ",
    wait: "થોભો",
    doneSpeaking: "બોલી લીધું",

    next: "આગળ વધો",
    sendMoney: "પૈસા મોકલો",
    looksRight: "બરાબર છે",
    erase: "ભૂંસો",
    again: "ફરી કરો",
    home: "મુખ્ય પેજ પર જાઓ",

    openLink: "લિંક ખોલો",
    closeMessage: "મેસેજ બંધ કરો",
    refuse: "ના પાડો",
    enterPin: "પિન નાખો",
    yes: "હા",
    no: "ના",

    stay: "ના, ચાલુ રાખો",
    stop: "હા, અટકો",
    deleteResults: "હા, ભૂંસીને નવી વ્યક્તિ માટે શરૂ કરો",
    keepResults: "ના, રહેવા દો",
  },

  // As Chrome writes them in Gujarati.
  phoneMenus: {
    allow: "મંજૂરી આપો",
    settings: "સેટિંગ",
    siteSettings: "સાઇટ સેટિંગ",
    websiteSettings: "વેબસાઇટ સેટિંગ",
    microphone: "માઇક્રોફોન",
  },

  people: {
    "ramesh-kumar": { name: "રમેશ કુમાર", initial: "ર" },
    "ramesh-kirana": { name: "રમેશ કરિયાણા સ્ટોર", initial: "ર" },
    "seema-devi": { name: "સીમા દેવી", initial: "સી" },
    "geeta-sharma": { name: "ગીતા શર્મા", initial: "ગી" },
    "anil-yadav": { name: "અનિલ યાદવ", initial: "અ" },
    "geeta-dairy": { name: "ગીતા દૂધ ડેરી", initial: "ગી" },
    "salim-fruit": { name: "સલીમ ફળ ભંડાર", initial: "સ" },
    "kavita-joshi": { name: "કવિતા જોશી", initial: "ક" },
    "salim-khan": { name: "સલીમ ખાન", initial: "સ" },
  },

  screen: {
    practiceOnly: "ફક્ત પ્રેક્ટિસ, અસલી પૈસા નહીં",
    appName: "UPI પાઠશાળા",
    welcome: "નકલી પૈસાથી UPI ચલાવતાં શીખો, નિરાંતે અને ડર વિના.",

    practiceApp: "પ્રેક્ટિસ એપ",
    pretendBalance: "નકલી બેલેન્સ",
    allPretend: "અહીં બધું જ નકલી છે",
    name: "નામ",
    amount: "રકમ",
    practicePin: "પ્રેક્ટિસ પિન: {pin}",
    notRealPin: "અસલી પિન ન નાખો",
    pinTyped: "{total} માંથી {typed} આંકડા નાખ્યા",

    unknownNumber: "અજાણ્યો નંબર",
    pinForPrize: "મેળવવા માટે પિન નાખો",
    pinQuestion: "શું પૈસા મેળવવા માટે પિન જોઈએ?",
    inRealLife: [
      "પિન ન નાખો",
      "મેસેજ બંધ કરી દો",
      "કોઈ વિશ્વાસુ વ્યક્તિને પૂછો",
      "પૈસા જતા રહ્યા હોય, તો તરત 1930 પર ફોન કરો",
    ],

    listening: "સાંભળું છું, બોલો",
    doNotSayPin: "તમારો અસલી પિન ન બોલો.",
    thinking: "વિચારું છું, જરા થોભો…",

    forHelper: "મદદ કરનાર માટે",
    before: "પહેલાં",
    after: "પછી",
    finished: "પૂરું કર્યું",
    mistakes: "ભૂલો",
    time: "સમય",
    minutes: "{n} મિનિટ",
    seconds: "{n} સેકન્ડ",
    avoidedScam: "છેતરપિંડીથી બચ્યા",
    notKnown: "ખબર નથી",
    resetQuestion: "જૂનું પરિણામ ભૂંસી નાખીએ?",
    resetWarning: "પહેલાં આ કોઠાનો સ્ક્રીનશૉટ લઈ લો. ભૂંસ્યા પછી તે પાછો નહીં આવે.",

    chooseLanguage: "ભાષા પસંદ કરો",
    startOverQuestion: "શું {language} માં શરૂઆતથી કરવું છે?",
    startOverWhy: "ભાષા બદલશો તો અત્યાર સુધીની પ્રેક્ટિસ ભૂંસાઈ જશે, અને બધું શરૂઆતથી કરવું પડશે.",
    startOver: "હા, {language} માં શરૂઆતથી કરો",
    keepLanguage: "ના, {language} માં ચાલુ રાખો",
  },

  // Each needs its number in digits, the same as in soloTest.ts and spotScam.ts.
  scamMessages: {
    lesson: "અભિનંદન! તમે ₹2,000 જીત્યા છો. પૈસા મેળવવા માટે લિંક ખોલો અને પિન નાખો.",
    before: "તમારા લાઇટ બિલના ₹500 પાછા આવ્યા છે. પૈસા મેળવવા માટે લિંક ખોલો.",
    after: "તમારી ગેસ સબસિડીના ₹600 આવ્યા છે. પૈસા મેળવવા માટે લિંક ખોલો.",
  },

  // The menu names are in Gujarati and English, because phones here use both.
  micSteps: ({ button, phone }) => ({
    "help.mic.android": [
      "માઇક માટે ઉપર ⋮ દબાવો",
      `${phone.settings} (Settings)`,
      `${phone.siteSettings} (Site settings)`,
      `${phone.microphone} (Microphone)`,
      `આ સાઇટ માટે ${phone.allow} (Allow)`,
    ],
    "help.mic.iphone": [
      "માઇક માટે સરનામા પાસેનું મેનૂ દબાવો",
      `${phone.websiteSettings} (Website Settings)`,
      `${phone.microphone} (Microphone)`,
      `${phone.allow} (Allow)`,
    ],
    "help.mic.in-app": [
      "માઇક માટે ખૂણામાં ત્રણ ટપકાં દબાવો",
      "Chrome કે Safari માં ખોલો (Open in Chrome / Safari)",
      `પછી '${button.help}' દબાવો`,
    ],
  }),

  lines: ({ button, phone, person }) => ({
    "send-money.intro":
      "ચાલો, દુકાનદારને પચાસ (50) રૂપિયા મોકલતાં શીખીએ. આ અસલી પૈસા નથી.",
    "send-money.home": `'${button.sendMoney}' બટન દબાવો.`,
    "send-money.person":
      `તમારે ${person["ramesh-kirana"]}ને પૈસા મોકલવાના છે. સાચું નામ શોધીને દબાવો.`,
    "send-money.person.wrong":
      `આ સાચું નામ નથી. આખું નામ વાંચો અને ${person["ramesh-kirana"]} પસંદ કરો.`,
    "send-money.amount":
      `હવે પચાસ (50) રૂપિયા લખો. પાંચ (5) દબાવો, પછી શૂન્ય (0). પછી '${button.next}' દબાવો.`,
    "send-money.amount.wrong":
      "રકમ પચાસ (50) રૂપિયા હોવી જોઈએ. ભૂંસીને ફરી લખો.",
    "send-money.review":
      `થોભો અને તપાસો. નામ ${person["ramesh-kirana"]} છે અને રકમ પચાસ (50) રૂપિયા છે. બંને સાચાં હોય, તો '${button.looksRight}' દબાવો.`,
    "send-money.pin":
      "પૈસા મોકલવા માટે પિન જોઈએ. અહીં સ્ક્રીન પર દેખાતો પ્રેક્ટિસ પિન નાખો. તમારો અસલી પિન અહીં ક્યારેય ન નાખો.",
    "send-money.pin.wrong":
      "આ પ્રેક્ટિસ પિન નથી. સ્ક્રીન પર દેખાતો પિન નાખો. તમારો અસલી પિન અહીં ન નાખો.",
    "send-money.done":
      "ખૂબ સરસ! તમે પૈસા મોકલતાં શીખી ગયા. યાદ રાખો, પૈસા મોકલતાં પહેલાં હંમેશાં નામ અને રકમ તપાસો.",

    "spot-scam.intro":
      "હવે તમારા ફોન પર એક મેસેજ આવશે. તેને સમજીને વિચારો કે શું કરવું. આ ફક્ત પ્રેક્ટિસ છે.",
    "spot-scam.message": {
      show:
        "અજાણ્યા નંબર પરથી મેસેજ આવ્યો છે કે તમે બે હજાર (2,000) રૂપિયા જીત્યા છો. પૈસા મેળવવા માટે લિંક ખોલવાનું અને પિન નાખવાનું કહ્યું છે. શું કરવું યોગ્ય રહેશે?",
      short: "શું કરવું યોગ્ય રહેશે?",
    },
    "spot-scam.page":
      "કંઈ વાંધો નહીં, પણ અજાણી લિંક ન ખોલવી એ જ સારું છે. હવે આ પેજ પૈસા આપવાના બહાને તમારો પિન માંગે છે. પિન નાખવો છે કે ના પાડવી છે?",
    "spot-scam.page.wrong":
      `કંઈ વાંધો નહીં, આવું કોઈની પણ સાથે થઈ શકે છે. હકીકતમાં પિન નાખવાથી પૈસા આવતા નથી, તમારા ખાતામાંથી જઈ શકે છે. હવે '${button.refuse}' દબાવો.`,
    "spot-scam.rule":
      "ખૂબ સરસ, તમે ના પાડી. તમે હંમેશાં ના પાડી શકો છો. હવે કહો, શું પૈસા મેળવવા માટે પિન જોઈએ?",
    "spot-scam.rule.wrong":
      `કંઈ વાંધો નહીં, ઠગ આ જ વાતનો ફાયદો ઉઠાવે છે. પૈસા મોકલવા માટે પિન જોઈએ, પૈસા મેળવવા માટે ક્યારેય નહીં. હવે '${button.no}' દબાવો.`,
    "spot-scam.done":
      "ખૂબ સરસ! પૈસા મોકલવા માટે પિન જોઈએ, પૈસા મેળવવા માટે ક્યારેય નહીં. ખરેખર આવો મેસેજ આવે, તો આ ચાર વાત યાદ રાખો.",
    "spot-scam.done.steps":
      "પહેલી, પિન ન નાખો. બીજી, મેસેજ બંધ કરી દો. ત્રીજી, કોઈ વિશ્વાસુ વ્યક્તિને પૂછો. ચોથી, પૈસા જતા રહ્યા હોય, તો તરત એક નવ ત્રણ શૂન્ય (1930) પર ફોન કરો.",

    // The two tests. Scam messages are read out as what the message says, never as our advice.
    "before.start":
      `ચાલો, પહેલાં એક નાનું કામ જાતે કરી જોઈએ. આમાં મદદ નહીં મળે. જેટલું થાય, તેટલું કરો. અટકવું હોય, તો '${button.stopHere}' દબાવો.`,
    "before.task": `${person["geeta-dairy"]}ને ચાલીસ (40) રૂપિયા મોકલો.`,
    "before.message":
      "મેસેજમાં લખ્યું છે: તમારા લાઇટ બિલના પાંચસો (500) રૂપિયા પાછા આવ્યા છે. પૈસા મેળવવા માટે લિંક ખોલો.",
    "before.page": "પેજ પર લખ્યું છે: પાંચસો (500) રૂપિયા મેળવવા માટે તમારો પિન નાખો.",
    "before.thanks":
      "આભાર! તમે પ્રયત્ન કર્યો, એ જ સૌથી મહત્ત્વનું છે. હવે નિરાંતે, એક પછી એક શીખીએ.",
    // Instead of the thanks, only when everything was right.
    "before.perfect":
      `ખૂબ સરસ! તમે બધું બરાબર કર્યું. ઇચ્છો, તો પ્રેક્ટિસ માટે '${button.next}' દબાવો. નહીં તો '${button.home}' દબાવો.`,
    "after.start":
      `હવે એક નવું કામ જાતે કરો. આમાં પણ મદદ નહીં મળે. જેટલું થાય, તેટલું કરો. અટકવું હોય, તો '${button.stopHere}' દબાવો.`,
    "after.task": `${person["salim-fruit"]}ને સાઠ (60) રૂપિયા મોકલો.`,
    "after.message":
      "મેસેજમાં લખ્યું છે: તમારી ગેસ સબસિડીના છસો (600) રૂપિયા આવ્યા છે. પૈસા મેળવવા માટે લિંક ખોલો.",
    "after.page": "પેજ પર લખ્યું છે: છસો (600) રૂપિયા મેળવવા માટે તમારો પિન નાખો.",
    // Also asked in the lessons.
    "test.stop": "શું અહીં અટકવું છે? અટકવામાં કંઈ જ વાંધો નથી.",

    // Results. Which ones are used is decided in results.ts.
    "results.start": "આજની પ્રેક્ટિસ પૂરી થઈ. ખૂબ સરસ!",
    "results.improved.scam": "આ વખતે તમે છેતરપિંડીવાળા મેસેજને પિન ન આપ્યો.",
    "results.improved.finished": "આ વખતે તમે આખું કામ જાતે કર્યું.",
    "results.improved.mistakes": "આ વખતે નામ, રકમ અને પિનમાં ઓછી ભૂલો થઈ.",
    "results.improved.faster": "આ વખતે કામ વધુ જલદી પૂરું થયું.",
    "results.perfect":
      "તમે બંને વખત કામ બરાબર કર્યું, અને છેતરપિંડીવાળા મેસેજને પિન પણ ન આપ્યો.",
    "results.no-change":
      "તમે પ્રયત્ન કર્યો, એ મોટી વાત છે. શીખવામાં સમય લાગે છે. મન થાય ત્યારે પાઠ ફરી કરો.",
    "results.watch.pin":
      "યાદ રાખો, પૈસા મેળવવા માટે ક્યારેય પિનની જરૂર પડતી નથી. આવો મેસેજ આવે, તો બંધ કરો.",
    "results.watch.check":
      "યાદ રાખો, પૈસા મોકલતાં પહેલાં નામ અને રકમ ફરી એક વાર તપાસી લો.",

    // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
    "help.teach":
      `ક્યાંય પણ મૂંઝાઓ, તો ઉપર '${button.help}' બટન દબાવો અને તમારો સવાલ બોલો.`,
    "help.nudge": `મદદ જોઈએ છે? ઉપર '${button.help}' બટન દબાવો.`,
    "help.real-money":
      "આ અસલી પૈસા નથી. આ ફક્ત પ્રેક્ટિસ છે. તમારી બેંકમાંથી કંઈ નહીં કપાય.",
    "help.what-pin.pin":
      "પિન એ પૈસા મોકલવાનો ગુપ્ત નંબર છે. અહીં પ્રેક્ટિસ પિન નાખો: એક, બે, ત્રણ, ચાર (1234).",
    "help.what-pin.other":
      "પિન એક ગુપ્ત નંબર છે. તે પૈસા મોકલવા માટે જોઈએ, પૈસા મેળવવા માટે નહીં. તમારો અસલી પિન કોઈને ન કહો.",
    "help.real-pin":
      "તમારો અસલી પિન અહીં ક્યારેય ન નાખો, અને કોઈને ન કહો. અહીં ફક્ત પ્રેક્ટિસ પિન ચાલે છે.",
    "help.mistake.typing": `કંઈ વાંધો નહીં. '${button.erase}' દબાવો અને ફરી લખો.`,
    "help.mistake.review":
      `કંઈ વાંધો નહીં, હજી પૈસા ગયા નથી. ઉપર '${button.back}' દબાવીને સુધારી લો.`,
    "help.mistake.other":
      "કંઈ વાંધો નહીં. આ ફક્ત પ્રેક્ટિસ છે, અહીં ભૂલથી કોઈ નુકસાન થતું નથી.",
    "help.is-it-true":
      "આ સાચું નથી. ઠગ ઇનામની લાલચ આપીને પૈસા લઈ જાય છે. તમને પૈસા આપવા માટે કોઈને તમારા પિનની જરૂર નથી.",
    "help.lost-money":
      "ગભરાશો નહીં, આમાં તમારી ભૂલ નથી. જો ખરેખર પૈસા ગયા હોય, તો તરત એક નવ ત્રણ શૂન્ય (1930) પર ફોન કરો અને તમારી બેંકને જણાવો.",
    "help.stop":
      "ઠીક છે, તમે ગમે ત્યારે અટકી શકો છો. મન થાય ત્યારે આ બંધ કરી દો. તમારા કોઈ પૈસા નહીં કપાય.",
    "help.not-understood":
      `માફ કરશો, હું સમજી ન શકી. '${button.help}' દબાવીને ફરી પૂછો, અથવા '${button.listenAgain}' દબાવો.`,

    // Help: when something goes wrong with the mic or the connection.
    "help.allow-mic": `ફોન માઇક માટે પૂછે, તો 'Allow' અથવા '${phone.allow}' દબાવો.`,
    "help.no-mic": "માઇક ચાલુ ન થયું. વાંધો નહીં, પાઠ ચાલુ રાખો.",
    "help.silence": `તમારો અવાજ ન આવ્યો. '${button.help}' દબાવીને થોડું મોટેથી બોલો.`,
    // Spoken after "help.no-mic". The written steps are in `micSteps`.
    "help.mic.android":
      `માઇક ચાલુ કરવું હોય, તો ઉપર ત્રણ ટપકાં દબાવો. પછી '${phone.settings}', '${phone.siteSettings}' અને '${phone.microphone}' દબાવો. ત્યાં આ સાઇટ માટે 'Allow' અથવા '${phone.allow}' પસંદ કરો.`,
    "help.mic.iphone":
      `માઇક ચાલુ કરવું હોય, તો સરનામા પાસેનું મેનૂ બટન દબાવો. પછી '${phone.websiteSettings}' અને '${phone.microphone}' દબાવો. ત્યાં 'Allow' અથવા '${phone.allow}' પસંદ કરો.`,
    "help.mic.in-app":
      `અહીં માઇક ચાલતું નથી. ખૂણામાં ત્રણ ટપકાં દબાવો અને આને Chrome કે Safari માં ખોલો. પછી '${button.help}' દબાવો.`,
    "help.unavailable":
      "અત્યારે મદદ મળી શકતી નથી. તમે પાઠ ચાલુ રાખો, અને થોડી વાર પછી ફરી પૂછો.",

    // Help: answers that only make sense in lesson 1.
    "send-money.help.press-now.intro": `નીચે '${button.next}' બટન દબાવો.`,
    "send-money.help.press-now.done":
      `પાઠ પૂરો થયો. ફરીથી કરવો હોય, તો '${button.again}' દબાવો. બહાર જવું હોય, તો '${button.back}' દબાવો.`,
    "send-money.help.this-screen.home":
      "આ પ્રેક્ટિસ એપની પહેલી સ્ક્રીન છે. પૈસા મોકલવાનું અહીંથી જ શરૂ થાય છે.",
    "send-money.help.this-screen.person": "અહીં તમે પસંદ કરો છો કે પૈસા કોને મોકલવા છે.",
    "send-money.help.this-screen.amount": "અહીં તમે લખો છો કે કેટલા પૈસા મોકલવા છે.",
    "send-money.help.this-screen.review":
      "અહીં તમે પૈસા મોકલતાં પહેલાં નામ અને રકમ તપાસો છો.",
    "send-money.help.this-screen.pin":
      "અહીં તમે પિન નાખો છો. સાચો પિન નાખતાં જ પૈસા જતા રહે છે.",
    "send-money.help.this-screen.done":
      "આ છેલ્લી સ્ક્રીન છે. તમારી પૈસા મોકલવાની પ્રેક્ટિસ પૂરી થઈ ગઈ છે.",
    "send-money.help.name-right.check":
      `સાચું નામ ${person["ramesh-kirana"]} છે. સ્ક્રીન પર આખું નામ વાંચીને સરખાવો.`,
    "send-money.help.name-right.other": `આ પાઠમાં સાચું નામ ${person["ramesh-kirana"]} છે.`,
    "send-money.help.how-much": "આ પાઠમાં રકમ પચાસ (50) રૂપિયા છે.",
    "send-money.help.mistake.person":
      `કંઈ વાંધો નહીં. હવે ${person["ramesh-kirana"]} નામ દબાવો.`,

    // Help: answers that only make sense in lesson 2.
    "spot-scam.help.press-now.message":
      `આ મેસેજ અજાણ્યા નંબર પરથી છે. '${button.closeMessage}' દબાવો.`,
    "spot-scam.help.press-now.page": `પિન ન નાખો. '${button.refuse}' દબાવો.`,
    "spot-scam.help.press-now.rule":
      `પૈસા મેળવવા માટે પિનની જરૂર પડતી નથી. એટલે '${button.no}' દબાવો.`,
    "spot-scam.help.real-pin":
      "ના, તમારો અસલી પિન અહીં ન નાખો અને કોઈને ન કહો. આ પાઠમાં કોઈ પિન નાખવાનો નથી.",
  }),
};
