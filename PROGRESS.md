# Progress

Read this first. Update it after each step.

## Done

### Step 1: Project setup and welcome screen
- Next.js app with TypeScript and Tailwind, installed with npm in this folder.
- Rules saved in `CLAUDE.md`.
- `.env.example` added; `.env.local` and `/local/` are ignored by git.
- Hindi welcome screen (`src/app/page.tsx`).
- The practice label is in `src/app/layout.tsx`, so every screen shows it.

### Step 2: Lesson 1, "send money" (written guidance only)
- Opens from the start button at `/lessons/send-money`. Seven screens, from intro to done.
- `src/lessons/guidance.ts`: every guidance line with a stable id, ready for audio files.
- `src/lessons/checks.ts`: all right/wrong checks, plus the practice PIN. Reuse for lessons 2 and 3.
- `src/lessons/sendMoney.ts`: this lesson's story, step order and state changes.
- `src/components/`: `LessonFrame` (back button, guidance, space for help), `NumberPad`, button styles.
- The PIN is checked on the fourth digit and cleared at once, right or wrong. It is never saved or logged.
- Next.js keeps page state after leaving, so the lesson clears itself on exit. New lessons must do the same.
- Taps within 0.4 seconds of a new screen are ignored, so a double tap cannot skip the name and amount check.
- Tested in headless Chrome at 360px wide: correct path, all three mistakes, back, restart, button heights.
- The user tested it by hand: the correct path and wrong name, amount and PIN all worked.

### Step 3, part A: Back button and small screens
- `src/lessons/useStepHistory.ts`: the phone's own back button goes back one step. Reuse for lessons 2 and 3.
- The browser's forward button or a reload cannot skip a check. Back from the first screen leaves the lesson.
- All lesson 1 screens fit 360x640 without scrolling, with buttons at least 56px tall.
- Tested in headless Chrome at 360x640: every screen's size, back, forward, reload, restart.

### Step 3, parts B and C: Hindi voice in lesson 1
- Voice picked by the user: `aparna_hi_customer`, `bulbul:v4-flash`, pace 0.9. ₹2 per 1,000 characters.
- `npm run voice` lists lines with no audio, or whose text or voice settings changed. It makes no calls.
- `npm run voice -- --max-calls N` makes them. Each line is one call, never retried. Ask the user before more than 5 calls.
- Audio is in `public/audio/<guidance id>.mp3`; `scripts/voice-record.json` remembers how each was made.
- `src/lessons/voice.ts`: one player for the whole site, so lines never overlap. Reuse for new lessons.
- `StartLink` starts the first line inside the tap, because phones block sound before one.
- "फिर से सुनें" is beside "पीछे" on every lesson screen. An equal space beside it is kept for the help button.
- Going back from the last screen, by phone or on screen, goes home.
- Tested in headless Chrome: every line, repeated mistakes, sound blocked until a tap, audio files missing.
- Playing a line makes no Sarvam call. Calls in this step: 12 (3 samples, 9 lines; one sample was reused).

### Step 4, parts A and B: Help button in lesson 1
- The user approved the Hindi lines. All are in `src/lessons/guidance.ts`.
- `src/lessons/helpQuestions.ts`: the fixed list of 11 question ids. `sendMoneyHelp.ts`: our answer for each id on each screen.
- `src/lessons/helpSettings.ts`: every number to tune, including the two cut-offs (top score 0.5, lead 0.2).
- `src/lessons/useHelp.ts`: the button's states, the 10-second reminder and all failure messages. It cannot move the lesson.
- `src/lessons/recorder.ts`: stops after 2 quiet seconds, a tap, or 15 seconds. Gives up after 7 seconds of silence and sends nothing.
- `src/app/api/help/route.ts`: recording in, one question id out. Saves and logs nothing. Recordings up to 500 KB. Question limits: see step 5.
- `src/server/help/pickQuestion.ts`: an unknown id, a low score or two close scores become "not understood".
- `<SendMoneyLesson helpOn={false} />` turns off help, the teaching line and the reminder, for the "alone" tasks.
- Any playing line is stopped before the mic starts. The mic goes off when the screen changes or the learner leaves.
- Tested in headless Chrome at 360x640 with a pretend mic, plus the server route directly, using pretend replies (now removed).

