"use client";

import { useSyncExternalStore } from "react";
import { isVoiceBusy, onVoiceChange } from "@/lessons/voice";
import { Garland } from "./drawings";

/**
 * Our own drawing of the teacher. Decoration only, so screen readers skip it.
 * Her face never changes with right or wrong, so she cannot give an answer away.
 */
function TeacherDrawing({ viewBox, className }: { viewBox: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox={viewBox} preserveAspectRatio="xMidYMax meet" className={className}>
      {/* Hair behind the head, with a low bun. */}
      <circle cx="164" cy="98" r="19" fill="#2b1d1a" />
      <circle cx="172" cy="87" r="6" fill="#fff" />
      <circle cx="178" cy="96" r="6" fill="#fff" />
      <circle cx="178" cy="107" r="6" fill="#fff" />
      <ellipse cx="120" cy="76" rx="47" ry="51" fill="#2b1d1a" />

      {/* Neck, blouse and sari. */}
      <path d="M105 108h30v34q-15 16-30 0z" fill="#a4673f" />
      <path d="M34 240q2-72 42-88 18-7 29-14 15 16 30 0 11 7 29 14 40 16 42 88z" fill="#0f5257" />
      <path d="M135 138q11 7 29 14 40 16 42 88H78q40-44 57-102z" fill="#c4492f" />
      <path d="M135 138l8 5q-14 56-52 97H78q40-44 57-102z" fill="#ffd166" />

      {/* Forearms and folded hands: a namaste. */}
      <path d="M50 240q8-30 50-34l12 20-22 14z" fill="#b97a4e" />
      <path d="M190 240q-8-30-50-34l-12 20 22 14z" fill="#b97a4e" />
      <path d="M99 207l9 1-5 11zM141 207l-9 1 5 11z" fill="#ffd166" />
      <path d="M120 164q-10 6-13 26-3 20-6 28 9 10 19 10z" fill="#c98a5c" />
      <path d="M120 164q10 6 13 26 3 20 6 28-9 10-19 10z" fill="#b97a4e" />

      {/* Face. */}
      <ellipse cx="82" cy="88" rx="6" ry="9" fill="#b97a4e" />
      <ellipse cx="158" cy="88" rx="6" ry="9" fill="#b97a4e" />
      <circle cx="81" cy="101" r="4" fill="#ffd166" />
      <circle cx="159" cy="101" r="4" fill="#ffd166" />
      <path d="M83 78q0-42 37-42t37 42q0 26-12 38-12 11-25 11t-25-11Q83 104 83 78z" fill="#c98a5c" />
      <path d="M120 32q-40 0-41 54 6-6 9-18 26-6 32-28 6 22 32 28 3 12 9 18-1-54-41-54z" fill="#2b1d1a" />
      <circle cx="120" cy="68" r="3.5" fill="#c4492f" />
      <g fill="none" stroke="#2b1d1a" strokeWidth="3" strokeLinecap="round">
        <path d="M96 76q7-5 14-1M130 75q7-4 14 1" />
        <path d="M120 88q-4 8 1 9" stroke="#a4673f" />
      </g>
      <ellipse cx="104" cy="86" rx="4" ry="4.5" fill="#2b1d1a" />
      <ellipse cx="136" cy="86" rx="4" ry="4.5" fill="#2b1d1a" />
      <circle cx="96" cy="101" r="6" fill="#c4492f" opacity="0.25" />
      <circle cx="144" cy="101" r="6" fill="#c4492f" opacity="0.25" />
      <path d="M107 105q13 13 26 0-13 4-26 0z" fill="#fff" stroke="#8f3524" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Large, for the welcome screen. */
export function TeacherWelcome({ className }: { className: string }) {
  return <TeacherDrawing viewBox="24 20 192 220" className={className} />;
}

function useIsSpeaking() {
  return useSyncExternalStore(onVoiceChange, isVoiceBusy, () => false);
}

/** Sound waves, only while she is speaking. */
function Waves({ className }: { className: string }) {
  const isSpeaking = useIsSpeaking();
  return (
    <svg
      aria-hidden="true"
      data-speaking={isSpeaking}
      viewBox="0 0 40 20"
      className={`waves text-brand ${className}`}
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    >
      <path d="M6 8v4M15 4v12M24 6v8M33 8v4" />
    </svg>
  );
}

/** Small, beside her speech bubble. */
export function TeacherSmall() {
  return (
    <div className="w-16 shrink-0 self-start">
      <TeacherDrawing
        viewBox="62 22 126 126"
        className="size-16 rounded-full border-2 border-brand bg-practice-soft"
      />
      <Waves className="mx-auto mt-0.5 h-4 w-8" />
    </div>
  );
}

/** Large, under her speech bubble. She takes whatever height is left. */
export function TeacherLarge({ isFestive }: { isFestive: boolean }) {
  return (
    <div className="relative mt-1 min-h-20 flex-1 overflow-hidden rounded-3xl bg-practice-soft">
      {isFestive && <Garland />}
      <TeacherWelcome
        className={`absolute inset-x-0 bottom-0 w-full ${isFestive ? "h-[82%]" : "h-[94%]"}`}
      />
      <Waves className="absolute top-1/3 left-5 h-7 w-14" />
    </div>
  );
}
