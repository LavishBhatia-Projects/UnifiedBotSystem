import { motion } from 'framer-motion';
import { Camera, Eye, EyeOff, Fingerprint, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import RuleBuilder from '../components/RuleBuilder';
import { botSections } from '../data/mockData';
import { fetchDailyContext, updateDailyContext } from '../lib/api';

function Toggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative inline-flex h-8 w-14 items-center rounded-full border transition ${enabled ? 'border-cyan-400/30 bg-cyan-400/20' : 'border-white/10 bg-white/7'}`}
    >
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition ${enabled ? 'translate-x-7 bg-cyan-100' : 'translate-x-1 bg-slate-300'}`}
      />
    </button>
  );
}

export default function ConfigurationPage() {
  const [activeSection, setActiveSection] = useState('general');
  const [apiVisible, setApiVisible] = useState(false);
  const [secretVisible, setSecretVisible] = useState(false);
  const [toggles, setToggles] = useState({ autoReply: true, suggestions: true, mediaHandling: false });
  const [tone, setTone] = useState('Friendly');
  const [contextData, setContextData] = useState({ mood: '', activity: '', notable: '' });
  const [savingContext, setSavingContext] = useState(false);

  useEffect(() => {
    let active = true;

    fetchDailyContext()
      .then((data) => {
        if (active) {
          setContextData({
            mood: data.mood || '',
            activity: data.activity || '',
            notable: data.notable || '',
          });
        }
      })
      .catch(() => {
        if (active) {
          setContextData({ mood: '', activity: '', notable: '' });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const saveContext = async () => {
    setSavingContext(true);

    try {
      await updateDailyContext(contextData);
    } finally {
      setSavingContext(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[260px_1fr]">
      <aside className="glass-card rounded-[2rem] p-4 xl:sticky xl:top-28 xl:self-start">
        <div className="rounded-[1.5rem] border border-white/8 bg-white/5 p-4">
          <p className="label-chip">Bot Configuration</p>
          <h2 className="mt-3 text-xl font-semibold text-white">Control Surface</h2>
          <p className="mt-2 text-sm text-slate-400">Tune the persona, behavior, and channel-specific automation rules.</p>
        </div>

        <div className="mt-4 space-y-2">
          {botSections.map((section) => {
            const Icon = section.icon;
            const active = activeSection === section.id;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${active ? 'bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)]' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <Icon className="h-4 w-4 text-cyan-300" />
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="space-y-6">
        <motion.section
          className="glass-card rounded-[2rem] p-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-5">
            <div>
              <h3 className="section-title">General Settings</h3>
              <p className="section-copy">Brand identity, upload assets, and token controls for the assistant.</p>
            </div>
            <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
              {activeSection.replace('-', ' ')}
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="space-y-4">
              <label className="block text-sm text-slate-300">
                Bot Name
                <input className="input-shell mt-2" defaultValue="NexBot Assistant" />
              </label>
              <label className="block text-sm text-slate-300">
                Description
                <textarea className="input-shell mt-2 min-h-[120px] resize-none" defaultValue="A neon control bot for cross-platform support, growth, and automation." />
              </label>
              <label className="block text-sm text-slate-300">
                Avatar Upload
                <div className="mt-2 flex items-center gap-3 rounded-3xl border border-dashed border-white/10 bg-white/5 px-4 py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Camera className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">Drop an avatar or browse</p>
                    <p className="text-xs text-slate-500">PNG, JPG, SVG up to 4MB</p>
                  </div>
                  <button type="button" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                    Browse
                  </button>
                </div>
              </label>
            </div>

            <div className="space-y-4">
              <div className="glass-card rounded-[1.75rem] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-cyan-300">
                    <Fingerprint className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Feature Flags</p>
                    <p className="text-sm text-slate-400">Enable or disable core automation behaviors.</p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    ['autoReply', 'Auto-reply'],
                    ['suggestions', 'Smart suggestions'],
                    ['mediaHandling', 'Media handling'],
                  ].map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/5 px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-white">{label}</p>
                        <p className="text-xs text-slate-500">{label} toggle for the assistant.</p>
                      </div>
                      <Toggle enabled={toggles[key]} onToggle={() => setToggles((current) => ({ ...current, [key]: !current[key] }))} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {['Friendly', 'Professional', 'Concise'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTone(option)}
                    className={`rounded-3xl border px-4 py-4 text-left transition ${tone === option ? 'border-cyan-400/30 bg-cyan-400/10 text-white shadow-[0_0_30px_rgba(0,245,255,0.1)]' : 'border-white/8 bg-white/5 text-slate-400 hover:bg-white/8 hover:text-white'}`}
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Tone</p>
                    <p className="mt-2 text-base font-semibold">{option}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <RuleBuilder />

          <div className="space-y-6">
            <section className="glass-card rounded-[1.75rem] p-5">
              <h3 className="section-title">Tokens and Secrets</h3>
              <p className="section-copy mt-2">Use the masked fields below to store API keys locally in this mock UI.</p>

              <div className="mt-5 space-y-4">
                <label className="block text-sm text-slate-300">
                  Platform API Key
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
                    <input className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500" type={apiVisible ? 'text' : 'password'} defaultValue="nexbot-prod-key-8e2f..." />
                    <button type="button" onClick={() => setApiVisible((current) => !current)} className="text-slate-400 transition hover:text-white">
                      {apiVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>

                <label className="block text-sm text-slate-300">
                  Secret Token
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
                    <input className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500" type={secretVisible ? 'text' : 'password'} defaultValue="secret-whatsapp-token-91b4..." />
                    <button type="button" onClick={() => setSecretVisible((current) => !current)} className="text-slate-400 transition hover:text-white">
                      {secretVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>
              </div>
            </section>

            <section className="glass-card rounded-[1.75rem] p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="section-title">Daily Context Sync</h3>
                  <p className="section-copy mt-2">Backed by <span className="font-mono text-cyan-200">/api/daily-context</span> in the Flask API.</p>
                </div>
                <button
                  type="button"
                  onClick={saveContext}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/15"
                >
                  {savingContext ? 'Saving…' : 'Save'}
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <label className="block text-sm text-slate-300">
                  Mood
                  <input
                    className="input-shell mt-2"
                    value={contextData.mood}
                    onChange={(event) => setContextData((current) => ({ ...current, mood: event.target.value }))}
                    placeholder="e.g. focused, calm, high-energy"
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Activity
                  <input
                    className="input-shell mt-2"
                    value={contextData.activity}
                    onChange={(event) => setContextData((current) => ({ ...current, activity: event.target.value }))}
                    placeholder="e.g. support queue, campaign prep"
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  Notable
                  <textarea
                    className="input-shell mt-2 min-h-[100px] resize-none"
                    value={contextData.notable}
                    onChange={(event) => setContextData((current) => ({ ...current, notable: event.target.value }))}
                    placeholder="Any notable context for the assistant"
                  />
                </label>
              </div>
            </section>

            <section className="glass-card rounded-[1.75rem] p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="section-title">Platform-specific notes</h3>
                  <p className="section-copy mt-2">Fine-tune limits, routing, and fallback messages per channel.</p>
                </div>
                <SlidersHorizontal className="h-5 w-5 text-cyan-300" />
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">Telegram: command mode, group filtering, and broadcast pacing.</div>
                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">Instagram: DM depth limits, reply windows, and media fallback.</div>
                <div className="rounded-2xl border border-white/8 bg-white/5 p-4">WhatsApp: contact tags, escalation queues, and attachment handling.</div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
