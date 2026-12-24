/**
 * The only place that decides right or wrong, shared by all lessons.
 * Plain fixed code: no AI, no storage, no logging.
 */

/** The pretend PIN shown on screen. The only PIN the site ever accepts. */
export const PRACTICE_PIN = "1234";

export function isRightChoice(chosenId: string, expectedId: string): boolean {
  return chosenId === expectedId;
}

export function isRightAmount(typed: string, expectedRupees: number): boolean {
  return typed !== "" && Number(typed) === expectedRupees;
}

export function isPracticePin(typed: string): boolean {
  return typed === PRACTICE_PIN;
}
