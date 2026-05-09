import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import ActivityFeed from '../components/ActivityFeed';
import PlatformCard from '../components/PlatformCard';
import StatCard from '../components/StatCard';
import { activityFeed as fallbackActivityFeed, platformCards as platformCatalog, summaryStats as fallbackStats } from '../data/mockData';
import { fetchHealth, fetchMessages, fetchUsers } from '../lib/api';
import { capitalize, formatRelativeTime } from '../lib/format';

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);

      try {
        const [messageData, userData, healthData] = await Promise.all([
          fetchMessages({ limit: 100 }),
          fetchUsers(),
          fetchHealth(),
        ]);

        if (!active) {
          return;
        }

        setMessages(messageData);
        setUsers(userData);
        setHealth(healthData);
      } catch (error) {
        if (active) {
          setMessages([]);
          setUsers([]);
          setHealth(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const platformStats = useMemo(() => {
    if (!messages.length && !users.length) {
      return platformCatalog;
    }

    const byPlatform = new Map();

    platformCatalog.forEach((platform) => {
      byPlatform.set(platform.id, { ...platform, messages: 0, sessions: 0, lastActive: '—' });
    });

    messages.forEach((message) => {
      const key = String(message.platform || '').toLowerCase();
      const entry = byPlatform.get(key);
      if (!entry) {
        return;
      }

      entry.messages += 1;
      entry.lastActive = message.timestamp || entry.lastActive;
    });

    users.forEach((user) => {
      const key = String(user.platform || '').toLowerCase();
      const entry = byPlatform.get(key);
      if (!entry) {
        return;
      }

      entry.sessions += 1;
    });

    return Array.from(byPlatform.values()).map((entry) => ({
      ...entry,
      lastActive: entry.lastActive === '—' ? '—' : formatRelativeTime(entry.lastActive),
      action: entry.action,
    }));
  }, [messages, users]);

  const summaryStats = useMemo(() => {
    const serviceChecks = Object.values(health?.services || {});
    const healthyCount = serviceChecks.filter((service) => service.status === 'healthy').length;
    const latencies = serviceChecks.map((service) => service.latency_ms).filter((value) => typeof value === 'number');
    const avgLatency = latencies.length ? latencies.reduce((sum, value) => sum + value, 0) / latencies.length : 0;
    const uptime = serviceChecks.length ? (healthyCount / serviceChecks.length) * 100 : 0;

    return [
      { label: 'Total Messages', value: messages.length || fallbackStats[0].value, suffix: '+', delta: loading ? 'Syncing…' : `${messages.length || fallbackStats[0].value} loaded`, icon: fallbackStats[0].icon },
      { label: 'Active Sessions', value: users.length || fallbackStats[1].value, suffix: '', delta: loading ? 'Syncing…' : `${users.length || fallbackStats[1].value} active`, icon: fallbackStats[1].icon },
      { label: 'Avg Response Time', value: avgLatency ? Number((avgLatency / 1000).toFixed(1)) : fallbackStats[2].value, suffix: 's', delta: loading ? 'Syncing…' : `${healthyCount} services up`, icon: fallbackStats[2].icon },
      { label: 'Uptime', value: uptime ? Number(uptime.toFixed(2)) : fallbackStats[3].value, suffix: '%', delta: health?.status || 'Stable', icon: fallbackStats[3].icon },
    ];
  }, [health, loading, messages.length, users.length]);

  const activityItems = useMemo(() => {
    if (!messages.length) {
      return fallbackActivityFeed;
    }

    return messages.slice(0, 8).map((message) => ({
      id: message.id,
      platform: capitalize(message.platform),
      accent: message.platform === 'telegram' ? '#00f5ff' : message.platform === 'instagram' ? '#ff2d78' : '#25d366',
      user: message.user_name || message.user_id,
      message: message.message_text || '(no text)',
      time: formatRelativeTime(message.timestamp),
    }));
  }, [messages]);

  return (
    <div className="space-y-8">
      <motion.section
        className="glass-card overflow-hidden rounded-[2rem] p-6"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <span className="label-chip">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Multi-platform command center
            </span>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                A modern ops dashboard for Telegram, Instagram, and WhatsApp.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Monitor live traffic, keep the bot connected, and manage high-signal actions from a single glassmorphism control surface.
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {summaryStats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/8 bg-white/5 p-3 sm:p-4">
                <p className="truncate text-[10px] uppercase tracking-[0.24em] text-slate-500">{stat.label}</p>
                <p className="mt-2 font-mono text-lg font-semibold text-white sm:text-xl">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</p>
                <p className="mt-1 truncate text-xs text-cyan-200/80">{stat.delta}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section variants={stagger} initial="hidden" animate="visible" className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <motion.div variants={fadeUp} className="space-y-6 min-w-0">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summaryStats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(platformStats.length ? platformStats : platformCatalog).map((platform) => (
              <PlatformCard key={platform.id} platform={platform} />
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="min-h-[600px] lg:sticky lg:top-20 lg:self-start">
          <ActivityFeed items={activityItems} autoRotate={!messages.length} />
        </motion.div>
      </motion.section>
    </div>
  );
}
