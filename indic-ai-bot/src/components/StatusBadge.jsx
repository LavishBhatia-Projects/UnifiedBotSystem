const badgeStyles = {
  connected: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-200',
  disconnected: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
  error: 'border-amber-400/20 bg-amber-400/10 text-amber-200',
  pending: 'border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-200',
  answered: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
  failed: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
  active: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-200',
};

const dotStyles = {
  connected: 'bg-cyan-300 shadow-[0_0_10px_rgba(0,245,255,0.7)]',
  disconnected: 'bg-rose-300 shadow-[0_0_10px_rgba(255,77,106,0.6)]',
  error: 'bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.6)]',
  pending: 'bg-fuchsia-300 shadow-[0_0_10px_rgba(232,121,249,0.6)]',
  answered: 'bg-emerald-300 shadow-[0_0_10px_rgba(74,222,128,0.6)]',
  failed: 'bg-rose-300 shadow-[0_0_10px_rgba(255,77,106,0.6)]',
  active: 'bg-cyan-300 shadow-[0_0_10px_rgba(0,245,255,0.7)]',
};

export default function StatusBadge({ status, label }) {
  const resolvedStatus = status ?? 'active';
  const displayLabel = label ?? resolvedStatus;
  const style = badgeStyles[resolvedStatus] ?? badgeStyles.active;
  const dotStyle = dotStyles[resolvedStatus] ?? dotStyles.active;

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${style}`}>
      <span className="relative flex h-2.5 w-2.5 items-center justify-center">
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${dotStyle}`} />
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${dotStyle}`} />
      </span>
      {displayLabel}
    </span>
  );
}
