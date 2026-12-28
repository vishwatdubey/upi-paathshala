/** Our own small pictures. Decoration only: the words always say the same. */

/** The shopkeeper's shop in lesson 1. Never in a test, where it would be a hint. */
export function ShopPicture({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <rect width="64" height="64" rx="14" fill="#fff0c9" />
      <path d="M12 28h40v26H12z" fill="#fff" />
      <path d="M12 28h40v26H12z" fill="none" stroke="#0a3a3e" strokeWidth="2" />
      <path d="M16 41h20M16 50h20" stroke="#0a3a3e" strokeWidth="2" />
      <path d="M18 34h5v7h-5zM30 34h4v7h-4z" fill="#c4492f" />
      <path d="M24.5 36h4v5h-4zM18 45h7v5h-7z" fill="#ffd166" />
      <path d="M28 44h5v6h-5z" fill="#0f5257" />
      <path d="M40 35h9v19h-9z" fill="#0f5257" />
      <path d="M10 14h44l4 13q-4 5-8.7 0-4.3 5-8.7 0-4.3 5-8.6 0-4.3 5-8.6 0-4.4 5-8.7 0-4.7 5-8.7 0z" fill="#fff" />
      <path d="M10 14h8.800l-4.1 13q-4.7 5-8.7 0zM27.6 14h8.800l4.2 13q-4.3 5-8.6 0-4.3 5-8.6 0zM45.2 14H54l4 13q-4 5-8.7 0z" fill="#c4492f" />
      <path d="M10 14h44" stroke="#0a3a3e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Pretend notes and a coin, for the practice app's first screen. */
export function MoneyPicture({ className }: { className: string }) {
  const rupee = "M-8-11H8M-8-4H8M-7-11h4q9 0 9 6.500T-3 2h-4L4 12";
  return (
    <svg aria-hidden="true" viewBox="0 0 160 100" className={className}>
      <g transform="rotate(-9 70 52)">
        <rect x="16" y="22" width="112" height="60" rx="8" fill="#0f5257" />
      </g>
      <rect x="18" y="28" width="112" height="60" rx="8" fill="#fff" stroke="#0f5257" strokeWidth="3" />
      <rect x="26" y="36" width="96" height="44" rx="4" fill="#e4efee" />
      <circle cx="74" cy="58" r="17" fill="#fff" stroke="#0f5257" strokeWidth="2.5" />
      <path d={rupee} transform="translate(74 58) scale(.85)" fill="none" stroke="#0f5257" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="126" cy="72" r="24" fill="#ffd166" stroke="#0a3a3e" strokeWidth="2.5" />
      <path d={rupee} transform="translate(126 72)" fill="none" stroke="#0a3a3e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A marigold garland, as hung over a door for a happy day. */
export function Garland({ className = "" }: { className?: string }) {
  const flowers = Array.from({ length: 21 }, (_, i) => {
    const sag = Math.sin(((i % 5) / 5) * Math.PI);
    return { x: i * 16, y: 7 + sag * 10, color: i % 2 ? "#ffd166" : "#e08a00" };
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 320 34" className={`block w-full shrink-0 ${className}`}>
      {[0, 80, 160, 240, 320].map((x) => (
        <path key={x} d={`M${x} 8q-7 12 0 24 7-12 0-24z`} fill="#0f5257" />
      ))}
      {flowers.map(({ x, y, color }) => (
        <g key={x}>
          <circle cx={x} cy={y} r="8" fill={color} />
          <circle cx={x} cy={y} r="3.5" fill="#c4492f" opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}
