import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  animate,
} from "framer-motion";
import { brand, img } from "../../data/site";
import styles from "./Preloader.module.css";

const SESSION_KEY = "latalante:loaded";
const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * First-load curtain. Draws the logo mark + wordmark while a loading rail
 * fills, then lifts the black panel to reveal the site. Plays once per
 * session and collapses to an instant fade under reduced motion.
 * NOTE: the logo here is a placeholder mark, not the final identity.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  // Skip entirely on subsequent in-session navigations.
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return true;
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  });

  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => `${Math.round(v)}`);
  const scaleX = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    if (!show) return;

    // Lock scroll while the curtain is up.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const hold = reduced ? 250 : 1900;
    const controls = animate(progress, 100, {
      duration: reduced ? 0.25 : 1.7,
      ease: [0.4, 0.1, 0.2, 1],
    });
    const t = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setShow(false);
    }, hold);

    return () => {
      controls.stop();
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [show, reduced, progress]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={styles.preloader}
          initial={false}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0.3 } }
              : { y: "-100%", transition: { duration: 1, ease: EASE } }
          }
        >
          <motion.div
            className={styles.halo}
            initial={reduced ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          <div className={styles.inner}>
            <motion.img
              src={img.logo}
              alt=""
              className={styles.mark}
              initial={reduced ? false : { opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            />
            <motion.span
              className={styles.wordmark}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            >
              {brand.name}
            </motion.span>
            <motion.div
              className={styles.meta}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            >
              <span className={styles.rail}>
                <motion.span className={styles.fill} style={{ scaleX }} />
              </span>
              <motion.span className={styles.count} aria-hidden="true">
                {pct}
              </motion.span>
            </motion.div>
            <motion.span
              className={styles.tagline}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.65 }}
            >
              {brand.origin}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
