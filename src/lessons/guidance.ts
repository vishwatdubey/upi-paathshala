/**
 * Every guidance line the learner reads (and later hears).
 *
 * The keys are stable ids: a saved audio file will be attached to each one,
 * so do not rename an id. If the wording changes, its audio must be remade.
 *
 * Every number she has to use is also in digits, in brackets: चालीस (40) रुपये.
 * The digits are only written. The voice leaves them out, see `spokenText`.
 */
export const guidance = {
  "send-money.intro":
    "चलिए, दुकानदार को पचास (50) रुपये भेजना सीखते हैं। ये असली पैसे नहीं हैं।",
  "send-money.home": "'पैसे भेजें' वाला बटन दबाइए।",
  "send-money.person":
    "आपको रमेश किराना स्टोर को पैसे भेजने हैं। सही नाम ढूँढकर दबाइए।",
  "send-money.person.wrong":
    "यह सही नाम नहीं है। पूरा नाम पढ़िए और रमेश किराना स्टोर चुनिए।",
  "send-money.amount":
    "अब पचास (50) रुपये लिखिए। पाँच (5) दबाइए, फिर शून्य (0)। फिर 'आगे बढ़ें' दबाइए।",
  "send-money.amount.wrong":
    "रकम पचास (50) रुपये होनी चाहिए। मिटाकर फिर से लिखिए।",
  "send-money.review":
    "रुकिए और जाँचिए। नाम रमेश किराना स्टोर है और रकम पचास (50) रुपये है। दोनों सही हों, तो 'सही है' दबाइए।",
  "send-money.pin":
    "पैसे भेजने के लिए पिन लगता है। यहाँ स्क्रीन पर दिखा अभ्यास पिन डालिए। अपना असली पिन यहाँ कभी मत डालिए।",
  "send-money.pin.wrong":
    "यह अभ्यास पिन नहीं है। स्क्रीन पर दिखा पिन डालिए। अपना असली पिन यहाँ मत डालिए।",
  "send-money.done":
    "बहुत बढ़िया! आपने पैसे भेजना सीख लिया। याद रखिए, पैसे भेजने से पहले हमेशा नाम और रकम जाँचिए।",

  "spot-scam.intro":
    "अब आपके फ़ोन पर एक संदेश आएगा। उसे समझकर सोचिए कि क्या करना है। यह सिर्फ़ अभ्यास है।",
  "spot-scam.message":
    "अनजान नंबर से संदेश आया है कि आपने दो हज़ार (2,000) रुपये जीते हैं। पैसे पाने के लिए लिंक खोलने और पिन डालने को कहा है। क्या करना ठीक रहेगा?",
  "spot-scam.page":
    "कोई बात नहीं, पर अनजान लिंक न खोलना ही अच्छा है। अब यह पन्ना पैसे देने के नाम पर आपका पिन माँग रहा है। पिन डालना है या मना करना है?",
  "spot-scam.page.wrong":
    "कोई बात नहीं, ऐसा किसी के साथ भी हो सकता है। असल में पिन डालने से पैसे आते नहीं, आपके खाते से जा सकते हैं। अब 'मना करें' दबाइए।",
  "spot-scam.rule":
    "बहुत अच्छा, आपने मना कर दिया। आप हमेशा मना कर सकते हैं। अब बताइए, क्या पैसे पाने के लिए पिन लगता है?",
  "spot-scam.rule.wrong":
    "कोई बात नहीं, ठग इसी बात का फ़ायदा उठाते हैं। पिन पैसे भेजने के लिए लगता है, पैसे पाने के लिए कभी नहीं। अब 'नहीं' दबाइए।",
  "spot-scam.done":
    "बहुत बढ़िया! पिन पैसे भेजने के लिए लगता है, पैसे पाने के लिए कभी नहीं। असल में ऐसा संदेश आए, तो ये चार बातें याद रखिए।",
  "spot-scam.done.steps":
    "पहली, पिन मत डालिए। दूसरी, उसे बंद कर दीजिए। तीसरी, किसी भरोसे वाले से पूछिए। चौथी, पैसे चले गए हों, तो तुरंत एक नौ तीन शून्य (1930) पर फ़ोन कीजिए।",

  // The two tests. Scam messages are read out as what the message says, never as our advice.
  "before.start":
    "चलिए, पहले एक छोटा काम अकेले करके देखते हैं। इसमें मदद नहीं मिलेगी। जितना हो सके, कीजिए। रुकना हो, तो 'यहीं रुकें' दबाइए।",
  "before.task": "गीता दूध डेयरी को चालीस (40) रुपये भेजिए।",
  "before.message":
    "संदेश में लिखा है: आपके बिजली बिल के पाँच सौ (500) रुपये वापस आए हैं। पैसे पाने के लिए लिंक खोलिए।",
  "before.page": "पन्ने पर लिखा है: पाँच सौ (500) रुपये पाने के लिए अपना पिन डालिए।",
  "before.thanks":
    "धन्यवाद! आपने कोशिश की, यही सबसे ज़रूरी है। अब आराम से, एक-एक करके सीखते हैं।",
  // Instead of the thanks, only when everything was right.
  "before.perfect":
    "बहुत अच्छा! आपने सब कुछ सही किया। चाहें, तो अभ्यास के लिए 'आगे बढ़ें' दबाइए। नहीं तो 'घर जाएँ' दबाइए।",
  "after.start":
    "अब एक नया काम अकेले कीजिए। इसमें भी मदद नहीं मिलेगी। जितना हो सके, कीजिए। रुकना हो, तो 'यहीं रुकें' दबाइए।",
  "after.task": "सलीम फल भंडार को साठ (60) रुपये भेजिए।",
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
    "कहीं भी अटक जाएँ, तो ऊपर 'मदद' वाला बटन दबाइए और अपना सवाल बोलिए।",
  "help.nudge": "मदद चाहिए? ऊपर 'मदद' वाला बटन दबाइए।",
  "help.real-money":
    "ये असली पैसे नहीं हैं। यह सिर्फ़ अभ्यास है। आपके बैंक से कुछ नहीं कटेगा।",
  "help.what-pin.pin":
    "पिन पैसे भेजने का गुप्त नंबर है। यहाँ अभ्यास पिन डालिए: एक, दो, तीन, चार (1234)।",
  "help.what-pin.other":
    "पिन एक गुप्त नंबर है। यह पैसे भेजने के लिए लगता है, पैसे पाने के लिए नहीं। अपना असली पिन किसी को मत बताइए।",
  "help.real-pin":
    "अपना असली पिन यहाँ कभी मत डालिए, और किसी को मत बताइए। यहाँ सिर्फ़ अभ्यास पिन चलता है।",
  "help.mistake.typing": "कोई बात नहीं। 'मिटाएँ' दबाइए और फिर से लिखिए।",
  "help.mistake.review":
    "कोई बात नहीं, अभी पैसे नहीं गए हैं। ऊपर 'पीछे' दबाकर ठीक कर लीजिए।",
  "help.mistake.other":
    "कोई बात नहीं। यह सिर्फ़ अभ्यास है, यहाँ गलती से कोई नुकसान नहीं होता।",
  "help.is-it-true":
    "यह सच नहीं है। ठग इनाम का लालच देकर पैसे ले जाते हैं। पैसे देने के लिए किसी को आपका पिन नहीं चाहिए।",
  "help.lost-money":
    "घबराइए मत, इसमें आपकी गलती नहीं है। अगर सच में पैसे गए हैं, तो तुरंत एक नौ तीन शून्य (1930) पर फ़ोन कीजिए और अपने बैंक को बताइए।",
  "help.stop":
    "ठीक है, आप कभी भी रुक सकते हैं। जब मन हो, इसे बंद कर दीजिए। आपका कोई पैसा नहीं कटेगा।",
  "help.not-understood":
    "माफ़ कीजिए, मैं समझ नहीं पाई। 'मदद' दबाकर फिर से पूछिए, या 'फिर से सुनें' दबाइए।",

  // Help: when something goes wrong with the mic or the connection.
  "help.allow-mic": "फ़ोन माइक के लिए पूछे, तो 'Allow' या 'अनुमति दें' दबाइए।",
  "help.no-mic": "माइक चालू नहीं हुआ। कोई बात नहीं, आप पाठ जारी रखिए।",
  "help.silence": "आपकी आवाज़ नहीं आई। 'मदद' दबाकर थोड़ा ज़ोर से बोलिए।",
  // Spoken after "help.no-mic". The written steps are in micHelp.ts.
  "help.mic.android":
    "माइक चालू करना हो, तो ऊपर तीन बिंदु दबाइए। फिर 'सेटिंग', 'साइट सेटिंग' और 'माइक्रोफ़ोन' दबाइए। वहाँ इस साइट के लिए 'Allow' या 'अनुमति दें' चुनिए।",
  "help.mic.iphone":
    "माइक चालू करना हो, तो पते के पास वाला मेनू बटन दबाइए। फिर 'वेबसाइट सेटिंग' और 'माइक्रोफ़ोन' दबाइए। वहाँ 'Allow' या 'अनुमति दें' चुनिए।",
  "help.mic.in-app":
    "यहाँ माइक नहीं चलता। कोने में तीन बिंदु दबाइए और इसे Chrome या Safari में खोलिए। फिर 'मदद' दबाइए।",
  "help.unavailable":
    "अभी मदद नहीं मिल पा रही है। आप पाठ जारी रखिए, और थोड़ी देर बाद फिर से पूछिए।",

  // Help: answers that only make sense in lesson 1.
  "send-money.help.press-now.intro": "नीचे 'आगे बढ़ें' वाला बटन दबाइए।",
  "send-money.help.press-now.done":
    "पाठ पूरा हो गया। दोबारा करना हो, तो 'फिर से करें' दबाइए। बाहर जाना हो, तो 'पीछे' दबाइए।",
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
    "सही नाम रमेश किराना स्टोर है। स्क्रीन पर पूरा नाम पढ़कर मिलाइए।",
  "send-money.help.name-right.other": "इस पाठ में सही नाम रमेश किराना स्टोर है।",
  "send-money.help.how-much": "इस पाठ में रकम पचास (50) रुपये है।",
  "send-money.help.mistake.person":
    "कोई बात नहीं। अब रमेश किराना स्टोर वाला नाम दबाइए।",

  // Help: answers that only make sense in lesson 2.
  "spot-scam.help.press-now.message":
    "यह संदेश अनजान नंबर से है। 'संदेश बंद करें' दबाइए।",
  "spot-scam.help.press-now.page": "पिन मत डालिए। 'मना करें' दबाइए।",
  "spot-scam.help.press-now.rule": "पैसे पाने के लिए पिन नहीं लगता। इसलिए 'नहीं' दबाइए।",
  "spot-scam.help.real-pin":
    "नहीं, अपना असली पिन यहाँ मत डालिए और किसी को मत बताइए। इस पाठ में कोई पिन नहीं डालना है।",
} as const;

export type GuidanceId = keyof typeof guidance;

/** What the voice says: the same line without the digits in brackets. */
export function spokenText(line: string): string {
  return line.replace(/ \([\d,]+\)/g, "");
}

/**
 * Less is written where the screen already shows the rest. Here the message is
 * right below, so only the question is needed. The voice and screen readers
 * still give the full line.
 */
const writtenShorter: Partial<Record<GuidanceId, string>> = {
  "spot-scam.message": "क्या करना ठीक रहेगा?",
};

/** What is written on screen for a line. */
export function writtenText(id: GuidanceId): string {
  return writtenShorter[id] ?? guidance[id];
}
