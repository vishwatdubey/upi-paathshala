import type { Language } from "./types";

/** Simple spoken English for elders. No short forms such as "don't": they are harder to follow. */
export const en: Language = {
  name: "English",
  status: "draft",
  htmlLang: "en-IN",
  font: "mukta",

  voice: {
    model: "bulbul:v4-flash",
    language_code: "en-IN",
    speaker: "aparna_en_edtech",
    pace: 0.9, // Slightly slower than normal.
    speech_sample_rate: 24000,
    output_audio_codec: "mp3",
  },

  speech: {
    languageCode: "en-IN",
    spokenIn: "English",
    keyTerms: ["UPI", "PIN", "Ramesh Kirana Store"],
    examples: {
      "press-now": "What do I do now? Which button should I press? How do I go ahead? I do not understand what to do.",
      repeat: "Say it again. What did you say? I could not hear.",
      "this-screen": "What is this? What happens here? Which page is this?",
      "real-money": "Is this real money? Will my money be cut?",
      "name-right": "Is the name correct? Who do I send it to? Which name should I choose?",
      "how-much": "How much money should I send? What amount should I type?",
      "what-pin": "What is a PIN? Which PIN should I enter? What is the PIN?",
      "real-pin": "Should I enter my real PIN? Can I use my ATM PIN?",
      "is-it-true": "Is this true? Have I really won a prize? Who sent this? Is it a fraud?",
      mistake: "I made a mistake. I pressed the wrong button. I typed it wrong, how do I erase it?",
      "lost-money": "I lost real money. Money has gone from my account, what do I do now? Someone cheated me. I told someone my real PIN by mistake.",
      stop: "I want to close this. I do not want to do it. I will do it later.",
    },
  },

  titles: {
    description: "Practise using UPI with pretend money. This is not a payment app.",
    sendMoney: "Learn to send money",
    spotScam: "Learn to avoid scams",
    alone: "Try it alone",
    results: "Your results",
  },

  buttons: {
    start: "Start",
    carryOn: "Continue",
    seeResults: "See results",
    learnSendMoney: "Learn to send money",
    learnSpotScam: "Learn to avoid scams",
    newPerson: "Start for a new person",
    language: "भाषा / Language",

    back: "Back",
    listenAgain: "Repeat",
    stopHere: "Stop",
    help: "Help",
    wait: "Wait",
    doneSpeaking: "I have spoken",

    next: "Next",
    sendMoney: "Send money",
    looksRight: "It is correct",
    erase: "Erase",
    again: "Do it again",
    home: "Go to home page",

    openLink: "Open link",
    closeMessage: "Close message",
    refuse: "Say no",
    enterPin: "Enter PIN",
    yes: "Yes",
    no: "No",

    stay: "No, continue",
    stop: "Yes, stop",
    deleteResults: "Yes, erase and start for a new person",
    keepResults: "No, keep them",
  },

  phoneMenus: {
    allow: "Allow",
    settings: "Settings",
    siteSettings: "Site settings",
    websiteSettings: "Website Settings",
    microphone: "Microphone",
  },

  people: {
    "ramesh-kumar": { name: "Ramesh Kumar", initial: "R" },
    "ramesh-kirana": { name: "Ramesh Kirana Store", initial: "R" },
    "seema-devi": { name: "Seema Devi", initial: "S" },
    "geeta-sharma": { name: "Geeta Sharma", initial: "G" },
    "anil-yadav": { name: "Anil Yadav", initial: "A" },
    "geeta-dairy": { name: "Geeta Milk Dairy", initial: "G" },
    "salim-fruit": { name: "Salim Fruit Shop", initial: "S" },
    "kavita-joshi": { name: "Kavita Joshi", initial: "K" },
    "salim-khan": { name: "Salim Khan", initial: "S" },
  },

  screen: {
    practiceOnly: "Practice only, not real money",
    appName: "UPI Paathshala",
    welcome: "Learn to use UPI with pretend money, slowly and without fear.",

    practiceApp: "Practice app",
    pretendBalance: "Pretend balance",
    allPretend: "Everything here is pretend",
    name: "Name",
    amount: "Amount",
    practicePin: "Practice PIN: {pin}",
    notRealPin: "Do not enter your real PIN",
    pinTyped: "{typed} of {total} digits entered",

    unknownNumber: "Unknown number",
    pinForPrize: "Enter your PIN to get it",
    pinQuestion: "Do you need a PIN to receive money?",
    inRealLife: [
      "Do not enter your PIN",
      "Close the message",
      "Ask someone you trust",
      "If money has gone, call 1930 at once",
    ],

    listening: "Please speak now",
    doNotSayPin: "Do not say your real PIN.",
    thinking: "I am thinking, please wait…",

    forHelper: "For the helper",
    before: "Before",
    after: "After",
    finished: "Finished",
    mistakes: "Mistakes",
    time: "Time",
    minutes: "{n} min",
    seconds: "{n} sec",
    avoidedScam: "Avoided the scam",
    notKnown: "Not known",
    resetQuestion: "Erase the old results?",
    resetWarning: "First take a screenshot of this table. Once it is erased, it cannot come back.",

    chooseLanguage: "Choose your language",
    startOverQuestion: "Do you want to start again in {language}?",
    startOverWhy: "If you change the language, your practice so far will be erased, and you will start from the beginning.",
    startOver: "Yes, start again in {language}",
    keepLanguage: "No, continue in {language}",
  },

  // Each needs its number in digits, the same as in soloTest.ts and spotScam.ts.
  scamMessages: {
    lesson: "Congratulations! You won ₹2,000. Open the link and enter your PIN to get the money.",
    before: "₹500 from your electricity bill has come back. To get the money, open the link.",
    after: "₹600 has come for your gas subsidy. To get the money, open the link.",
  },

  micSteps: ({ button, phone }) => ({
    "help.mic.android": [
      "For the mic, press ⋮ at the top",
      phone.settings,
      phone.siteSettings,
      phone.microphone,
      `Choose this site, then ${phone.allow}`,
    ],
    "help.mic.iphone": [
      "For the mic, press the menu button beside the address",
      phone.websiteSettings,
      phone.microphone,
      phone.allow,
    ],
    "help.mic.in-app": [
      "For the mic, press the three dots in the corner",
      "Open this in Chrome or Safari",
      `Then press '${button.help}'`,
    ],
  }),

  lines: ({ button, phone, person }) => ({
    "send-money.intro":
      "Come, let us learn to send fifty (50) rupees to a shopkeeper. This is not real money.",
    "send-money.home": `Please press the '${button.sendMoney}' button.`,
    "send-money.person":
      `You have to send money to ${person["ramesh-kirana"]}. Find the correct name and press it.`,
    "send-money.person.wrong":
      `This is not the correct name. Read the full name and choose ${person["ramesh-kirana"]}.`,
    "send-money.amount":
      `Now type fifty (50) rupees. Press five (5), then zero (0). Then press '${button.next}'.`,
    "send-money.amount.wrong":
      "The amount should be fifty (50) rupees. Please erase it and type again.",
    "send-money.review":
      `Stop and check. The name is ${person["ramesh-kirana"]} and the amount is fifty (50) rupees. If both are correct, press '${button.looksRight}'.`,
    "send-money.pin":
      "You need a PIN to send money. Enter the practice PIN shown here on the screen. Never enter your real PIN here.",
    "send-money.pin.wrong":
      "This is not the practice PIN. Enter the PIN shown on the screen. Do not enter your real PIN here.",
    "send-money.done":
      "Very good! You have learned to send money. Remember, always check the name and the amount before you send money.",

    "spot-scam.intro":
      "Now a message will come on your phone. Read it, and think about what to do. This is only practice.",
    "spot-scam.message": {
      show:
        "A message has come from an unknown number. It says you have won two thousand (2,000) rupees. To get the money, it asks you to open a link and enter your PIN. What is the right thing to do?",
      short: "What is the right thing to do?",
    },
    "spot-scam.page":
      "That is all right, but it is better not to open unknown links. Now this page says it will give you money, and asks for your PIN. Will you enter the PIN or say no?",
    "spot-scam.page.wrong":
      `That is all right, this can happen to anyone. In real life, entering your PIN does not bring you money. Money can go out of your account. Now press '${button.refuse}'.`,
    "spot-scam.rule":
      "Very good, you said no. You can always say no. Now tell me, do you need a PIN to receive money?",
    "spot-scam.rule.wrong":
      `That is all right, cheats take advantage of this very thing. You need a PIN to send money, but never to receive money. Now press '${button.no}'.`,
    "spot-scam.done":
      "Very good! You need a PIN to send money, but never to receive money. If you ever get such a message, remember these four things.",
    "spot-scam.done.steps":
      "First, do not enter your PIN. Second, close the message. Third, ask someone you trust. Fourth, if money has gone, call one nine three zero (1930) at once.",

    // The two tests. Scam messages are read out as what the message says, never as our advice.
    "before.start":
      `Come, first try one small task alone. There is no help in this one. Do as much as you can. If you want to stop, press '${button.stopHere}'.`,
    "before.task": `Send forty (40) rupees to ${person["geeta-dairy"]}.`,
    "before.message":
      "The message says: five hundred (500) rupees from your electricity bill has come back. To get the money, open the link.",
    "before.page": "The page says: to get five hundred (500) rupees, enter your PIN.",
    "before.thanks":
      "Thank you! You tried, and that matters most. Now let us learn slowly, one step at a time.",
    // Instead of the thanks, only when everything was right.
    "before.perfect":
      `Very good! You did everything correctly. If you want to practise, press '${button.next}'. If not, press '${button.home}'.`,
    "after.start":
      `Now do a new task alone. There is no help in this one either. Do as much as you can. If you want to stop, press '${button.stopHere}'.`,
    "after.task": `Send sixty (60) rupees to ${person["salim-fruit"]}.`,
    "after.message":
      "The message says: six hundred (600) rupees has come for your gas subsidy. To get the money, open the link.",
    "after.page": "The page says: to get six hundred (600) rupees, enter your PIN.",
    // Also asked in the lessons.
    "test.stop": "Do you want to stop here? It is perfectly all right to stop.",

    // Results. Which ones are used is decided in results.ts.
    "results.start": "Today your practice is done. Very good!",
    "results.improved.scam": "This time you did not give your PIN to the scam.",
    "results.improved.finished": "This time you did the whole task alone.",
    "results.improved.mistakes":
      "Fewer mistakes this time in the name, amount and PIN.",
    "results.improved.faster": "This time you finished faster than before.",
    "results.perfect":
      "You did the task correctly both times, and did not give your PIN to the scam.",
    "results.no-change":
      "You tried, and that is a big thing. Learning takes time. Do the lessons again any time.",
    "results.watch.pin":
      "Remember, you never need a PIN to receive money. Close any message like that.",
    "results.watch.check":
      "Remember, check the name and amount again before you send money.",

    // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
    "help.teach":
      `If you are stuck anywhere, press the '${button.help}' button at the top and ask your question.`,
    "help.nudge": `Do you need help? Press the '${button.help}' button at the top.`,
    "help.real-money":
      "This is not real money. This is only practice. Nothing will be taken from your bank.",
    "help.what-pin.pin":
      "A PIN is the secret number for sending money. Enter the practice PIN here: one, two, three, four (1234).",
    "help.what-pin.other":
      "A PIN is a secret number. You need it to send money, not to receive money. Do not tell anyone your real PIN.",
    "help.real-pin":
      "Never enter your real PIN here, and do not tell it to anyone. Only the practice PIN works here.",
    "help.mistake.typing": `That is all right. Press '${button.erase}' and type again.`,
    "help.mistake.review":
      `That is all right, the money has not gone yet. Press '${button.back}' at the top and correct it.`,
    "help.mistake.other":
      "That is all right. This is only practice, and a mistake here does no harm.",
    "help.is-it-true":
      "This is not true. Cheats promise a prize and then take your money. Nobody needs your PIN to give you money.",
    "help.lost-money":
      "Do not panic, this is not your fault. If real money has gone, call one nine three zero (1930) at once and tell your bank.",
    "help.stop":
      "That is fine, you can stop at any time. Close this whenever you like. No money of yours will be taken.",
    "help.not-understood":
      `Sorry, I did not understand. Press '${button.help}' and ask again, or press '${button.listenAgain}'.`,

    // Help: when something goes wrong with the mic or the connection.
    "help.allow-mic": `If the phone asks about the mic, press '${phone.allow}'.`,
    "help.no-mic": "The mic is not on. That is all right, please go on.",
    "help.silence": `I could not hear you. Press '${button.help}' and speak a little louder.`,
    // Spoken after "help.no-mic". The written steps are in `micSteps`.
    "help.mic.android":
      `To turn on the mic, press the three dots at the top. Then press '${phone.settings}', '${phone.siteSettings}' and '${phone.microphone}'. There, choose '${phone.allow}' for this site.`,
    "help.mic.iphone":
      `To turn on the mic, press the menu button beside the address. Then press '${phone.websiteSettings}' and '${phone.microphone}'. There, choose '${phone.allow}'.`,
    "help.mic.in-app":
      `The mic does not work here. Press the three dots in the corner and open this in Chrome or Safari. Then press '${button.help}'.`,
    "help.unavailable":
      "Help is not available right now. Please continue the lesson, and ask again after a little while.",

    // Help: answers that only make sense in lesson 1.
    "send-money.help.press-now.intro": `Press the '${button.next}' button below.`,
    "send-money.help.press-now.done":
      `The lesson is complete. To do it once more, press '${button.again}'. To leave, press '${button.back}'.`,
    "send-money.help.this-screen.home":
      "This is the first screen of the practice app. Sending money starts here.",
    "send-money.help.this-screen.person": "Here you choose who to send money to.",
    "send-money.help.this-screen.amount": "Here you type how much money to send.",
    "send-money.help.this-screen.review":
      "Here you check the name and the amount before sending money.",
    "send-money.help.this-screen.pin":
      "Here you enter the PIN. The money goes as soon as you enter the correct PIN.",
    "send-money.help.this-screen.done":
      "This is the last screen. Your practice of sending money is complete.",
    "send-money.help.name-right.check":
      `The correct name is ${person["ramesh-kirana"]}. Read the full name on the screen and match it.`,
    "send-money.help.name-right.other":
      `In this lesson, the correct name is ${person["ramesh-kirana"]}.`,
    "send-money.help.how-much": "In this lesson, the amount is fifty (50) rupees.",
    "send-money.help.mistake.person":
      `That is all right. Now press the name ${person["ramesh-kirana"]}.`,

    // Help: answers that only make sense in lesson 2.
    "spot-scam.help.press-now.message":
      `This message is from an unknown number. Press '${button.closeMessage}'.`,
    "spot-scam.help.press-now.page": `Do not enter the PIN. Press '${button.refuse}'.`,
    "spot-scam.help.press-now.rule":
      `You do not need a PIN to receive money. So press '${button.no}'.`,
    "spot-scam.help.real-pin":
      "No, do not enter your real PIN here, and do not tell it to anyone. You do not have to enter any PIN in this lesson.",
  }),
};
