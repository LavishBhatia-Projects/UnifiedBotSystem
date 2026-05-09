import { Bot, Menu, PlugZap, Search } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/configuration', label: 'Configuration' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/logs', label: 'Logs' },
];

export default function Navbar({ onMenuToggle }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/8 bg-[linear-gradient(180deg,rgba(8,12,24,0.9),rgba(6,10,20,0.85))] backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1650px] px-6 sm:px-8">
        <div className="glass-card flex items-center gap-4 rounded-[1.5rem] px-4 py-3">
          <button
            type="button"
            onClick={onMenuToggle}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(0,245,255,0.2),rgba(255,45,120,0.18))] text-white shadow-glow">
              <Bot className="h-5 w-5" />
              <span className="absolute inset-0 rounded-2xl border border-white/10" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Unified Bot Ops</p>
              <h1 className="text-lg font-semibold text-white">NexBot</h1>
            </div>
          </div>

          <nav className="ml-6 hidden items-center gap-2 xl:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400 md:flex">
              <Search className="h-4 w-4" />
              <span>Search bots, logs, keywords</span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#00f5ff,#ff2d78)] px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_12px_28px_rgba(0,245,255,0.22)] transition hover:brightness-110"
            >
              <PlugZap className="h-4 w-4" />
              Connect Bot
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
