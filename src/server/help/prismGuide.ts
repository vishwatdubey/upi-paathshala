import type { Language } from "@/languages/types";
import type { HelpQuestion } from "@/lessons/helpQuestions";
import type { HelpScreen } from "@/lessons/helpScreens";

/** What we tell Prism. Learners never see any of this. */

export function instructionsFor(spokenIn: string): string {
  return `An elderly learner in India is practising with a pretend UPI app, either paying a shop or spotting a scam message, and asked for help, usually in ${spokenIn}. Which kind of help do they want on this screen?`;
}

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

/** When each question applies. The ways a learner may say it are in the language files. */
export const questionMeanings: Record<HelpQuestion, string> = {
  "press-now":
    "They want to know what to do or press next, or say they do not understand what to do.",
  repeat:
    "They want the last instruction said again, because they did not hear or follow it.",
  "this-screen":
    "They want to know what this screen is or what it is for. Never use this if they ask what to do.",
  "real-money":
    "They ask if this is real or pretend, or if their own money will be cut.",
  "name-right":
    "They ask which name is correct, or who the money goes to.",
  "how-much":
    "They ask what amount to send.",
  "what-pin":
    "They ask what a PIN is, or which PIN to type here.",
  "real-pin":
    "They ask about using their own real bank or ATM PIN here.",
  "is-it-true":
    "They ask if the prize, message, link or sender is true or can be trusted.",
  mistake:
    "They pressed or typed something wrong on this practice screen and want to fix it. Never use this if they say their real money has gone.",
  "lost-money":
    "They say real money has gone from their own account, or that they gave their real PIN to someone, even if they call it their mistake.",
  stop:
    "They want to stop, leave or take a break.",
  "not-understood":
    "Anything else: unclear or unfinished words, another topic, or a question about a real bank or payment where no money was lost.",
};

/** The same, with ways to say each one in her language. */
export function meaningsFor(examples: Language["speech"]["examples"]): Record<HelpQuestion, string> {
  const meanings = { ...questionMeanings };
  for (const [question, said] of Object.entries(examples)) {
    meanings[question as keyof typeof examples] += ` For example: ${said}`;
  }
  return meanings;
}
