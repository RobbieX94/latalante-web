import { piece, img } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { CTA } from "../ui/CTA";
import styles from "./ThePiece.module.css";

export function ThePiece() {
  return (
    <section className={`section ${styles.piece}`} id="la-pieza">
      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          <Reveal y={40}>
            <figure className={styles.figure}>
              <img src={img.closeup} alt="Primer plano de la visera azul translúcida y el bordado en oro de la gorra" />
            </figure>
          </Reveal>
          <div className={styles.glow} aria-hidden="true" />
        </div>

        <div className={styles.text}>
          <Reveal>
            <p className={`label blue ${styles.label}`}>{piece.label}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className={styles.title}>{piece.title}</h2>
          </Reveal>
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
