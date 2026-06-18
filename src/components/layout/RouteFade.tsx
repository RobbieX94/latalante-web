import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";

/**
 * Crossfades between routes. Nav and Footer live outside this wrapper and
 * persist across navigations; only the page body transitions.
 */
export function RouteFade() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduced = useReducedMotion();

  if (reduced) return <>{outlet}</>;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
}
