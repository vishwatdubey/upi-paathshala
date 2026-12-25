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

/** Stops any older line and plays this one from the start. */
export function replayLine(id: GuidanceId) {
  player ??= new Audio();
  player.pause();
  player.src = `/audio/${id}.mp3`;
  currentId = id;
  player.play().catch(() => {});
}

/** The same, but leaves the line alone if it is already being spoken. */
export function playLine(id: GuidanceId) {
  const speaking =
    player && !player.paused && !player.ended && !player.error;
  if (!speaking || currentId !== id) replayLine(id);
}

export function stopVoice() {
  player?.pause();
}
