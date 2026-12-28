import { defaultLanguage, type LanguageCode } from "@/languages/codes";
import type { GuidanceId } from "./guidance";

/**
 * Plays the saved voice lines. One player for the whole site, so two lines can
 * never overlap. Phones also allow sound only from a player first started by a
 * tap, so this one is kept and reused.
 *
 * Failures are ignored on purpose: the same words are always on screen.
 */
let player: HTMLAudioElement | undefined;
let currentId: GuidanceId | undefined;
/** Spoken straight after the current line, unless something else plays first. */
let nextIds: readonly GuidanceId[] = [];

/** A line that has not started, or got stuck, after this long counts as failed. */
const STUCK_MS = 5_000;
let hasFailed = false;
let stuckTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

/** Lines kept on the phone, for when the internet is gone. */
const kept = new Map<string, string>();

let language: LanguageCode = defaultLanguage;

/** Always the same as the words on the page. */
export function setVoiceLanguage(code: LanguageCode) {
  language = code;
}

function audioUrl(id: GuidanceId): string {
  return `/audio/${language}/${id}.mp3`;
}

function tellListeners() {
  listeners.forEach((listener) => listener());
}

function setFailed(failed: boolean) {
  clearTimeout(stuckTimer);
  hasFailed = failed;
  tellListeners();
}

function failIfStuck() {
  clearTimeout(stuckTimer);
  stuckTimer = setTimeout(() => setFailed(true), STUCK_MS);
}

/** Stops any older line and plays this one from the start. */
export function replayLine(id: GuidanceId, ...then: GuidanceId[]) {
  if (!player) {
    player = new Audio();
    player.addEventListener("ended", () => {
      if (nextIds.length > 0) replayLine(nextIds[0], ...nextIds.slice(1));
    });
    // A slow line may still start after all.
    player.addEventListener("playing", () => setFailed(false));
    player.addEventListener("waiting", failIfStuck);
    for (const event of ["pause", "ended", "error"]) {
      player.addEventListener(event, tellListeners);
    }
  }
  player.pause();
  player.src = kept.get(audioUrl(id)) ?? audioUrl(id);
  currentId = id;
  nextIds = then;
  const { src } = player;
  player.play().catch(() => {
    // A newer line also ends up here, by cutting this one off.
    if (player?.src === src && !isSpeaking()) setFailed(true);
  });
  setFailed(false);
  failIfStuck();
}

/** The same, but leaves the line alone if it is already being spoken. */
export function playLine(id: GuidanceId, ...then: GuidanceId[]) {
  if (!isSpeaking() || currentId !== id) replayLine(id, ...then);
  else nextIds = then;
}

export function isSpeaking(): boolean {
  return Boolean(player && !player.paused && !player.ended && !player.error);
}

/** True until the last line has been spoken, or has failed. */
export function isVoiceBusy(): boolean {
  if (hasFailed) return false;
  return isSpeaking() || Boolean(player?.ended && nextIds.length > 0);
}

/** Calls back whenever `isVoiceBusy` may have changed. */
export function onVoiceChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function stopVoice() {
  nextIds = [];
  player?.pause();
  setFailed(false);
}

/** Stops whatever is being said, unless it is this line. */
export function stopOtherLines(id: GuidanceId) {
  if (currentId !== id) stopVoice();
}

/** Downloads a line now, so it can still be spoken without internet. */
export async function keepLine(id: GuidanceId) {
  const url = audioUrl(id);
  if (kept.has(url)) return;
  try {
    const response = await fetch(url);
    if (response.ok) kept.set(url, URL.createObjectURL(await response.blob()));
  } catch {
    // The words are on screen anyway.
  }
}
