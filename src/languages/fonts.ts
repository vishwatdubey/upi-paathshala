import { Mukta } from "next/font/google";

/**
 * One font per script. Each language file names the one it needs. All of them
 * use the same variable, so nothing else changes.
 *
 * Next.js preloads every font in the project on every page. With one font that
 * is right. Before adding a second, give all of them `preload: false`: then the
 * phone downloads only the one its page uses. A test checks this.
 */
const mukta = Mukta({
  variable: "--font-text",
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "800"],
});

export const fonts = {
  /** Hindi, Marathi, English and Hinglish. */
  mukta: mukta.variable,
};

export type FontName = keyof typeof fonts;