### Step 4, part C: Real help in lesson 1
- The 27 help lines now have audio: 27 calls, 1,636 characters, about ₹3.27.
- `src/server/help/sarvam.ts`: the only file that calls Sarvam. Two calls per question, never retried, 10 seconds for both.
- Speech to text: `saaras:v4`, REST, `hi-IN`, ₹0.49 a minute. Picking the id: `sarvam-prism`, `POST /v2/systemone`, a `choice` question, ₹4 per 10 lakh tokens.
- `src/server/help/prismGuide.ts`: what each question id means, with example phrases. Widen these if a fair question is missed.
- While developing, the terminal prints only the chosen id and its top two scores, never what was said.
- Backup only, not built: `sarvam-105b` chat with a strict JSON list of ids, if Prism does badly in Hindi.
- Tested with a pretend Sarvam: low and close scores, silence, errors, a slow reply. No retries, no spoken words in the log.
- Two real requests with our own saved lines chose the right id, at 0.93 and 0.95, in under a second.
- The user tried it with their own voice and said it works fine. The cut-offs were kept.
- Real help requests while testing: we agreed on 10 (2 by us, up to 8 by the user). Ask before making more. This is not in the code.

### Step 5, part A: Ready to go online
- No key or `.env` file is in any commit. `?fake=` does nothing in the production build.
- `src/server/help/limits.ts`: 20 questions per visitor per 10 minutes, 100 a day for everyone, reset at midnight in India.
- Each question is counted before any Sarvam call, in Upstash Redis (free plan, plain web requests, no package added).
- Live site: if Upstash is missing or down, help is blocked. `npm run dev` uses the in-memory visitor limit only, never Upstash.
- `HELP_LIMIT_PER_VISITOR` and `HELP_LIMIT_PER_DAY` in Vercel's settings change the limits. Redeploy after changing them.
- When blocked, the learner gets the usual "help not available" message and the lesson goes on. The log says only why.
- Upstash holds only counts and a scrambled visitor address, never recordings or words.
- `npm test`: 21 tests of the help route in `tests/`, with pretend Upstash and Sarvam. No web calls.
- Also checked on the production build with a real local Redis: exactly 20 and 100 with everyone asking at once.
- Checked in headless Chrome: the message shows and the lesson goes on, with Upstash not set up and with the daily total reached.
- Sarvam lists both WebM (Android, newer iPhones) and MP4 (older iPhones) as supported. Not tried with a real iPhone recording.
- Sarvam calls in this step: none.

### Step 5, part B: Live on Vercel
- Live at https://upi-paathshala.vercel.app. A push to `main` updates it, so ask the user before every push.
- The user tested on a Pixel 7a in Chrome: lesson 1 and help work. With test limits of 2 and 3, help stopped as expected. Now set to 20 and 100.

### Step 6: Lesson 2, "spot a prize scam", and mic steps
- Opens from the second button on the welcome page, at `/lessons/spot-scam`. Five screens: intro, message, fake page, one question, real-life advice with 1930.
- `src/lessons/spotScam.ts`: the rules. It keeps the path taken, because closing the message skips the fake page.
- There is no number pad in this lesson, so nobody can type a real PIN. Choosing "पिन डालें" is the mistake.
- `src/lessons/useLesson.ts`: voice, help, back buttons, double-tap guard and clearing up, now shared by both lessons. Use it for new lessons.
- `src/lessons/helpAnswers.ts`: how a lesson lists its help answers. Every lesson must answer every question id.
- Two new question ids, in both lessons: `is-it-true` and `lost-money` (call 1930 and the bank).
- `pickQuestion.ts`: "mistake" becomes "lost-money" if lost-money scores even 0.05, so someone who lost real money is not told it is only practice.
- `src/lessons/micHelp.ts`: when the mic is blocked, steps for Android Chrome, iPhone Safari or a browser inside another app. Menu names are written in Hindi and English. Other browsers get only the old line.
- A PIN is also used to check the balance, so never write that it is only for sending money. A test checks this.
- Sarvam calls: 17 voice lines (1,768 characters, about ₹3.54) and 2 real questions, typed not spoken, sent only to Prism. Scores: is-it-true 0.90, lost-money 0.84.
- `npm test` now has 34 tests. Both lessons were also run in headless Chrome at 360x640: every path, wrong choice, back, help answer and all three mic steps.
- Pushed and live. The user tested it on the laptop and everything worked.

