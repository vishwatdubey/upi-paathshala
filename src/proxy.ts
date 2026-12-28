import { type NextRequest, NextResponse } from "next/server";
import { LANGUAGE_COOKIE } from "@/languages/choice";
import { defaultLanguage } from "@/languages/codes";
import { isShown } from "@/languages/shown";

const YEAR_SECONDS = 365 * 24 * 60 * 60;

/**
 * Picks the language of every page. The pages are in `app/[lang]`, but the
 * address stays the same in all languages: /test/before, never /hi/test/before.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();

  // A link such as /?lang=en sets the language, then opens the plain address.
  const asked = url.searchParams.get("lang");
  if (asked !== null) {
    url.searchParams.delete("lang");
    const response = NextResponse.redirect(url);
    if (isShown(asked)) {
      response.cookies.set(LANGUAGE_COOKIE, asked, {
        maxAge: YEAR_SECONDS,
        sameSite: "lax",
        httpOnly: true,
      });
    }
    return response;
  }

  const saved = request.cookies.get(LANGUAGE_COOKIE)?.value;
  const language = isShown(saved) ? saved : defaultLanguage;
  url.pathname = `/${language}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything but our server route, Next.js's own files, and files with an ending.
  matcher: ["/((?!api/|_next/|.*\\.).*)"],
};
