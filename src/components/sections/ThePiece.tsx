import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { piece, img } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { MaskReveal } from "../ui/MaskReveal";
import { CTA } from "../ui/CTA";
import styles from "./ThePiece.module.css";

export function ThePiece() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["7%", "-7%"]);

  return (
    <section className={`section ${styles.piece}`} id="la-pieza">
      <div className={`container ${styles.grid}`}>
        <div className={styles.media} ref={ref}>
          <Reveal y={40}>
            <figure className={styles.figure}>
              <motion.img
                style={{ y, scale: 1.12 }}
                src={img.closeup}
                alt="Primer plano de la visera azul translúcida y el bordado en oro de la gorra"
                decoding="async"
              />
            </figure>
          </Reveal>
          <div className={styles.glow} aria-hidden="true" />
        </div>

        <div className={styles.text}>
          <Reveal>
            <p className={`label blue ${styles.label}`}>{piece.label}</p>
          </Reveal>
          <MaskReveal as="h2" className={styles.title} delay={0.05}>
            {piece.title}
          </MaskReveal>
          <Reveal delay={0.1}>
            <p className={styles.body}>{piece.body}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className={styles.details}>
              {piece.details.map((d) => (
                <div key={d.k} className={styles.detailRow}>
                  <dt>{d.k}</dt>
                  <dd>{d.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2}>
            <div className={styles.footerRow}>
              <div>
                <span className={styles.price}>{piece.price}</span>
                <span className={styles.edition}>{piece.edition}</span>
              </div>
              <CTA to="/lista-de-espera" variant="gold">
                Reservar
              </CTA>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