### Step 7: Before test, after test and results
- Path: before test, lesson 1, lesson 2, after test, results. The large welcome button always opens the next part. Both lessons still open on their own.
- `src/lessons/soloTest.ts`: both tests' details and rules. `src/app/test/SoloTest.tsx` shows them, at `/test/before` and `/test/after`. A test opens only at its place in the path.
- No help, reminder, hint or correction. The task is spoken once. It stays written on top until she has paid. The scam message comes only after the payment, by itself: in the middle of it, the user found it confusing. Scam messages are read out as "संदेश में लिखा है", never as our advice.
- The right name is third in the before test, first in the after test, and second in lesson 1.
- Mistakes: wrong name, wrong amount (once each, only if she paid that way), and each wrong four-digit PIN. Giving the scam the PIN is recorded separately.
- End of the before test: if everything was right (no mistakes, scam avoided, link not opened), it says so and offers `आगे बढ़ें` to practise or `घर जाएँ`. Anyone else gets the same thanks as before, with no word about a mistake. If she stopped the test, `घर जाएँ` is there too.
- Opening the scam's link is not counted as a mistake, but then nothing says "all correct", even if she refuses or goes back. The user found this. The same goes for "right both times" on the results, if she opened the link in the second test.
- In every written line, a number she has to use is also in digits: चालीस (40) रुपये. The digits are not spoken (`spokenText` in `guidance.ts`), so no audio was remade.
- `यहीं रुकें` is in both lessons too, next to help. It asks first, then goes home. `जारी रखें` opens that lesson again from its start. On a lesson's last screen it goes home at once, and the lesson counts as done. The rules are in `useLesson.ts`. No new audio.
- `यहीं रुकें` is also on the first slide of both tests, because the text there mentions it. The test has not begun, so it asks, goes home and saves nothing, and that test is still next. From the second slide on, stopping saves the test as stopped.
- A tap within 0.4 seconds of a new screen is ignored (`useDoubleTap.ts`), so a double tap cannot skip an ending or delete the results. Any new screen with its own buttons needs it too.
- Time runs from the practice app's first screen until she pays or stops, and pauses while the page is hidden.
- `src/lessons/results.ts`: what we may say. "Faster" needs both finished, no more mistakes, and at least 20% less time, and is never said if she gave the scam a PIN. It never says she did worse.
- `src/lessons/progress.ts`: the only thing saved, in the browser's own storage: the place in the path and five results per test. Nothing is sent to us.
- Results screen: `सहायक के लिए` is closed at first, with the before and after table and the reset button. Reset first reminds the helper to take a screenshot. Reset is also on the welcome page once something is saved.
- `/dev/results` shows every results message with made-up results from `src/lessons/resultCases.ts`. Files named `.dev.tsx` are pages only in `npm run dev` (`next.config.ts`), so the live build does not contain it.
- `src/components/PaymentParts.tsx` and `ScamParts.tsx`: screens shared by lessons and tests. Reuse for lesson 3.
- 20 voice lines: 20 calls, about 1,300 characters, about ₹2.60. No other Sarvam calls.
- `npm test` now has 71 tests. The full path, stopping, back, reset, every results message and both lessons were run in headless Chrome at 360x640.
- Pushed and live on 27 December 2026. The user tested it on the laptop. Later tried on a real phone.

### Step 8: A glow on the one button to press
- Why: the user watched their mother use the app. On screens with one button, it was not clear what to do once the voice stopped.
- Glows only on: both lessons' first screens, lesson 1's `पैसे भेजें` and `सही है`, and `आगे बढ़ें` at the end of each lesson when the path goes on. Later added, as the user asked for it everywhere it fits: the first slide of both tests, their `पैसे भेजें` (the user decided this: one button, and it gives no answer away), the thank-you after the first test when `आगे बढ़ें` is the only button, and `घर जाएँ` on the results.
- Never glows: choices, the scam message and fake page, the question, "stop here?", number pads, `फिर से करें`, the top buttons, the home page (no voice there) and everything else during a test's task, also `सही है`, because she must check the payment alone. When the first test ends with both `आगे बढ़ें` and `घर जाएँ`, neither glows. The amount screen is left out because she must type first.
- `src/lessons/useGlow.ts`: the list of allowed screens. A new screen does not glow until it is added there. Add only screens with one way on and nothing to choose or type.
- It starts 0.3 seconds after the last voice line ends, about 1 second on and 1 second off. It stops while the voice speaks again, while help is listening or thinking, and during the 10-second reminder.
- `voice.ts` now says when the voice is done (`isVoiceBusy`). A missing file or blocked sound counts as done at once, a line that never starts after 5 seconds.
- The look is in `globals.css`: only a shadow, so nothing moves. With reduced motion on, it is a steady highlight.
- No new audio and no Sarvam calls. `npm test` now has 82 tests (`tests/glow.test.mjs` is new). Also watched in headless Chrome with the real audio, missing audio, stuck audio, blocked sound and reduced motion.
- Pushed on 28 December 2026. The user tried it on the laptop. Later tried on a real phone.

