import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, LayoutDashboard, PieChart, PanelLeftClose, SlidersHorizontal, BookText, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/configuration', label: 'Configuration', icon: SlidersHorizontal },
  { to: '/analytics', label: 'Analytics', icon: PieChart },
  { to: '/logs', label: 'Logs', icon: BookText },
];

export default function Sidebar({ collapsed, mobileOpen, onToggleCollapse, onCloseMobile }) {
  return (
    <>
      {/* Desktop Sidebar (visible on lg+) */}
      <motion.aside
        className="hidden h-full flex-col border-r border-white/8 bg-[linear-gradient(180deg,rgba(8,12,24,0.96),rgba(6,10,20,0.92))] backdrop-blur-xl lg:flex"
        initial={false}
        animate={{ width: collapsed ? 96 : 292 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex h-full flex-col overflow-hidden px-4 py-5">
          {/* Logo Section */}
          <div className="mb-6 flex items-center justify-between gap-3 rounded-[1.4rem] border border-white/8 bg-white/5 p-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(0,245,255,0.18),rgba(37,211,102,0.18))] text-cyan-200 shadow-neon">
                <PanelLeftClose className="h-5 w-5" />
              </div>
              {!collapsed ? (
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Control Hub</p>
                  <p className="text-sm font-semibold text-white">NexBot Ops</p>
                </div>
              ) : null}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link-active' : ''} ${collapsed ? 'justify-center px-2 lg:px-0' : ''}`
                  }
                >
                  <Icon className="h-5 w-5 shrink-0 text-cyan-300" />
                  {!collapsed ? <span className="truncate">{item.label}</span> : null}
                </NavLink>
              );
            })}
          </nav>

          {/* Status Section */}
          <div className="space-y-3 border-t border-white/8 pt-4">
            <div className="glass-card rounded-[1.5rem] p-4">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Status</p>
              {!collapsed ? <p className="mt-2 line-clamp-2 text-xs text-slate-300">All channels synchronised. No delivery lag detected.</p> : null}
              <div className="mt-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(74,222,128,0.75)]" />
                {!collapsed ? <span className="text-xs font-medium text-emerald-200">Operational</span> : null}
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleCollapse}
              className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            >
              {!collapsed ? <span>Collapse</span> : <span>Expand</span>}
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Sidebar (visible on mobile, overlays) */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.aside
              className="fixed inset-y-0 left-0 z-40 w-[292px] border-r border-white/8 bg-[linear-gradient(180deg,rgba(8,12,24,0.96),rgba(6,10,20,0.92))] backdrop-blur-xl lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex h-full flex-col overflow-hidden px-4 py-5">
                {/* Logo Section */}
                <div className="mb-6 flex items-center justify-between gap-3 rounded-[1.4rem] border border-white/8 bg-white/5 p-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(0,245,255,0.18),rgba(37,211,102,0.18))] text-cyan-200 shadow-neon">
                      <PanelLeftClose className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Control Hub</p>
                      <p className="text-sm font-semibold text-white">NexBot Ops</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onCloseMobile}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
                    aria-label="Close sidebar"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
                  {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                        onClick={onCloseMobile}
                      >
                        <Icon className="h-5 w-5 shrink-0 text-cyan-300" />
                        <span className="truncate">{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>

                {/* Status Section */}
                <div className="space-y-3 border-t border-white/8 pt-4">
                  <div className="glass-card rounded-[1.5rem] p-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Status</p>
                    <p className="mt-2 text-xs text-slate-300">All channels synchronised.</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(74,222,128,0.75)]" />
                      <span className="text-xs font-medium text-emerald-200">Operational</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* Mobile Overlay */}
            <motion.button
              type="button"
              className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
              onClick={onCloseMobile}
              aria-label="Close sidebar overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
