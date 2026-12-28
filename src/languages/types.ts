import type { GuidanceId } from "@/lessons/guidance";
import type { HelpQuestion } from "@/lessons/helpQuestions";
import type { MicSteps } from "@/lessons/micHelp";
import type { people as lessonPeople } from "@/lessons/sendMoney";
import type { TestName, tests } from "@/lessons/soloTest";
import type { FontName } from "./fonts";

/**
 * What one language file must hold. Everything is required, so TypeScript fails
 * if a language misses a line, a button or a name.
 *
 * Numbers she has to use are also written in digits, in brackets: चालीस (40)
 * रुपये. The voice leaves those out.
 */

/** Two versions only when the voice needs other letters than the screen. */
export type Text = string | { show: string; say: string };

export type Line =
  | string
  | {
      show: string;
      /** What the voice says. Leave out if it is the same. */
      say?: string;
      /**
       * Written instead of `show` where the screen already shows the rest. The
       * voice and screen readers still give the full line.
       */
      short?: string;
    };

/** A text with a gap that the code fills, for example "{n} मिनट". */
export type WithGap<Name extends string> = `${string}{${Name}}${string}`;

/** Buttons a line may quote. The line takes the label from here, so the two always agree. */
type Buttons = {
  start: Text;
  carryOn: Text;
  seeResults: Text;
  learnSendMoney: Text;
  learnSpotScam: Text;
  newPerson: Text;
  language: Text;

  back: Text;
  listenAgain: Text;
  stopHere: Text;
  help: Text;
  /** On the help button while the mic opens and while help is thinking. */
  wait: Text;
  /** On the help button while she speaks. */
  doneSpeaking: Text;

  next: Text;
  sendMoney: Text;
  looksRight: Text;
  erase: Text;
  again: Text;
  home: Text;

  openLink: Text;
  closeMessage: Text;
  refuse: Text;
  enterPin: Text;
  yes: Text;
  no: Text;

  /** The two answers to "stop here?". */
  stay: Text;
  stop: Text;
  deleteResults: Text;
  keepResults: Text;
};

/** Menu names on the phone itself, as phones show them in this language. */
type PhoneMenus = {
  allow: Text;
  settings: Text;
  siteSettings: Text;
  websiteSettings: Text;
  microphone: Text;
};

export type PersonId =
  | (typeof lessonPeople)[number]["id"]
  | (typeof tests)[TestName]["people"][number]["id"];

/** Labels and names, ready to be put inside a line. */
export type Names = {
  button: Record<keyof Buttons, string>;
  phone: Record<keyof PhoneMenus, string>;
  person: Record<PersonId, string>;
};

/** Written on screen only, never spoken and never quoted in a line. */
export type ScreenText = {
  practiceOnly: string;
  appName: string;
  welcome: string;

  practiceApp: string;
  pretendBalance: string;
  allPretend: string;
  name: string;
  amount: string;
  practicePin: WithGap<"pin">;
  notRealPin: string;
  /** For screen readers. */
  pinTyped: WithGap<"typed"> & WithGap<"total">;

  unknownNumber: string;
  /** Under the prize on the scam page. */
  pinForPrize: string;
  pinQuestion: string;
  inRealLife: readonly [string, string, string, string];

  listening: string;
  doNotSayPin: string;
  thinking: string;

  forHelper: string;
  before: string;
  after: string;
  finished: string;
  mistakes: string;
  time: string;
  minutes: WithGap<"n">;
  seconds: WithGap<"n">;
  avoidedScam: string;
  notKnown: string;
  resetQuestion: string;
  resetWarning: string;

  chooseLanguage: string;
  /** Asked when she changes language after the first test. */
  startOverQuestion: WithGap<"language">;
  startOverWhy: string;
  startOver: WithGap<"language">;
  keepLanguage: WithGap<"language">;
};

/** The exact settings sent with every line. Changing one means making all audio again. */
export type VoiceSettings = {
  model: string;
  language_code: string;
  speaker: string;
  pace: number;
  speech_sample_rate: number;
  output_audio_codec: "mp3";
};

export type Language = {
  /** In its own script, for the language list. */
  name: string;
  /** For the page's `lang`, so screen readers and browsers know the language. */
  htmlLang: string;
  font: FontName;

  /** For the help button. Used on our server only. */
  speech: {
    /** Sarvam's code for speech to text. */
    languageCode: string;
    /** In English, for the AI: what learners speak. */
    spokenIn: string;
    /** Words that speech to text should expect. */
    keyTerms: readonly string[];
    /** Ways a learner may ask each question. */
    examples: Record<Exclude<HelpQuestion, "not-understood">, string>;
  };

  /** The browser tab and search results. */
  titles: {
    description: string;
    sendMoney: string;
    spotScam: string;
    alone: string;
    results: string;
  };
  buttons: Buttons;
  phoneMenus: PhoneMenus;
  /** `initial` is the letter in the circle beside the name. */
  people: Record<PersonId, { name: Text; initial: string }>;
  screen: ScreenText;
  scamMessages: Record<"lesson" | TestName, string>;
  micSteps: (names: Names) => Record<MicSteps, readonly string[]>;
  lines: (names: Names) => Record<GuidanceId, Line>;
} & (
  | {
      /**
       * Both are shown to learners. "beta" has a label beside its name: its text
       * was reviewed line by line against the Hindi, but no fluent speaker has
       * checked it. "ready" is only for a language a fluent speaker has checked.
       */
      status: "beta" | "ready";
      voice: VoiceSettings;
    }
  | {
      /** Shown only in `npm run dev`. */
      status: "draft";
      /** Null until a voice has been chosen. */
      voice: VoiceSettings | null;
    }
);