### Step 9: New look for every screen
- Only the look changed. Lesson steps, checks, help, results rules and audio are the same. No Sarvam calls, no new dependencies.
- `src/components/Teacher.tsx`: our own drawing of the teacher. Small beside her speech bubble, large where there is only her to listen to. Sound waves show while the voice plays. Her face never changes, so she cannot give an answer away. She is not on the tests' scam screens.
- `LessonFrame.tsx`: quiet top buttons (icon and label), the speech bubble, and `layout`: `small`, `large`, `festive` (with a garland) or `pad` (number pads, which leave the least room). Use it for new screens.
- The main button is always at the bottom. Two choices sit side by side and look the same.
- `PaymentParts.tsx`: the practice looks like a phone app, with a pretend balance of ₹1,000. New written words: "नकली बैलेंस" (no audio).
- `drawings.tsx` and `icons.tsx`: our own pictures. The shop picture is only in lesson 1, after the right name is chosen. The list of names and both tests show letter circles, because a shop picture would give the right name away. A test checks this.
- `ScamParts.tsx`: the message looks like any phone message, with the time 10:30 in the lesson and both tests. No warning signs.
- In lesson 2, the bubble over the message shows only "क्या करना ठीक रहेगा?" (`writtenText` in `guidance.ts`). The voice and screen readers still give the full line.
- Garland: on finished lessons, on every ending of the first test (so it says nothing about how she did), and on results only if she improved or was right both times, and did not give the scam her PIN. Ticks only beside real improvements.
- On the results, opening `सहायक के लिए` hides her own results until it is closed, so the table fits.
- Colours, shadows and the `tall:` variant (phones at least 740px high get larger text and pictures) are in `globals.css`.
- When the mic is blocked, the steps get the whole width. Above a number pad only the steps are written; the voice still says the full line.
- `npm test` now has 84 tests. Checked in headless Chrome at 360x640 and 412x800: every screen, mistake, result, help answer and mic step. Nothing is cut off and nothing needs scrolling. Also the glow and reduced motion.
- Pushed to `main`. Later tried on a real phone.

### Step 10, part A: Ready for more languages (merged into `main`)
- Plan, in the user's order: English, Hinglish, Gujarati, Marathi. No other language yet. Part B: their text. Part C: their voices. Part D, after the submission: a command that drafts a new language. Stop after each part.
- `src/languages/hi.ts` holds every word and setting that changes with language. `types.ts` lists what a language must have, and TypeScript fails if anything is missing. A test fails if Hindi or any other Indian script is written anywhere else in `src/`.
- To add one: its file, its code in `codes.ts`, one line in `all.ts`. A test checks each file.
- Lines are written as `'${button.next}'`, so a line always names a button by its own label. Names of people and phone menus work the same way.
- A line or label can be `{ show, say }` when the voice needs other letters than the screen. `short` is the shorter written version (only the scam message). Digits in brackets are still never spoken.
- `status` is `draft`, `beta` or `ready` (see part C). Drafts exist only in `npm run dev`: the live build has no pages for them, and links and help refuse them.
- Pages are in `src/app/[lang]`, ready-made for each language. `src/proxy.ts` picks one, so addresses did not change. The choice is a cookie, set by `/?lang=en`, which the language list uses too. The browser gets only the words of its own language.
- The language button is on the home page, but only when there are two languages or more to choose. So today it shows nowhere.
- Both tests must be in the same language. Progress remembers it, and older progress counts as Hindi. Changing it between the two tests asks first, by the button or by a link. After both tests nothing is asked.
- New Hindi words, written only, no audio, approved by the user: `chooseLanguage`, `startOver...` and `keepLanguage` in `hi.ts`.
- Help sends the language. The server uses its speech code, key terms and example questions. Our answers are still fixed lines.
- Audio is in `public/audio/hi/`. `voice-record.json` is grouped by language. To make audio: `npm run voice -- --lang en --max-calls N`. A test checks that every Hindi request is exactly the recorded one, so nothing was remade.
- Fonts are in `fonts.ts`. Mukta is the only one now. Before adding a second, all need `preload: false`, or every phone downloads every font. A test checks this.
- A wrong address now shows the app name and `घर जाएँ`, not an English message.
- Compared with the version before, in headless Chrome at 360x640 and 412x800: every screen, help answer and mic step has the same picture, words, page title and audio. The only difference: one dot in two pictures, by 1 part in 255, which Chrome also does between two runs of the old version.
- Tried with two pretend languages, not kept: one with other letters, to find words left in the code (none), and one with a Tamil font.
- No Sarvam calls, no new dependencies. `npm test` now has 101 tests.

