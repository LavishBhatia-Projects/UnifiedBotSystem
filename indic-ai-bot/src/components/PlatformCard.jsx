import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function PlatformCard({ platform }) {
  const [connected, setConnected] = useState(platform.connected);
  const Icon = platform.icon;
  const status = connected ? 'connected' : 'disconnected';

  return (
    <motion.article
      className="glass-card group relative overflow-hidden rounded-[1.75rem] p-5"
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      style={{ boxShadow: `0 0 0 1px ${platform.accentSoft}` }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at top right, ${platform.accentSoft}, transparent 34%)` }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
        style={{ background: `linear-gradient(90deg, transparent, ${platform.accent}, transparent)` }}
      />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70"
            style={{ boxShadow: `0 0 0 1px ${platform.accentSoft}, 0 0 24px ${platform.accentSoft}` }}
          >
            <span className="absolute inset-0 rounded-2xl animate-pulse opacity-30" style={{ background: platform.accentSoft }} />
            <Icon className="relative h-5 w-5" style={{ color: platform.accent }} />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-white">{platform.name}</h3>
            <p className="truncate text-xs text-slate-400 sm:text-sm">{platform.description}</p>
          </div>
        </div>
        <div className="shrink-0">
          <StatusBadge status={status} label={connected ? 'Connected' : 'Disconnected'} />
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-3 gap-2 text-sm sm:gap-3">
        <div className="rounded-2xl border border-white/8 bg-white/5 p-2 sm:p-3">
          <p className="truncate text-[10px] text-slate-400 sm:text-xs">Messages</p>
          <p className="mt-1 truncate font-mono text-base font-semibold text-white sm:text-lg">{platform.messages.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-2 sm:p-3">
          <p className="truncate text-[10px] text-slate-400 sm:text-xs">Last active</p>
          <p className="mt-1 truncate font-mono text-base font-semibold text-white sm:text-lg">{platform.lastActive}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-2 sm:p-3">
          <p className="truncate text-[10px] text-slate-400 sm:text-xs">Sessions</p>
          <p className="mt-1 truncate font-mono text-base font-semibold text-white sm:text-lg">{platform.sessions}</p>
        </div>
      </div>

      <div className="relative mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => setConnected((current) => !current)}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition sm:w-auto sm:text-sm ${connected ? 'bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/20' : 'bg-white/7 text-slate-200 hover:bg-white/12'}`}
        >
          <span className={`h-2 w-2 shrink-0 rounded-full sm:h-2.5 sm:w-2.5 ${connected ? 'bg-emerald-300 shadow-[0_0_12px_rgba(74,222,128,0.75)]' : 'bg-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.65)]'}`} />
          {connected ? 'Disconnect' : 'Reconnect'}
        </button>
        <button type="button" className="inline-flex items-center justify-center gap-2 text-xs font-medium text-slate-400 transition hover:text-white sm:text-sm">
          {platform.action}
          <ChevronRight className="h-4 w-4 shrink-0" />
        </button>
      </div>

      <div className="pointer-events-none absolute right-4 top-4 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        <ArrowUpRight className="h-5 w-5 text-white/60" />
      </div>
    </motion.article>
  );
}
