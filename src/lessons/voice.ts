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

/** Lines kept on the phone, for when the internet is gone. */
const kept = new Map<GuidanceId, string>();

function audioUrl(id: GuidanceId): string {
  return `/audio/${id}.mp3`;
}

/** Stops any older line and plays this one from the start. */
export function replayLine(id: GuidanceId, ...then: GuidanceId[]) {
  if (!player) {
    player = new Audio();
    player.addEventListener("ended", () => {
      if (nextIds.length > 0) replayLine(nextIds[0], ...nextIds.slice(1));
    });
  }
  player.pause();
  player.src = kept.get(id) ?? audioUrl(id);
  currentId = id;
  nextIds = then;
  player.play().catch(() => {});
}

/** The same, but leaves the line alone if it is already being spoken. */
export function playLine(id: GuidanceId, ...then: GuidanceId[]) {
  if (!isSpeaking() || currentId !== id) replayLine(id, ...then);
  else nextIds = then;
}

export function isSpeaking(): boolean {
  return Boolean(player && !player.paused && !player.ended && !player.error);
}

export function stopVoice() {
  nextIds = [];
  player?.pause();
}

/** Stops whatever is being said, unless it is this line. */
export function stopOtherLines(id: GuidanceId) {
  if (currentId !== id) stopVoice();
}

/** Downloads a line now, so it can still be spoken without internet. */
export async function keepLine(id: GuidanceId) {
  if (kept.has(id)) return;
  try {
    const response = await fetch(audioUrl(id));
    if (response.ok) kept.set(id, URL.createObjectURL(await response.blob()));
  } catch {
    // The words are on screen anyway.
  }
}
