import { motion, AnimatePresence } from 'framer-motion';
import { Download, Filter, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import { logs as fallbackLogs } from '../data/mockData';
import { fetchMessages } from '../lib/api';
import { capitalize, formatTimestamp } from '../lib/format';

function downloadCsv(rows) {
  const headers = ['id', 'platform', 'date', 'status', 'contact', 'summary'];
  const csv = [headers.join(','), ...rows.map((row) => headers.map((key) => `"${String(row[key]).replaceAll('"', '""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nexbot-logs.csv';
  link.click();
  URL.revokeObjectURL(url);
}

function normalizeStatus(message) {
  if (String(message.status).toLowerCase() === 'failed') {
    return 'failed';
  }

  return String(message.direction).toLowerCase() === 'outgoing' ? 'answered' : 'pending';
}

function buildConversationLogs(messages) {
  const grouped = new Map();

  messages.forEach((message) => {
    const key = `${message.platform}:${message.user_id}`;
    const entry = grouped.get(key) || {
      id: key,
      platform: capitalize(message.platform),
      date: message.timestamp,
      status: normalizeStatus(message),
      contact: message.user_name || message.user_id,
      summary: message.message_text || '(no text)',
      thread: [],
    };

    entry.thread.push({
      from: String(message.direction).toLowerCase() === 'outgoing' ? 'Bot' : 'User',
      text: message.message_text || '(no text)',
      timestamp: message.timestamp,
    });

    if (!entry.date || new Date(String(message.timestamp).replace(' ', 'T')) > new Date(String(entry.date).replace(' ', 'T'))) {
      entry.date = message.timestamp;
      entry.status = normalizeStatus(message);
      entry.summary = message.message_text || '(no text)';
      entry.contact = message.user_name || message.user_id;
    }

    grouped.set(key, entry);
  });

  return Array.from(grouped.values())
    .map((entry) => ({
      ...entry,
      thread: entry.thread.sort((left, right) => new Date(String(left.timestamp).replace(' ', 'T')) - new Date(String(right.timestamp).replace(' ', 'T'))),
      date: formatTimestamp(entry.date),
    }))
    .sort((left, right) => right.id.localeCompare(left.id));
}

export default function LogsPage() {
  const [messages, setMessages] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [platformFilter, setPlatformFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;

    fetchMessages({ limit: 200 })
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

  const conversations = useMemo(() => (messages.length ? buildConversationLogs(messages) : fallbackLogs), [messages]);
  const platforms = ['All', ...new Set(conversations.map((row) => row.platform))];
  const statuses = ['All', ...new Set(conversations.map((row) => row.status))];

  const filteredLogs = useMemo(
    () =>
      conversations.filter((row) => {
        const matchesPlatform = platformFilter === 'All' || row.platform === platformFilter;
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
        const matchesQuery = [row.platform, row.contact, row.summary, row.date].join(' ').toLowerCase().includes(query.toLowerCase());
        return matchesPlatform && matchesStatus && matchesQuery;
      }),
    [conversations, platformFilter, statusFilter, query],
  );

  return (
    <div className="space-y-6">
      <section className="glass-card rounded-[2rem] p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-chip">Conversation archive</span>
            <h2 className="mt-3 text-3xl font-semibold text-white">Logs and Chat History</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">
              Search by platform, date, or delivery status and expand rows to inspect the full conversation thread.
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadCsv(filteredLogs)}
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#00f5ff,#25d366)] px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_12px_28px_rgba(0,245,255,0.2)] transition hover:brightness-110"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3">
            <Search className="h-4 w-4 text-slate-500" />
            <input
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              placeholder="Search contacts, messages, or dates"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3">
            <Filter className="h-4 w-4 text-slate-500" />
            <select className="w-full bg-transparent text-sm text-white outline-none" value={platformFilter} onChange={(event) => setPlatformFilter(event.target.value)}>
              {platforms.map((platform) => (
                <option key={platform}>{platform}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3">
            <Filter className="h-4 w-4 text-slate-500" />
            <select className="w-full bg-transparent text-sm text-white outline-none" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="glass-card overflow-hidden rounded-[2rem]">
        <div className="grid grid-cols-[1.1fr_1fr_0.8fr_1.1fr_0.8fr] gap-4 border-b border-white/8 px-5 py-4 text-xs uppercase tracking-[0.2em] text-slate-500">
          <span>Platform</span>
          <span>Contact</span>
          <span>Status</span>
          <span>Date</span>
          <span className="text-right">Action</span>
        </div>

        <div className="divide-y divide-white/8">
          {filteredLogs.map((row) => {
            const expanded = expandedId === row.id;

            return (
              <div key={row.id} className="px-5 py-4">
                <button
                  type="button"
                  onClick={() => setExpandedId((current) => (current === row.id ? null : row.id))}
                  className="grid w-full grid-cols-[1.1fr_1fr_0.8fr_1.1fr_0.8fr] items-center gap-4 text-left"
                >
                  <div>
                    <p className="font-semibold text-white">{row.platform}</p>
                    <p className="mt-1 text-sm text-slate-500">{row.summary}</p>
                  </div>
                  <p className="font-mono text-sm text-slate-300">{row.contact}</p>
                  <StatusBadge status={row.status} label={capitalize(row.status)} />
                  <p className="font-mono text-sm text-slate-400">{row.date}</p>
                  <span className="justify-self-end rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                    {expanded ? 'Collapse' : 'Expand'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.26 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 rounded-[1.5rem] border border-white/8 bg-slate-950/50 p-4">
                        <div className="space-y-3 border-l border-white/10 pl-4">
                          {row.thread.map((message, index) => (
                            <div key={`${row.id}-${index}`} className="rounded-2xl border border-white/8 bg-white/5 p-3">
                              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{message.from}</p>
                              <p className="mt-1 text-sm leading-6 text-slate-200">{message.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
