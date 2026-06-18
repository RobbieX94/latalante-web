import { waitlist, img } from "../data/site";
import { Reveal } from "../components/ui/Reveal";
import { MaskReveal } from "../components/ui/MaskReveal";
import { WaitlistForm } from "../components/ui/WaitlistForm";
import styles from "./ListaDeEspera.module.css";

const faqs = [
  {
    q: "¿Qué es la Primera Travesía?",
    a: "La primera edición limitada y numerada de la gorra L'Atalante. Se produce contra reserva: cada pieza está hecha a mano y lleva su propio número.",
  },
  {
    q: "¿Apuntarme me compromete a comprar?",
    a: "No. La lista de espera te da acceso anticipado y numeración prioritaria cuando abramos las reservas. Sin compromiso hasta que decidas reservar.",
  },
  {
    q: "¿Cuándo se abre?",
    a: "Avisaremos a la lista antes que a nadie, por email. Los suscriptores entran primero.",
  },
];

export default function ListaDeEspera() {
  return (
    <div className={styles.page}>
      <div className={styles.media} aria-hidden="true">
        <img src={img.studioFront} alt="" />
        <div className={styles.veil} />
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.lead}>
          <Reveal>
            <p className="label">{waitlist.label}</p>
          </Reveal>
          <MaskReveal as="h1" className={styles.title} delay={0.06}>
            <>
              Sé de los <span className={styles.italic}>primeros</span>
            </>
          </MaskReveal>
          <Reveal delay={0.12}>
            <p className={styles.body}>{waitlist.body}</p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className={styles.formWrap}>
              <WaitlistForm id="wl-page" />
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className={styles.perks}>
              {waitlist.perks.map((p) => (
                <li key={p}>
                  <span aria-hidden="true">✦</span> {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal y={40} className={styles.faqs}>
          <h2 className={styles.faqHead}>Antes de embarcar</h2>
          <dl>
            {faqs.map((f) => (
              <div key={f.q} className={styles.faq}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  );
}
