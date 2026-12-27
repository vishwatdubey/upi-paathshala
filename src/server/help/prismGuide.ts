import type { HelpQuestion } from "@/lessons/helpQuestions";
import type { HelpScreen } from "@/lessons/helpScreens";

/** What we tell Prism. Learners never see any of this. */

export const instructions =
  "An elderly learner in India is practising a UPI payment with pretend money and asked for help, usually in Hindi. Which kind of help do they want on this screen?";

export const screenMeanings: Record<HelpScreen, string> = {
  "send-money.intro": "Start of the lesson. The only action is a button to begin.",
  "send-money.home": "Home screen of the practice app. The only action is the 'send money' button.",
  "send-money.person": "Choosing which person or shop to send money to, from three names.",
  "send-money.amount": "Typing how many rupees to send, then pressing 'go ahead'.",
  "send-money.review": "Checking the name and the amount before paying.",
  "send-money.pin": "Typing the practice PIN that is shown on the screen.",
  "send-money.done": "The lesson is finished.",
};

/** When each question applies, with ways a learner may say it. */
export const questionMeanings: Record<HelpQuestion, string> = {
  "press-now":
    "They want to know what to do or press next. For example: अब क्या करूँ? कौन सा बटन दबाऊँ? आगे कैसे जाऊँ?",
  repeat:
    "They want the last instruction said again, because they did not hear or follow it. For example: फिर से बोलिए। क्या कहा? सुनाई नहीं दिया।",
  "this-screen":
    "They want to know what this screen is or what it is for. For example: यह क्या है? यहाँ क्या होता है? यह कौन सा पन्ना है?",
  "real-money":
    "They ask if this is real or pretend, or if their own money will be cut. For example: क्या ये असली पैसे हैं? मेरे पैसे कट जाएँगे क्या?",
  "name-right":
    "They ask which name is correct, or who the money goes to. For example: नाम सही है क्या? किसको भेजना है? कौन सा नाम चुनूँ?",
  "how-much":
    "They ask what amount to send. For example: कितने पैसे भेजने हैं? कितना लिखूँ?",
  "what-pin":
    "They ask what a PIN is, or which PIN to type here. For example: पिन क्या होता है? कौन सा पिन डालूँ? पिन कितना है?",
  "real-pin":
    "They ask about using their own real bank or ATM PIN here. For example: अपना असली पिन डालूँ? एटीएम वाला पिन डाल दूँ?",
  mistake:
    "They say they did something wrong in this practice lesson and want to fix it. For example: गलती हो गई। गलत बटन दब गया। गलत लिख दिया, कैसे मिटाऊँ?",
  stop:
    "They want to stop, leave or take a break. For example: बंद करना है। मुझे नहीं करना। बाद में करूँगा।",
  "not-understood":
    "Anything else: unclear or unfinished words, another topic, or a problem with a real payment, bank or fraud outside this lesson.",
};
