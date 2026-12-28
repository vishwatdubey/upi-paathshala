import Link from "next/link";
import { mainButton } from "@/components/buttonStyles";
import { currentLanguage } from "@/languages/current";
import { writtenText } from "@/languages/text";

/** A wrong address: nothing to read, just the way home. */
export default async function NotFound() {
  const { buttons, screen } = writtenText(await currentLanguage());
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between px-4 pt-6 pb-3">
      <h1 className="text-center text-5xl leading-tight font-extrabold text-brand">
        {screen.appName}
      </h1>
      <Link href="/" className={mainButton}>
        {buttons.home}
      </Link>
    </main>
  );
}
