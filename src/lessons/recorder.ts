import { recording } from "./helpSettings";

const CHECK_EVERY_MS = 100;
/** Loud moments needed before we believe it is a voice and not a click. */
const VOICE_CHECKS = 3;

/**
 * Records until the learner stops talking, calls `finish`, or runs out of time.
 * Gives back null if they never spoke. Nothing is stored: the recording lives
 * only in the returned Blob. The microphone is always off again at the end.
 */
export function record(
  mic: MediaStream,
  context: AudioContext,
  signal: AbortSignal,
): { finish: () => void; done: Promise<Blob | null> } {
  // Chrome and Firefox record WebM; Safari records MP4. Sarvam accepts both.
  const type = ["audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t));
  const recorder = new MediaRecorder(mic, { mimeType: type, audioBitsPerSecond: 32_000 });
  const parts: Blob[] = [];
  const voice = listenForVoice(mic, context);
  const startedAt = performance.now();

  function finish() {
    if (recorder.state !== "inactive") recorder.stop();
  }

  const timer = setInterval(() => {
    const now = performance.now();
    voice.check(now);
    const quietTooLong = voice.lastHeardAt
      ? now - voice.lastHeardAt >= recording.stopAfterQuietMs
      : voice.canHear() && now - startedAt >= recording.giveUpMs;
    if (quietTooLong || now - startedAt >= recording.maxMs) finish();
  }, CHECK_EVERY_MS);

  const done = new Promise<Blob | null>((resolve, reject) => {
    recorder.ondataavailable = ({ data }) => parts.push(data);
    recorder.onerror = () => reject(new Error("Recording failed"));
    recorder.onstop = () => {
      // If we could not measure the sound, let the server decide.
      const spoke = voice.lastHeardAt > 0 || !voice.canHear();
      resolve(spoke ? new Blob(parts, { type: recorder.mimeType }) : null);
    };
  }).finally(() => clearInterval(timer));

  signal.addEventListener("abort", finish, { once: true });
  recorder.start();
  return { finish, done };
}

/** Compares the sound level with the quietest moment so far, so a fan is not a voice. */
function listenForVoice(mic: MediaStream, context: AudioContext) {
  const analyser = context.createAnalyser();
  context.createMediaStreamSource(mic).connect(analyser);
  const samples = new Float32Array(analyser.fftSize);
  let quietest = Infinity;
  let loudChecks = 0;

  return {
    /** 0 until the learner has spoken. */
    lastHeardAt: 0,
    canHear: () => context.state === "running",
    check(now: number) {
      analyser.getFloatTimeDomainData(samples);
      const level = Math.sqrt(samples.reduce((sum, s) => sum + s * s, 0) / samples.length);
      quietest = Math.min(quietest, level);
      if (level < Math.min(Math.max(quietest * 3, 0.012), 0.05)) return;
      loudChecks++;
      if (loudChecks >= VOICE_CHECKS) this.lastHeardAt = now;
    },
  };
}
