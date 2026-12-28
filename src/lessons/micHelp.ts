export type MicSteps = "help.mic.android" | "help.mic.iphone" | "help.mic.in-app";

/**
 * Which steps turn the mic on in this browser, or null if we are not sure. The
 * steps are in the language files.
 */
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
