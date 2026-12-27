/** The only questions the help button can answer. The AI picks one of these ids. */
export const helpQuestions = [
  "press-now",
  "repeat",
  "this-screen",
  "real-money",
  "name-right",
  "how-much",
  "what-pin",
  "real-pin",
  "is-it-true",
  "mistake",
  "lost-money",
  "stop",
  "not-understood",
] as const;

export type HelpQuestion = (typeof helpQuestions)[number];

export function isHelpQuestion(id: unknown): id is HelpQuestion {
  return (helpQuestions as readonly unknown[]).includes(id);
}

/** What the server sends back. "silence" means the recording had no words in it. */
export type HelpReply = { result: HelpQuestion | "silence" };