### Step 10, part B: Text in more languages (merged into `main`)
- `en.ts`, `hinglish.ts`, `gu.ts` and `mr.ts` are written, all `draft`, with no voice yet. The user has since approved the text for making voices, after the fixes in part C.
- The practice label is now in the learner's own language. The user asked for this, and `CLAUDE.md` says so.
- Hinglish: `show` is in English letters, `say` has Hindi words in Devanagari and English words in English letters. A test checks this. Its speech code is `hi-IN`. Sarvam also has a `codemix` mode: look at it in part C.
- English has no short forms such as "don't". They are harder to follow, and the test for button names reads the `'`.
- English letters are wider than Hindi ones. So in these two languages the lines sit closer (`globals.css`), and a long shop name is a little smaller (`PaymentParts.tsx`). The top buttons must be short: "Repeat" and "Stop".
- Gujarati uses Mukta Vaani, from the same family as Mukta. With two fonts, none is preloaded, so on a slow connection the phone's own font may show for a moment first, in Hindi too.
- Gujarati says `અસલી` for "real", because `સાચો પિન` could also mean "the correct PIN". Marathi is written the way it is spoken (`केलं`, not `केले`). Menu names in both are the ones Chrome uses. The iPhone ones are not checked.
- For every language, `tests/languages.test.mjs` checks that the numbers match Hindi, in words and in digits, and that nothing says a PIN is only for sending money. A new language needs its line in `checks` there.
- `npm run review -- gu mr` makes the review files in `/local/review/` from the language files, with the PIN, scam and 1930 lines first: `all-languages.xlsx` for the user, and `gujarati-check.xlsx` and `marathi-check.xlsx` to send to friends. No web calls. Running it again replaces them, so first save any file with corrections under another name.
- Checked in headless Chrome at 360x640 and 412x800, all four languages: every screen, help answer and mic step fits. Hindi screens and mic steps are the same as before, except the language button on the home page in `npm run dev`. The live build still has only Hindi. No Sarvam calls, no new dependencies. `npm test` now has 141 tests.

