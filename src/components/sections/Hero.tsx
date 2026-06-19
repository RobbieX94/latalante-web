import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { brand, img } from "../../data/site";
import { CTA } from "../ui/CTA";
import styles from "./Hero.module.css";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Cursor-driven parallax (normalized -0.5..0.5 from section center)
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 55, damping: 18, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const mediaX = useTransform(sx, [-0.5, 0.5], reduced ? [0, 0] : [14, -14]);
  const glowX = useTransform(sx, [-0.5, 0.5], reduced ? [0, 0] : [-32, 32]);
  const glowY = useTransform(sy, [-0.5, 0.5], reduced ? [0, 0] : [-24, 24]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduced) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function resetPointer() {
    px.set(0);
    py.set(0);
  }

  return (
    <section
      className={styles.hero}
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div className={styles.media} style={{ y, scale, x: mediaX }}>
        <img src={img.hero} alt="Retrato con la gorra L'Atalante iluminada en la oscuridad" />
      </motion.div>
      <div className={styles.veil} />
      {/* Ambient amber light — slow drifting beams + breathing glow (adapted to CSS modules) */}
      <div className={styles.aurora} aria-hidden="true">
        <span className={styles.beam} />
        <span className={`${styles.beam} ${styles.beam2}`} />
      </div>
      <motion.div className={styles.glow} aria-hidden="true" style={{ x: glowX, y: glowY }} />

      <motion.div className={styles.content} style={{ opacity: fade }}>
        <div className={styles.inner}>
          <motion.p
            className={styles.origin}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {brand.origin}
            <motion.span
              className={styles.rule}
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            />
          </motion.p>

          <h1 className={styles.title}>
            {"Nacido para".split(" ").map((w, i) => (
              <motion.span
                key={w}
                className={styles.word}
                initial={reduced ? false : { opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.08 }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
            <motion.span
              className={`${styles.word} ${styles.italic}`}
              initial={reduced ? false : { opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
              la noche
            </motion.span>
          </h1>

          <motion.p
            className={styles.sub}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.65 }}
          >
            La gorra de autor con la firma del bordado en oro. Cosida a mano, en
            edición limitada y numerada.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          >
            <CTA to="/lista-de-espera" variant="gold">
              Únete a la lista de espera
            </CTA>
            <CTA to="/#el-oficio" variant="ghost">
              Descubrir el oficio
            </CTA>
          </motion.div>
        </div>

        <div className={styles.scroll} aria-hidden="true">
          <span>Desliza</span>
          <span className={styles.line} />
        </div>
      </motion.div>
    </section>
  );
}
