/**
 * Every guidance line the learner reads (and later hears).
 *
 * The keys are stable ids: a saved audio file will be attached to each one,
 * so do not rename an id. If the wording changes, its audio must be remade.
 */
export const guidance = {
  "send-money.intro":
    "चलिए, दुकानदार को पचास रुपये भेजना सीखते हैं। ये असली पैसे नहीं हैं।",
  "send-money.home": "'पैसे भेजें' वाला बटन दबाइए।",
  "send-money.person":
    "आपको रमेश किराना स्टोर को पैसे भेजने हैं। सही नाम ढूँढकर दबाइए।",
  "send-money.person.wrong":
    "यह सही नाम नहीं है। पूरा नाम पढ़िए और रमेश किराना स्टोर चुनिए।",
  "send-money.amount":
    "अब पचास रुपये लिखिए। पाँच दबाइए, फिर शून्य। फिर 'आगे बढ़ें' दबाइए।",
  "send-money.amount.wrong":
    "रकम पचास रुपये होनी चाहिए। मिटाकर फिर से लिखिए।",
  "send-money.review":
    "रुकिए और जाँचिए। नाम रमेश किराना स्टोर है और रकम पचास रुपये है। दोनों सही हों, तो 'सही है' दबाइए।",
  "send-money.pin":
    "पैसे भेजने के लिए पिन लगता है। यहाँ स्क्रीन पर दिखा अभ्यास पिन डालिए। अपना असली पिन यहाँ कभी मत डालिए।",
  "send-money.pin.wrong":
    "यह अभ्यास पिन नहीं है। स्क्रीन पर दिखा पिन डालिए। अपना असली पिन यहाँ मत डालिए।",
  "send-money.done":
    "बहुत बढ़िया! आपने पैसे भेजना सीख लिया। याद रखिए, पैसे भेजने से पहले हमेशा नाम और रकम जाँचिए।",

  // Help: spoken once at the start, after 10 quiet seconds, or in answer to a question.
  "help.teach":
    "कहीं भी अटक जाएँ, तो ऊपर 'मदद' वाला बटन दबाइए और अपना सवाल बोलिए।",
  "help.nudge": "मदद चाहिए? ऊपर 'मदद' वाला बटन दबाइए।",
  "help.real-money":
    "ये असली पैसे नहीं हैं। यह सिर्फ़ अभ्यास है। आपके बैंक से कुछ नहीं कटेगा।",
  "help.what-pin.pin":
    "पिन पैसे भेजने का गुप्त नंबर है। यहाँ अभ्यास पिन डालिए: एक, दो, तीन, चार।",
  "help.what-pin.other":
    "पिन एक गुप्त नंबर है। यह पैसे भेजने के लिए लगता है, पैसे पाने के लिए नहीं। अपना असली पिन किसी को मत बताइए।",
  "help.real-pin":
    "अपना असली पिन यहाँ कभी मत डालिए, और किसी को मत बताइए। यहाँ सिर्फ़ अभ्यास पिन चलता है।",
  "help.mistake.typing": "कोई बात नहीं। 'मिटाएँ' दबाइए और फिर से लिखिए।",
  "help.mistake.review":
    "कोई बात नहीं, अभी पैसे नहीं गए हैं। ऊपर 'पीछे' दबाकर ठीक कर लीजिए।",
  "help.mistake.other":
    "कोई बात नहीं। यह सिर्फ़ अभ्यास है, यहाँ गलती से कोई नुकसान नहीं होता।",
  "help.stop":
    "ठीक है, आप कभी भी रुक सकते हैं। जब मन हो, इसे बंद कर दीजिए। आपका कोई पैसा नहीं कटेगा।",
  "help.not-understood":
    "माफ़ कीजिए, मैं समझ नहीं पाई। 'मदद' दबाकर फिर से पूछिए, या 'फिर से सुनें' दबाइए।",

  // Help: when something goes wrong with the mic or the connection.
  "help.allow-mic": "फ़ोन माइक के लिए पूछे, तो 'Allow' या 'अनुमति दें' दबाइए।",
  "help.no-mic": "माइक चालू नहीं हुआ। कोई बात नहीं, आप पाठ जारी रखिए।",
  "help.silence": "आपकी आवाज़ नहीं आई। 'मदद' दबाकर थोड़ा ज़ोर से बोलिए।",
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
  "send-money.help.how-much": "इस पाठ में रकम पचास रुपये है।",
  "send-money.help.mistake.person":
    "कोई बात नहीं। अब रमेश किराना स्टोर वाला नाम दबाइए।",
} as const;

export type GuidanceId = keyof typeof guidance;
