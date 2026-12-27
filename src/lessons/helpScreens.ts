import { steps as sendMoneySteps } from "./sendMoney";
import { steps as spotScamSteps } from "./spotScam";

/** Every screen that has help. Sent with a question, because answers depend on it. */
export const helpScreens = [
  ...sendMoneySteps.map((step) => `send-money.${step}` as const),
  ...spotScamSteps.map((step) => `spot-scam.${step}` as const),
];

export type HelpScreen = (typeof helpScreens)[number];

export function isHelpScreen(name: unknown): name is HelpScreen {
  return (helpScreens as readonly unknown[]).includes(name);
}
