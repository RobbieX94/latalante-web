import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { piece, img } from "../../data/site";
import { CTA } from "../ui/CTA";
import styles from "./ThePiece.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;

// One image per narrative step (placeholder shots — swap when real product
// photography arrives).
const SLIDES = [img.studioProfile, img.closeup, img.detailSide, img.hero];

/** A stacked product photo that fades in across its slice of the scroll track. */
function ShowcaseSlide({
  src,
  index,
  total,
  progress,
}: {
  src: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const f = (end - start) * 0.45;
  const opacity = useTransform(
    progress,
    [start, start + f, end - f, end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0]
  );
  const scale = useTransform(
    progress,
    [start, (start + end) / 2, end],
    [1.06, 1, 1.06]
  );
  return (
    <motion.div className={styles.slide} style={{ opacity }}>
      <motion.img src={src} alt="" style={{ scale }} decoding="async" />
    </motion.div>
  );
}

export function ThePiece() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const total = piece.showcase.length;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Drive the active step from scroll.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive(i);
  });

  // 3D presentation: the whole product stack tilts as you scroll through it.
  const rotRaw = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-15, 15]);
  const rotateY = useSpring(rotRaw, { stiffness: 60, damping: 20, mass: 0.5 });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const step = piece.showcase[active];

  // Accessible, motion-free fallback: a plain stacked list, no pinning.
  if (reduced) {
    return (
      <section className={`section ${styles.piece}`} id="la-pieza">
        <div className="container">
          <p className="label amber">{piece.label}</p>
          <ol className={styles.staticList}>
            {piece.showcase.map((s, i) => (
              <li key={s.tag} className={styles.staticItem}>
                <img src={SLIDES[i]} alt="" className={styles.staticImg} />
                <div>
                  <span className={styles.stepTag}>{s.tag}</span>
                  <h2 className={styles.title}>{s.title}</h2>
                  <p className={styles.body}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className={`container ${styles.spec}`}>
          <dl className={styles.details}>
            {piece.details.map((d) => (
              <div key={d.k} className={styles.detailRow}>
                <dt>{d.k}</dt>
                <dd>{d.v}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.buy}>
            <div>
              <span className={styles.price}>{piece.price}</span>
              <span className={styles.edition}>{piece.edition}</span>
            </div>
            <CTA to="/lista-de-espera" variant="gold">
              Reservar
            </CTA>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.piece} id="la-pieza">
      <div
        className={styles.track}
        ref={trackRef}
        style={{ height: `${total * 100}vh` }}
      >
        <div className={styles.stick}>
          <div className="container">
            <div className={styles.grid}>
              {/* 3D product stage */}
              <div className={styles.stage}>
                <div className={styles.halo} aria-hidden="true" />
                <motion.div
                  className={styles.card}
                  style={{ rotateY, rotateX: reduced ? 0 : -2 }}
                >
                  {SLIDES.map((src, i) => (
                    <ShowcaseSlide
                      key={src}
                      src={src}
                      index={i}
                      total={total}
                      progress={scrollYProgress}
                    />
                  ))}
                </motion.div>
              </div>

              {/* Narrative synced to scroll */}
              <div className={styles.text}>
                <p className="label amber">{piece.label}</p>

                <div className={styles.stepWrap}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={reduced ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <span className={styles.stepTag}>{step.tag}</span>
                      <h2 className={styles.title}>{step.title}</h2>
                      <p className={styles.body}>{step.text}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className={styles.steps}>
                  {piece.showcase.map((s, i) => (
                    <span
                      key={s.tag}
                      className={`${styles.dot} ${i === active ? styles.dotOn : ""}`}
                    >
                      <i>{String(i + 1).padStart(2, "0")}</i>
                      {s.tag}
                    </span>
                  ))}
                </div>

                <div className={styles.rail} aria-hidden="true">
                  <motion.span style={{ scaleY: railScaleY }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spec + reservation, in normal flow once the showcase unpins */}
      <div className={`container ${styles.spec}`}>
        <dl className={styles.details}>
          {piece.details.map((d) => (
            <div key={d.k} className={styles.detailRow}>
              <dt>{d.k}</dt>
              <dd>{d.v}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.buy}>
          <div>
            <span className={styles.price}>{piece.price}</span>
            <span className={styles.edition}>{piece.edition}</span>
          </div>
          <CTA to="/lista-de-espera" variant="gold">
            Reservar
          </CTA>
        </div>
      </div>
    </section>
  );
}
