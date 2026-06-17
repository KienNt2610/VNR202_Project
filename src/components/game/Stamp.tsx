export function Stamp({ label = "MẬT" }: { label?: string }) {
  return <div className="stamp animate-stampin select-none rounded px-3 py-1 text-lg">{label}</div>;
}
