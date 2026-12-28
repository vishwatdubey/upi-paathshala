import { type GuidanceId, guidanceIds } from "@/lessons/guidance";
import type { MicSteps } from "@/lessons/micHelp";
import type { Language, Line, Names, PersonId, ScreenText, Text } from "./types";

/** Turns a language file into what the screens write and what the voice says. */

/** Everything the browser needs in one language. Plain data, so the server can send it. */
export type LanguageText = {
  buttons: Names["button"];
  people: Record<PersonId, { name: string; initial: string }>;
  screen: ScreenText;
  scamMessages: Language["scamMessages"];
  micSteps: Record<MicSteps, readonly string[]>;
  lines: Record<GuidanceId, WrittenLine>;
};

export type WrittenLine = {
  /** The full line, for screen readers. */
  full: string;
  /** Written instead, where the screen already shows the rest. */
  short?: string;
};

/** What is written on screen for a line. */
export function written({ full, short }: WrittenLine): string {
  return short ?? full;
}

type Way = "show" | "say";

function pick(text: Text, way: Way): string {
  return typeof text === "string" ? text : text[way];
}

function mapValues<Key extends string, From, To>(
  from: Record<Key, From>,
  change: (value: From) => To,
): Record<Key, To> {
  return Object.fromEntries(
    Object.entries<From>(from).map(([key, value]) => [key, change(value)]),
  ) as Record<Key, To>;
}

function namesOf({ buttons, phoneMenus, people }: Language, way: Way): Names {
  return {
    button: mapValues(buttons, (text) => pick(text, way)),
    phone: mapValues(phoneMenus, (text) => pick(text, way)),
    person: mapValues(people, ({ name }) => pick(name, way)),
  };
}

export function writtenText(language: Language): LanguageText {
  const names = namesOf(language, "show");
  return {
    buttons: names.button,
    people: mapValues(language.people, ({ name, initial }) => ({
      name: pick(name, "show"),
      initial,
    })),
    screen: language.screen,
    scamMessages: language.scamMessages,
    micSteps: language.micSteps(names),
    lines: mapValues(language.lines(names), (line: Line) =>
      typeof line === "string" ? { full: line } : { full: line.show, short: line.short },
    ),
  };
}

/** What the voice says for every line: never the digits in brackets. */
export function spokenText(language: Language): Record<GuidanceId, string> {
  return mapValues(language.lines(namesOf(language, "say")), (line: Line) =>
    (typeof line === "string" ? line : (line.say ?? line.show)).replace(/ \([\d,]+\)/g, ""),
  );
}

/** The exact request behind every audio file. Changing one means making it again. */
export function voiceRequests(language: Language) {
  const { voice } = language;
  if (!voice) return null;
  const spoken = spokenText(language);
  return guidanceIds.map((id) => ({ id, request: { text: spoken[id], ...voice } }));
}

/** Fills the gaps in a text: fill("{n} मिनट", { n: 2 }). */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (gap, name) => String(values[name] ?? gap));
}
