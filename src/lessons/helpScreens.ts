import { steps } from "./sendMoney";

/** Every screen that has help. Sent with a question, because answers depend on it. */
const helpScreens = steps.map((step) => `send-money.${step}` as const);

export type HelpScreen = (typeof helpScreens)[number];

export function isHelpScreen(name: unknown): name is HelpScreen {
  return (helpScreens as readonly unknown[]).includes(name);
}