### Step 10, part C: Text fixes, Beta label and voices (merged into `main`)
- The user's fixes to Hinglish, Gujarati and Marathi lines are in. Gujarati now says `કરિયાણા` for the shop, also in the key terms.
- New status `beta`, between `draft` and `ready`. It is on the live site and works fully, with a small "Beta" label beside its name in the language list. It means no fluent speaker has checked it, only that its text was reviewed line by line against the Hindi.
- Statuses are set, as the user asked: English and Hinglish `ready`, Gujarati and Marathi `beta`. Never write that a native speaker checked a beta language.
- On small phones, the amount on the "check" screen is a little smaller when the shop's name is long, so the longer Hinglish help answer fits.
- Tried in a throwaway live build with those final statuses: all five languages open, and only Gujarati and Marathi show "Beta". The changed languages' screens and help answers fit at 360x640 and 412x800. `npm test` now has 142 tests.
- 8 voice samples of the "check name and amount" line, two for each language, at pace 0.9: 8 calls, 884 characters, about ₹1.77. They are in `/local/voice-samples/`, with the exact requests in `requests.json`. A chosen sample can be reused as the real line, so it need not be made again.
- Sarvam gives no descriptions of its voices, only a style in each name. The teacher speaks as a woman in our lines, so her voice should be a woman's. There is no Sarvam code for Hinglish voices (`enhi`); we send `hi-IN`.
- Voices picked by the user: English `aparna_en_edtech`, Hinglish `aparna_hi_customer`, Gujarati `pooja_gu_conversational`, Marathi `ishita_mr_conversational`, all `bulbul:v4-flash` at pace 0.9.
- All audio is made: 292 calls, 21,997 characters, about ₹44, none failed. The four chosen samples are the "check name and amount" lines. Hindi audio is unchanged.
- All 370 files open and play in headless Chrome. Walking through the app in the four languages and through the full path played all 74 lines in each, always from the right language.
- Each Gujarati and Marathi recording was sent through Saaras once (`saaras:v4`, `verbatim`, no key terms): 148 calls, up to about ₹8.26. No number, "PIN" or "not" is missing or different. In Gujarati, `help.no-mic` was heard as "પાર્ટ" for "પાઠ", and `results.improved.faster` with an extra "એ". A few word endings also differ. What was heard is in `/local/voice-check/heard.json`. This checks the words, not how natural they sound. Nothing was remade.
- The full path was run from start to finish in headless Chrome in all four: first test with three mistakes and the PIN given to the scam, both lessons with mistakes, second test all right, results. Mistakes, next steps, results and the helper's table were right. Also the reminder, no internet, the mic permission line and the three mic steps. Help used pretend replies, so no Sarvam calls.
- Real help was tried with 12 questions spoken by Sarvam voices the app does not use, three in each new language: 36 calls, under ₹2. "I really lost my money from the bank" gave `lost-money` in all four (0.91 to 0.94), and "will this take my bank's money" gave `real-money` (0.82 to 0.90). "I don't understand, what should I do next?" gave "not understood" in all four: `press-now` and `this-screen` were too close.
- Fixed in `prismGuide.ts` and the `press-now` examples of all five languages, Hindi too: not understanding what to do now counts as `press-now`. Asked again in all five: `press-now` 0.56 (Hinglish, the lowest) to 0.73, and `lost-money` still 0.91 to 0.95. 22 calls, under ₹1. `this-screen` and the other questions were not asked again after the change. Not tried with a person speaking.
- Last check on a throwaway live build with the real statuses and audio: the full path in all five languages, no problems, and "Beta" only on Gujarati and Marathi. `/dev/results` is not in it.
- Merged into `main` and pushed on 28 December 2026. The tag `before-languages` marks the version before it, to go back to. To hide one language, set its status to `draft` and push.

### README for judges
- `README.md` is up to date with the `languages` branch: five languages, Beta, the voice commands and the folder guide. The live site gets it all at the same time, when the branch is merged and pushed.
- Update it when a language goes live, when lesson 3 is added, or when a Sarvam model, a help limit or the setup changes.
- The pictures in `docs/screenshots/` are at 360x640. The welcome picture was retaken with the language button; the other three are from step 9 and still right. The results picture uses made-up results. Retake them if the look changes.

## Known limits

- If she stops a test before paying, the scam never appears, so "scam avoided" is "not known".
- If she closes a test midway, nothing is saved and that test starts again.
- To repeat a test, the old results must be reset first.
- The page cannot tell if the mic is off for this site or for all of Chrome. The steps cover only this site.
- It cannot always tell that it is open inside WhatsApp. The iPhone and WhatsApp steps were not tried on a real phone.
- Help makes real, paid Sarvam calls, in development too. Staying silent sends nothing.
- Early in testing, the user saw some related questions, worded differently, come back as "not understood". No scores were noted. If it happens again, check the `[help]` line first.
- People on the same Wi-Fi or mobile network may share one visitor limit. Raise it in Vercel for judging if needed.
- `npm start` on a laptop counts as the live site, so help is blocked there. Use `npm run dev`.
- Browsers allow the mic only on https or localhost, so a phone test of help needs an https address.
- The user has tested it on a real phone. Nothing is tested on an iPhone or with a screen reader.

## Next

- The languages are live. The user tried the live site a bit on their phone and said it looks good. They did not say which languages, or whether they used the help mic. Still open: `public/audio/gu/help.no-mic.mp3`, where one word may be wrong, and fluent speakers for Gujarati and Marathi.
- Later, likely lesson 3, "pay by QR". Wait for the user to say go. It must be added to the path in `progress.ts`.

## Not started

- Lesson 3 (pay by QR), with its voice. Its words go into every language file.
