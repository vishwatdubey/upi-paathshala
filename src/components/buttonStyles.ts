const focusRing =
  "focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** The one main action on a screen. Works on both buttons and links. */
export const mainButton = `flex min-h-16 w-full items-center justify-center rounded-2xl bg-brand px-6 py-3 text-center text-2xl font-extrabold text-white active:bg-brand-dark ${focusRing}`;

/** Choices, number keys and other supporting buttons. */
export const plainButton = `min-h-14 rounded-2xl border-2 border-brand bg-white font-extrabold text-brand-dark active:bg-practice ${focusRing}`;
