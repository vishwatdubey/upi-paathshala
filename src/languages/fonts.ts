import { Mukta, Mukta_Vaani } from "next/font/google";

/**
 * One font per script. Each language file names the one it needs. All of them
 * use the same variable, so nothing else changes.
 *
 * Next.js would preload every font here on every page, so all of them need
 * `preload: false`. Then the phone downloads only the one its page uses. A test
 * checks this.
 */
const mukta = Mukta({
  variable: "--font-text",
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "800"],
  preload: false,
});

const muktaVaani = Mukta_Vaani({
  variable: "--font-text",
  subsets: ["gujarati", "latin"],
  weight: ["400", "600", "800"],
  preload: false,
});

export const fonts = {
  /** Hindi, Marathi, English and Hinglish. */
  mukta: mukta.variable,
  /** Gujarati. From the same family, so it looks the same. */
  muktaVaani: muktaVaani.variable,
};

export type FontName = keyof typeof fonts;
