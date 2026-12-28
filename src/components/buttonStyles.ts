const focusRing =
  "focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** The one main action on a screen, always at the bottom. Works on both buttons and links. */
export const mainButton = `flex min-h-16 w-full items-center justify-center rounded-2xl bg-brand px-6 py-2 text-center text-2xl font-extrabold text-white shadow-card active:bg-brand-dark ${focusRing}`;

/** Back, listen again and stop: always there, but never the thing to press next. */
export const quietButton = `flex min-h-14 min-w-14 flex-col items-center justify-center gap-1 rounded-xl px-2 text-lg leading-none font-semibold whitespace-nowrap text-brand-dark active:bg-practice ${focusRing}`;

/** Choices and other supporting buttons. */
export const plainButton = `min-h-14 rounded-2xl border-2 border-brand bg-white font-extrabold text-brand-dark shadow-card active:bg-practice ${focusRing}`;

/** The same with a soft edge, for names and number keys inside the practice app. */
export const appButton = `min-h-14 rounded-2xl border-2 border-line bg-white font-extrabold text-brand-dark shadow-card active:bg-practice ${focusRing}`;
