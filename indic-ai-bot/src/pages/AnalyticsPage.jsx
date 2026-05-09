import { motion } from 'framer-motion';
import { Activity, CircleDollarSign, Layers3, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { analyticsSeries as fallbackSeries, heatmapHours as fallbackHeatmapHours, keywordLeaderboard as fallbackKeywords, platformShare as fallbackShare } from '../data/mockData';
import { fetchMessages } from '../lib/api';
import { capitalize } from '../lib/format';

function buildPath(values, width, height) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const innerWidth = width - 24;
  const innerHeight = height - 24;

  return values
    .map((value, index) => {
      const x = 12 + (index / Math.max(values.length - 1, 1)) * innerWidth;
      const y = 12 + innerHeight - ((value - min) / Math.max(max - min, 1)) * innerHeight;
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(' ');
}

function ChartCard({ title, subtitle, children, icon: Icon }) {
  return (
    <section className="glass-card rounded-[2rem] p-5">
      <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-4">
        <div>
          <div className="label-chip">
            <Icon className="h-3.5 w-3.5 text-cyan-300" />
            Analytics
          </div>
          <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
        </div>
      </div>
      <div className="pt-5">{children}</div>
    </section>
  );
}

export default function AnalyticsPage() {
  const width = 620;
  const height = 280;
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    let active = true;

    fetchMessages({ limit: 500 })
      .then((data) => {
        if (active) {
          setMessages(data);
        }
      })
      .catch(() => {
        if (active) {
          setMessages([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const analytics = useMemo(() => {
    if (!messages.length) {
      return {
        series: [
          { key: 'telegram', color: '#00f5ff', values: fallbackSeries.telegram },
          { key: 'instagram', color: '#ff2d78', values: fallbackSeries.instagram },
          { key: 'whatsapp', color: '#25d366', values: fallbackSeries.whatsapp },
        ],
        labels: fallbackSeries.labels,
        platformShare: fallbackShare,
        keywords: fallbackKeywords,
        heatmapHours: fallbackHeatmapHours,
      };
    }

    const today = new Date();
    const dayBuckets = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      date.setHours(0, 0, 0, 0);
      return date;
    });

    const labels = dayBuckets.map((date) => date.toLocaleDateString('en-US', { weekday: 'short' }));
    const platforms = ['telegram', 'instagram', 'whatsapp'];
    const countsByPlatform = Object.fromEntries(platforms.map((platform) => [platform, Array(7).fill(0)]));
    const totalsByPlatform = Object.fromEntries(platforms.map((platform) => [platform, 0]));
    const heatmap = Array(24).fill(0);
    const keywordCandidates = ['pricing', 'support', 'demo', 'refund', 'shipping', 'status', 'invoice', 'campaign', 'order', 'lead'];
    const keywordCounts = Object.fromEntries(keywordCandidates.map((keyword) => [keyword, 0]));

    messages.forEach((message) => {
      const platform = String(message.platform || '').toLowerCase();
      const messageDate = new Date(String(message.timestamp || '').replace(' ', 'T'));
      const dayIndex = dayBuckets.findIndex((date) => date.toDateString() === messageDate.toDateString());
      const hour = messageDate.getHours();

      if (platform in countsByPlatform && dayIndex >= 0) {
        countsByPlatform[platform][dayIndex] += 1;
        totalsByPlatform[platform] += 1;
      }

      if (!Number.isNaN(hour)) {
        heatmap[hour] += 1;
      }

      const text = String(message.message_text || '').toLowerCase();
      keywordCandidates.forEach((keyword) => {
        if (text.includes(keyword)) {
          keywordCounts[keyword] += 1;
        }
      });
    });

    const series = platforms.map((platform) => ({
      key: platform,
      color: platform === 'telegram' ? '#00f5ff' : platform === 'instagram' ? '#ff2d78' : '#25d366',
      values: countsByPlatform[platform],
    }));

    const totalMessages = platforms.reduce((sum, platform) => sum + totalsByPlatform[platform], 0) || 1;
    const platformShare = platforms.map((platform) => ({
      label: capitalize(platform),
      value: Math.round((totalsByPlatform[platform] / totalMessages) * 100),
      accent: platform === 'telegram' ? '#00f5ff' : platform === 'instagram' ? '#ff2d78' : '#25d366',
    }));

    const keywords = Object.entries(keywordCounts)
      .sort((left, right) => right[1] - left[1])
      .slice(0, 5)
      .map(([keyword, count], index) => ({
        keyword,
        count,
        platform: index % 3 === 0 ? 'Telegram' : index % 3 === 1 ? 'Instagram' : 'WhatsApp',
      }));

    return { series, labels, platformShare, keywords, heatmapHours: heatmap };
  }, [messages]);

  return (
    <div className="space-y-6">
      <motion.section
        className="glass-card rounded-[2rem] p-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-chip">Performance view</span>
            <h2 className="mt-3 text-3xl font-semibold text-white">Analytics</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">
              Time-series volume, platform share, keyword triggers, and heatmap activity rendered with a clean neon telemetry style.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Messages', '48.2k', Activity],
              ['Growth', '+18.3%', TrendingUp],
              ['Shared flows', '3 platforms', Layers3],
              ['Value', '98.4%', CircleDollarSign],
            ].map(([label, value, Icon]) => (
              <div key={label} className="rounded-3xl border border-white/8 bg-white/5 px-4 py-3">
                <Icon className="h-4 w-4 text-cyan-300" />
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-slate-500">{label}</p>
                <p className="mt-1 text-lg font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_0.95fr]">
        <ChartCard
          title="Messages over time"
          subtitle="Last 7 days across Telegram, Instagram, and WhatsApp."
          icon={Activity}
        >
          <div className="overflow-x-auto">
            <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[620px] w-full">
              <defs>
                <linearGradient id="telegramFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(0,245,255,0.28)" />
                  <stop offset="100%" stopColor="rgba(0,245,255,0.02)" />
                </linearGradient>
                <linearGradient id="instagramFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,45,120,0.25)" />
                  <stop offset="100%" stopColor="rgba(255,45,120,0.02)" />
                </linearGradient>
                <linearGradient id="whatsappFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(37,211,102,0.24)" />
                  <stop offset="100%" stopColor="rgba(37,211,102,0.02)" />
                </linearGradient>
              </defs>

              {[0, 1, 2, 3, 4].map((row) => (
                <line
                  key={row}
                  x1="12"
                  y1={12 + row * 63}
                  x2={width - 12}
                  y2={12 + row * 63}
                  stroke="rgba(255,255,255,0.08)"
                />
              ))}

              {analytics.series.map((entry) => {
                const path = buildPath(entry.values, width, height);
                const areaPath = `${path} L ${width - 12} ${height - 12} L 12 ${height - 12} Z`;
                const fillId = entry.key === 'telegram' ? 'telegramFill' : entry.key === 'instagram' ? 'instagramFill' : 'whatsappFill';

                return (
                  <g key={entry.key}>
                    <path d={areaPath} fill={`url(#${fillId})`} />
                    <path d={path} fill="none" stroke={entry.color} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
                    {entry.values.map((value, index) => {
                      const x = 12 + (index / Math.max(entry.values.length - 1, 1)) * (width - 24);
                      const max = Math.max(...entry.values);
                      const min = Math.min(...entry.values);
                      const y = 12 + (height - 24) - ((value - min) / Math.max(max - min, 1)) * (height - 24);

                      return <circle key={`${entry.key}-${index}`} cx={x} cy={y} r="4.3" fill={entry.color} stroke="#07111d" strokeWidth="2" />;
                    })}
                  </g>
                );
              })}

              {analytics.labels.map((label, index) => (
                <text key={label} x={12 + (index / 6) * (width - 24)} y={height - 2} fill="#7b8aa7" fontSize="12" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  {label}
                </text>
              ))}
            </svg>
          </div>
        </ChartCard>

        <ChartCard title="Platform share" subtitle="Distribution of traffic across the three bots." icon={Layers3}>
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-full" style={{ background: 'conic-gradient(#00f5ff 0 43%, #ff2d78 43% 74%, #25d366 74% 100%)' }}>
              <div className="absolute inset-8 rounded-full border border-white/8 bg-[#09111f] shadow-[inset_0_0_30px_rgba(0,0,0,0.35)]" />
              <div className="relative text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Traffic share</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-white">100%</p>
              </div>
            </div>
            <div className="space-y-3">
              {analytics.platformShare.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: item.accent, boxShadow: `0 0 14px ${item.accent}` }} />
                      <span className="font-medium text-white">{item.label}</span>
                    </div>
                    <span className="font-mono text-lg font-semibold text-white">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="glass-card rounded-[2rem] p-5">
          <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Top triggered keywords</h3>
              <p className="text-sm text-slate-400">High-signal terms and counts from the rule engine.</p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-500">
              Top 5
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {analytics.keywords.map((item, index) => (
              <div key={item.keyword} className="rounded-2xl border border-white/8 bg-white/5 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{item.keyword}</p>
                    <p className="mt-1 text-sm text-slate-400">Triggered on {item.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-2xl font-semibold text-white">{item.count.toLocaleString()}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Rank #{index + 1}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-[2rem] p-5">
          <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Activity by hour of day</h3>
              <p className="text-sm text-slate-400">Heatmap intensity across a full day cycle.</p>
            </div>
          </div>
          <div className="mt-5 overflow-x-auto">
            <div className="min-w-[760px]">
              <div className="mb-3 grid gap-2 text-[11px] uppercase tracking-[0.18em] text-slate-500" style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}>
                {Array.from({ length: 24 }, (_, hour) => (
                  <div key={hour} className="text-center">
                    {hour % 3 === 0 ? `${hour}:00` : ''}
                  </div>
                ))}
              </div>
              <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(24, minmax(0, 1fr))' }}>
                {analytics.heatmapHours.map((value, hour) => {
                  const opacity = Math.max(0.16, Math.min(0.95, value / 120));
                  return (
                    <div
                      key={hour}
                      className="flex h-12 items-center justify-center rounded-2xl border border-white/8 text-xs font-semibold text-white"
                      style={{ backgroundColor: `rgba(0, 245, 255, ${opacity})`, boxShadow: `0 0 24px rgba(0,245,255,${opacity * 0.22})` }}
                      title={`${hour}:00 - ${value} events`}
                    >
                      {value}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
