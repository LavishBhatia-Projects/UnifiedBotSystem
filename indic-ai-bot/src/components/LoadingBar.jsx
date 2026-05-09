import { AnimatePresence, motion } from 'framer-motion';
import useRouteProgress from '../hooks/useRouteProgress';

export default function LoadingBar() {
  const visible = useRouteProgress();

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed left-0 top-0 z-[80] h-1 w-full overflow-hidden bg-slate-950/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-emerald-400 shadow-[0_0_18px_rgba(0,245,255,0.55)]"
            initial={{ scaleX: 0.08 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.68, ease: 'easeOut' }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
