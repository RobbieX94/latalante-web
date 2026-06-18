import { waitlist, img } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { MaskReveal } from "../ui/MaskReveal";
import { WaitlistForm } from "../ui/WaitlistForm";
import styles from "./WaitlistSection.module.css";

export function WaitlistSection() {
  return (
    <section className={styles.wl} id="lista">
      <div className={styles.media} aria-hidden="true">
        <img src={img.blueNight} alt="" />
        <div className={styles.veil} />
      </div>

      <div className={`container ${styles.inner}`}>
        <Reveal>
          <p className="label">{waitlist.label}</p>
        </Reveal>
        <MaskReveal as="h2" className={styles.title} delay={0.06}>
          {waitlist.title}
        </MaskReveal>
        <Reveal delay={0.12}>
          <p className={styles.body}>{waitlist.body}</p>
        </Reveal>

        <Reveal delay={0.18}>
          <ul className={styles.perks}>
            {waitlist.perks.map((p) => (
              <li key={p}>
                <span className={styles.mark} aria-hidden="true">✦</span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.24}>
          <div className={styles.formWrap}>
            <WaitlistForm id="wl-home" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
