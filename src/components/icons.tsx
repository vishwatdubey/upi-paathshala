import type { ReactNode } from "react";

/** One set of icons, all drawn the same way. Always shown with a written label. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const BackIcon = () => (
  <Icon>
    <path d="M20 12H5M11 5l-7 7 7 7" />
  </Icon>
);

export const ListenIcon = () => (
  <Icon>
    <path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z" fill="currentColor" />
    <path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6a8.5 8.5 0 0 1 0 12" />
  </Icon>
);

export const StopIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9v6M14.5 9v6" />
  </Icon>
);

export const NextIcon = () => (
  <Icon>
    <path d="M9 5l7 7-7 7" />
  </Icon>
);

export const GlobeIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3q-8 9 0 18M12 3q8 9 0 18" />
  </Icon>
);

/** Only beside something she really did. */
export const TickIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 shrink-0">
    <circle cx="12" cy="12" r="11" fill="#0f5257" />
    <path d="M7 12.500l3.5 3.5 6.5-7.5" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
