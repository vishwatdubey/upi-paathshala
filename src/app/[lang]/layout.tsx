import type { Metadata } from "next";
import { LanguageGate } from "@/components/LanguageMenu";
import { currentLanguage } from "@/languages/current";
import { fonts } from "@/languages/fonts";
import { LanguageProvider } from "@/languages/LanguageProvider";
import { shownLanguages } from "@/languages/shown";
import { writtenText } from "@/languages/text";
import "../globals.css";

/** Each language gets its own ready-made pages. `proxy.ts` picks which to show. */
export function generateStaticParams() {
  return shownLanguages().map(({ code }) => ({ lang: code }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { screen, titles } = await currentLanguage();
  return {
    title: { default: screen.appName, template: `%s | ${screen.appName}` },
    description: titles.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const language = await currentLanguage();
  const { code, htmlLang, font, screen } = language;
  return (
    <html lang={htmlLang} className={`${fonts[font]} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        {/* Lives in the layout so that every screen always shows it. */}
        <p className="sticky top-0 z-10 bg-practice px-4 py-2 text-center text-xl font-extrabold">
          {screen.practiceOnly}
        </p>
        <LanguageProvider code={code} text={writtenText(language)} choices={shownLanguages()}>
          <LanguageGate>{children}</LanguageGate>
        </LanguageProvider>
      </body>
    </html>
  );
}
