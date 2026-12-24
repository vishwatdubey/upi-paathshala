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
} as const;

export type GuidanceId = keyof typeof guidance;
