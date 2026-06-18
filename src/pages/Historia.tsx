import { story, img } from "../data/site";
import { Reveal } from "../components/ui/Reveal";
import { MaskReveal } from "../components/ui/MaskReveal";
import { CTA } from "../components/ui/CTA";
import styles from "./Historia.module.css";

export default function Historia() {
  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroMedia} aria-hidden="true">
          <img src={img.sunset} alt="" />
          <div className={styles.heroVeil} />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <Reveal>
            <p className="label">La Historia</p>
          </Reveal>
          <MaskReveal as="h1" className={styles.title} delay={0.08}>
            {story.title}
          </MaskReveal>
          <Reveal delay={0.14}>
            <p className={styles.lede}>{story.lede}</p>
          </Reveal>
        </div>
      </header>

      <div className={`container ${styles.body}`}>
        <div className={styles.col}>
          {story.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === story.paragraphs.length - 1 ? styles.closing : styles.para}>
                {p}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <div className={styles.cta}>
              <CTA to="/lista-de-espera" variant="gold">
                Únete a la lista de espera
              </CTA>
            </div>
          </Reveal>
        </div>

        <Reveal y={40} className={styles.figureWrap}>
          <figure className={styles.figure}>
            <img src={img.portraitCream} alt="Retrato con la gorra de lino y visera azul bajo luz suave" />
          </figure>
        </Reveal>
      </div>
    </article>
  );
}
