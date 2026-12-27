import type { HelpQuestion } from "@/lessons/helpQuestions";
import type { HelpScreen } from "@/lessons/helpScreens";

/** What we tell Prism. Learners never see any of this. */

export const instructions =
  "An elderly learner in India is practising with a pretend UPI app, either paying a shop or spotting a scam message, and asked for help, usually in Hindi. Which kind of help do they want on this screen?";

export const screenMeanings: Record<HelpScreen, string> = {
  "send-money.intro": "Start of the lesson. The only action is a button to begin.",
  "send-money.home": "Home screen of the practice app. The only action is the 'send money' button.",
  "send-money.person": "Choosing which person or shop to send money to, from three names.",
  "send-money.amount": "Typing how many rupees to send, then pressing 'go ahead'.",
  "send-money.review": "Checking the name and the amount before paying.",
  "send-money.pin": "Typing the practice PIN that is shown on the screen.",
  "send-money.done": "The lesson is finished.",
  "spot-scam.intro": "Start of the scam lesson. The only action is a button to begin.",
  "spot-scam.message":
    "A pretend message from an unknown number says they won 2,000 rupees and must open a link and enter a PIN. They choose to open the link or close the message.",
  "spot-scam.page":
    "A pretend scam page asks for a PIN to receive 2,000 rupees. They choose to enter the PIN or refuse.",
  "spot-scam.rule": "A yes or no question: is a PIN needed to receive money?",
  "spot-scam.done": "The scam lesson is finished. Four safety tips are shown.",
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
  "is-it-true":
    "They ask if the prize, message, link or sender is true or can be trusted. For example: क्या यह सच है? सच में इनाम मिला है क्या? यह किसने भेजा है? कहीं धोखा तो नहीं?",
  mistake:
    "They pressed or typed something wrong on this practice screen and want to fix it. Never use this if they say their real money has gone. For example: गलती हो गई। गलत बटन दब गया। गलत लिख दिया, कैसे मिटाऊँ?",
  "lost-money":
    "They say real money has gone from their own account, or that they gave their real PIN to someone, even if they call it their mistake. For example: मेरे सच में पैसे चले गए। खाते से पैसे कट गए, अब क्या करूँ? मेरे साथ धोखा हो गया। गलती से किसी को असली पिन बता दिया।",
  stop:
    "They want to stop, leave or take a break. For example: बंद करना है। मुझे नहीं करना। बाद में करूँगा।",
  "not-understood":
    "Anything else: unclear or unfinished words, another topic, or a question about a real bank or payment where no money was lost.",
};
