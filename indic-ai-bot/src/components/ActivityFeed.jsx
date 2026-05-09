import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { activityFeed } from '../data/mockData';
import { capitalize, formatRelativeTime } from '../lib/format';
import StatusBadge from './StatusBadge';

function platformLabelStyle(platform) {
  if (platform === 'Telegram') {
    return { borderColor: 'rgba(0, 245, 255, 0.25)', color: '#00f5ff', backgroundColor: 'rgba(0, 245, 255, 0.08)' };
  }

  if (platform === 'Instagram') {
    return { borderColor: 'rgba(255, 45, 120, 0.25)', color: '#ff2d78', backgroundColor: 'rgba(255, 45, 120, 0.08)' };
  }

  return { borderColor: 'rgba(37, 211, 102, 0.25)', color: '#25d366', backgroundColor: 'rgba(37, 211, 102, 0.08)' };
}

export default function ActivityFeed({ items = activityFeed, autoRotate = true }) {
  const [feedItems, setFeedItems] = useState(items.slice(0, 5));
  const cursorRef = useRef(5);
  const feedRef = useRef(null);

  useEffect(() => {
    setFeedItems(items.slice(0, 5));
    cursorRef.current = 5;
  }, [items]);

  useEffect(() => {
    if (!autoRotate || items !== activityFeed) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setFeedItems((currentItems) => {
        const next = activityFeed[cursorRef.current % activityFeed.length];
        cursorRef.current += 1;

        const appended = {
          ...next,
          id: `${next.id}-${cursorRef.current}`,
          time: 'Now',
        };

        return [...currentItems.slice(-5), appended];
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [autoRotate, items]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTo({ top: feedRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [feedItems]);

  return (
    <section className="glass-card flex h-full min-h-[640px] flex-col rounded-[2rem] p-4 sm:p-5">
      <div className="flex flex-col gap-3 border-b border-white/8 pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="label-chip">Live Stream</p>
          <h2 className="mt-3 text-lg font-semibold text-white sm:text-xl">Activity Feed</h2>
          <p className="truncate text-xs text-slate-400 sm:text-sm">Scrolling bot events with platform-aware neon accents.</p>
        </div>
        <div className="shrink-0">
          <StatusBadge status="active" label="Live" />
        </div>
      </div>

      <div ref={feedRef} className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {feedItems.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, x: 42 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="rounded-3xl border border-white/8 bg-slate-950/45 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]" style={platformLabelStyle(item.platform)}>
                      {capitalize(item.platform)}
                    </span>
                    <span className="text-xs text-slate-500">{item.time}</span>
                  </div>
                  <p className="font-mono text-sm text-slate-200">{item.user}</p>
                </div>
                <div className="mt-1 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.accent, boxShadow: `0 0 18px ${item.accent}` }} />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.message}</p>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
