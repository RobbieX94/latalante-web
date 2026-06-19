import { Reveal } from "../ui/Reveal";
import { MaskReveal } from "../ui/MaskReveal";
import { Marquee } from "../ui/Marquee";
import styles from "./Manifesto.module.css";

export function Manifesto() {
  return (
    <>
      <Marquee
        items={[
          "Hecho a mano en España",
          "Edición numerada",
          "El Destello",
          "Cosida a mano",
          "Nacido para la noche",
        ]}
      />
      <section className={`section paper ${styles.manifesto}`}>
        <div className="container">
          <Reveal>
            <p className={styles.lede}>
              No vestimos cabezas.
            </p>
          </Reveal>
          <MaskReveal as="h2" className={styles.statement} delay={0.1}>
            <>
              Coronamos <span className={styles.italicGold}>personajes</span>.
            </>
          </MaskReveal>
          <Reveal delay={0.2}>
            <p className={styles.body}>
              L'Atalante nace entre lo clásico y lo onírico, entre el mar y la
              noche. Una sombrerería de autor que confecciona cada pieza a mano,
              con lino crudo, terciopelo y un bordado en oro que parece guardar
              luz propia.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
