export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] bg-mist z-30">
      <div
        className="h-full bg-ink/80 transition-all duration-700 ease-apple"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
