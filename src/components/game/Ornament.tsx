export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M6 30 V6 H30" /><path d="M16 30 V16 H30" />
      <rect x="40" y="40" width="20" height="20" /><path d="M50 40 V50 H40" />
      <path d="M40 60 H60 V40" opacity="0.6" />
    </svg>
  );
}
