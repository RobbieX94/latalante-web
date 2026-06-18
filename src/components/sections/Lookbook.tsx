import { lookbook } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { MaskReveal } from "../ui/MaskReveal";
import styles from "./Lookbook.module.css";

export function Lookbook() {
  return (
    <section className={`section ${styles.lookbook}`} id="lookbook">
      <div className="container">
        <header className={styles.head}>
          <MaskReveal as="h2" className={styles.title}>
            Lookbook
          </MaskReveal>
          <Reveal delay={0.08}>
            <p className={styles.sub}>
              Cada imagen, un fotograma. El destello azul en la noche.
            </p>
          </Reveal>
        </header>

        <div className={styles.grid}>
          {lookbook.map((shot, i) => (
            <Reveal
              key={shot.src}
              delay={(i % 3) * 0.06}
              className={`${styles.cell} ${shot.span === 2 ? styles.wide : ""}`}
            >
              <figure className={styles.figure}>
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
