import { craftSteps, img } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { MaskReveal } from "../ui/MaskReveal";
import styles from "./Craft.module.css";

export function Craft() {
  return (
    <section className={styles.craft} id="el-oficio">
      <div className={styles.bg} aria-hidden="true">
        <img src={img.goldenWindow} alt="" />
        <div className={styles.bgVeil} />
      </div>

      <div className={`container ${styles.inner}`}>
        <header className={styles.head}>
          <Reveal>
            <p className="label">El Oficio</p>
          </Reveal>
          <MaskReveal as="h2" className={styles.title} delay={0.08}>
            <>
              Cuatro gestos, <span className={styles.italic}>una pieza</span>.
            </>
          </MaskReveal>
          <Reveal delay={0.14}>
            <p className={styles.intro}>
              Cada gorra recorre el taller a mano. Estas son las cuatro etapas
              que la convierten en una pieza de autor.
            </p>
          </Reveal>
        </header>

        <ol className={styles.steps}>
          {craftSteps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 0.08} className={styles.step}>
              <span className={styles.num}>{step.n}</span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
