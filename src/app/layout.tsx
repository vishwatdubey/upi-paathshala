import type { Metadata } from "next";
import { Mukta } from "next/font/google";
import "./globals.css";

const hindiFont = Mukta({
  variable: "--font-hindi",
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "800"],
});

export const metadata: Metadata = {
  title: "UPI पाठशाला",
  description: "नकली पैसों से UPI चलाने का अभ्यास करें। यह पेमेंट ऐप नहीं है।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hi" className={`${hindiFont.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        {/* Lives in the layout so that every screen always shows it. */}
        <p className="sticky top-0 z-10 bg-practice px-4 py-3 text-center text-xl font-extrabold">
          सिर्फ़ अभ्यास, असली पैसे नहीं
        </p>
        {children}
      </body>
    </html>
  );
}
