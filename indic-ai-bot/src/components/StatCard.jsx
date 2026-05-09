import { motion } from 'framer-motion';
import useCountUp from '../hooks/useCountUp';

function formatStat(value, animatedValue) {
  if (typeof value === 'number') {
    if (Number.isInteger(value)) {
      return new Intl.NumberFormat('en-US').format(animatedValue);
    }

    const precision = String(value).includes('.') ? String(value).split('.')[1].length : 1;
    return Number(animatedValue).toFixed(precision);
  }

  return value;
}

export default function StatCard({ icon: Icon, label, value, suffix = '', delta }) {
  const precision = Number.isInteger(value) ? 0 : String(value).split('.')[1]?.length ?? 1;
  const animatedValue = useCountUp(Number(value), 1100, precision);
  const displayValue = formatStat(value, animatedValue);

  return (
    <motion.article
      className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-5"
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,245,255,0.08),transparent_35%)]" />
      <div className="relative space-y-3">
        <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-2 text-cyan-300 shadow-glow">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="truncate text-xs text-slate-400 sm:text-sm">{label}</p>
          <div className="mt-2 flex items-baseline gap-1 font-mono text-2xl font-semibold text-white sm:text-3xl">
            <span>{displayValue}</span>
            {suffix ? <span className="text-xs font-medium text-slate-400 sm:text-sm">{suffix}</span> : null}
          </div>
        </div>
        <div className="rounded-full border border-emerald-400/15 bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-200">
          {delta}
        </div>
      </div>
    </motion.article>
  );
}
