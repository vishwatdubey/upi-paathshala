/**
 * Makes the review tables in /local/review/, from the language files. No web calls.
 *
 * npm run review                 one table with every language, for the user
 * npm run review -- gu mr        also one file each to send to a fluent speaker
 *
 * Every PIN, scam and 1930 line comes first, marked MUST CHECK.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { languages } from "../src/languages/all.ts";
import { spokenText, writtenText } from "../src/languages/text.ts";
import { looks, makeXlsx } from "./xlsx.mjs";

const folder = new URL("../local/review/", import.meta.url);
const englishNames = { gu: "Gujarati", mr: "Marathi" };

/** Every text of one language: id, where it is used, what is shown, what is said. */
function textsOf(language) {
  const text = writtenText(language);
  const spoken = spokenText(language);
  const both = (value) => (typeof value === "string" ? { show: value, say: value } : value);
  const all = [];
  const add = (id, where, value, say = "") => all.push({ id, where, show: value, say });
  const addEach = (id, where, values) => {
    for (const [name, value] of Object.entries(values)) {
      if (Array.isArray(value)) value.forEach((step, i) => add(`${id}.${name}.${i + 1}`, where, step));
      else add(`${id}.${name}`, where, value);
    }
  };
  for (const [id, { full }] of Object.entries(text.lines)) add(id, "Voice and screen", full, spoken[id]);
  addEach("scam", "Pretend scam message", text.scamMessages);
  for (const [group, where] of [["buttons", "Button"], ["phoneMenus", "Menu on the phone itself"]]) {
    for (const [name, value] of Object.entries(language[group])) {
      add(`${group}.${name}`, where, both(value).show, both(value).say);
    }
  }
  addEach("screen", "Written on screen", text.screen);
  addEach("steps", "Written on screen", text.micSteps);
  for (const [name, person] of Object.entries(language.people)) {
    add(`people.${name}`, "Person or shop", both(person.name).show, both(person.name).say);
  }
  addEach("titles", "Page title", language.titles);
  addEach("asks", "What a learner may ask (not shown)", language.speech.examples);
  return all;
}

const tables = Object.fromEntries(Object.entries(languages).map(([code, language]) => [code, textsOf(language)]));

/** Decided from the Hindi, so every language has the same list. */
const mustCheck = ({ id, show }) =>
  /पिन|धोख|ठग|1930|लिंक|संदेश|अनजान|इनाम|मना कर/.test(show.normalize("NFC")) ||
  /^(spot-scam|scam)\.|^screen\.inRealLife/.test(id);

const order = tables.hi.map((row, i) => ({ ...row, i, urgent: mustCheck(row) }));
order.sort((a, b) => Number(b.urgent) - Number(a.urgent) || a.i - b.i);
const mark = ({ urgent }) => (urgent ? { text: "MUST CHECK", look: looks.urgent } : "");

async function save(name, table) {
  const file = new URL(name, folder);
  await writeFile(file, makeXlsx(table));
  console.log(`${file.pathname}: ${table.rows.length} rows, ${order.filter(({ urgent }) => urgent).length} MUST CHECK`);
}

await mkdir(folder, { recursive: true });

const others = Object.keys(languages).filter((code) => code !== "hi" && code !== "en" && code !== "hinglish");
await save("all-languages.xlsx", {
  sheet: "All languages",
  note: ["Every text in the app. PIN, scam and 1930 lines come first. Words inside ' ' are button names."],
  columns: [
    { title: "Check", width: 11 },
    { title: "Id", width: 24 },
    { title: "Hindi", width: 44 },
    { title: "English", width: 44 },
    { title: "Hinglish show", width: 44 },
    { title: "Hinglish say", width: 44 },
    ...others.map((code) => ({ title: englishNames[code], width: 44 })),
  ],
  rows: order.map((row) => [
    mark(row),
    { text: row.id, look: looks.small },
    row.show,
    tables.en[row.i].show,
    tables.hinglish[row.i].show,
    tables.hinglish[row.i].say,
    ...others.map((code) => tables[code][row.i].show),
  ]),
});

for (const code of process.argv.slice(2)) {
  const name = englishNames[code];
  if (!name || !languages[code]) throw new Error(`No review file for ${code}`);
  await save(`${name.toLowerCase()}-check.xlsx`, {
    sheet: name,
    note: [
      `UPI Paathshala teaches elders to use UPI safely, with pretend money. Please check the ${name}: is it correct, polite and easy for an elder?`,
      `If a line is good, leave the green box empty. If not, write the full better line there. Example: ${tables[code].find(({ id }) => id === "buttons.next").show}`,
      "Please start with the MUST CHECK lines. Keep numbers and anything inside { } as they are. Words inside ' ' are button names.",
    ],
    columns: [
      { title: "Check", width: 11 },
      { title: "Hindi", width: 48 },
      { title: name, width: 48 },
      { title: "Correction", width: 48 },
      { title: "Where it is used", width: 18 },
      { title: "Id (leave this)", width: 22 },
    ],
    rows: order.map((row) => [
      mark(row),
      row.show,
      tables[code][row.i].show,
      { text: "", look: looks.fillIn },
      { text: row.where, look: looks.small },
      { text: row.id, look: looks.small },
    ]),
  });
}
