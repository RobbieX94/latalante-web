import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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

  return (
    <section className={styles.hero} ref={ref}>
      <motion.div className={styles.media} style={{ y, scale }}>
        <img src={img.hero} alt="Retrato con la gorra L'Atalante de visera azul iluminada en la oscuridad" />
      </motion.div>
      <div className={styles.veil} />
      <div className={styles.glow} aria-hidden="true" />

      <motion.div className={styles.content} style={{ opacity: fade }}>
        <div className={styles.inner}>
          <motion.p
            className={styles.origin}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {brand.origin}
          </motion.p>

          <h1 className={styles.title}>
            {"Nacido para".split(" ").map((w, i) => (
              <motion.span
                key={w}
                className={styles.word}
                initial={reduced ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.08 }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
            <motion.span
              className={`${styles.word} ${styles.italic}`}
              initial={reduced ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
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
            La gorra de autor con la firma de la visera azul. Cosida a mano, en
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
