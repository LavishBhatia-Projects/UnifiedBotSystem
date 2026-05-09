import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { keywordRules } from '../data/mockData';

export default function RuleBuilder() {
  const [rules, setRules] = useState(keywordRules);

  const updateRule = (id, field, value) => {
    setRules((currentRules) => currentRules.map((rule) => (rule.id === id ? { ...rule, [field]: value } : rule)));
  };

  const addRule = () => {
    const nextId = rules.length ? Math.max(...rules.map((rule) => rule.id)) + 1 : 1;
    setRules((currentRules) => [...currentRules, { id: nextId, keyword: '', response: '', channel: 'Telegram' }]);
  };

  const removeRule = (id) => {
    setRules((currentRules) => currentRules.filter((rule) => rule.id !== id));
  };

  return (
    <div className="glass-card rounded-[1.75rem] p-5">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Keyword to Response Rules</h3>
          <p className="text-sm text-slate-400">Map trigger terms to the bot’s behavior for each channel.</p>
        </div>
        <button
          type="button"
          onClick={addRule}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/15"
        >
          <Plus className="h-4 w-4" />
          Add Row
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <AnimatePresence initial={false}>
          {rules.map((rule) => (
            <motion.div
              key={rule.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid gap-3 rounded-3xl border border-white/8 bg-white/4 p-4 xl:grid-cols-[160px_1fr_140px_auto]"
            >
              <input
                className="input-shell"
                value={rule.keyword}
                onChange={(event) => updateRule(rule.id, 'keyword', event.target.value)}
                placeholder="keyword"
              />
              <textarea
                className="input-shell min-h-[52px] resize-none"
                value={rule.response}
                onChange={(event) => updateRule(rule.id, 'response', event.target.value)}
                placeholder="response template"
              />
              <select
                className="input-shell"
                value={rule.channel}
                onChange={(event) => updateRule(rule.id, 'channel', event.target.value)}
              >
                <option>Telegram</option>
                <option>Instagram</option>
                <option>WhatsApp</option>
              </select>
              <button
                type="button"
                onClick={() => removeRule(rule.id)}
                className="inline-flex items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-rose-200 transition hover:bg-rose-400/15"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
