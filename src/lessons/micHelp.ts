import type { GuidanceId } from "./guidance";

export type MicSteps = "help.mic.android" | "help.mic.iphone" | "help.mic.in-app";

/**
 * How to turn the mic on in this browser, or null if we are not sure. Written
 * with the menu names in Hindi and English, because phones here use both; the
 * voice says the same steps in Hindi.
 */
export const writtenMicSteps: Record<MicSteps, readonly string[]> = {
  "help.mic.android": [
    "माइक के लिए ऊपर तीन बिंदु ⋮ दबाइए",
    "सेटिंग (Settings)",
    "साइट सेटिंग (Site settings)",
    "माइक्रोफ़ोन (Microphone)",
    "यह साइट चुनकर अनुमति दें (Allow)",
  ],
  "help.mic.iphone": [
    "माइक के लिए पते के पास वाला मेनू बटन दबाइए",
    "वेबसाइट सेटिंग (Website Settings)",
    "माइक्रोफ़ोन (Microphone)",
    "अनुमति दें (Allow)",
  ],
  "help.mic.in-app": [
    "माइक के लिए कोने में तीन बिंदु दबाइए",
    "Chrome या Safari में खोलिए (Open in Chrome / Safari)",
    "फिर 'मदद' दबाइए",
  ],
} satisfies Partial<Record<GuidanceId, readonly string[]>>;

export function micStepsFor(userAgent: string): MicSteps | null {
  const isIphone = /iPhone|iPad|iPod/.test(userAgent);
  const isAndroid = /Android/.test(userAgent);
  // Apps often open links in a small browser of their own, without a mic.
  const isInApp =
    /WhatsApp|FBAN|FBAV|Instagram/.test(userAgent) ||
    (isAndroid && /; wv\)/.test(userAgent)) ||
    (isIphone && !/Safari\//.test(userAgent));

  if (isInApp && (isIphone || isAndroid)) return "help.mic.in-app";
  if (isIphone && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\//.test(userAgent)) return "help.mic.iphone";
  if (isAndroid && /Chrome\//.test(userAgent) && !/SamsungBrowser|EdgA|OPR|Opera|UCBrowser|MiuiBrowser|HeyTap|Vivo/.test(userAgent)) {
    return "help.mic.android";
  }
  return null;
}
