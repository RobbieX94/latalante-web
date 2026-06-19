import { Link } from "react-router-dom";
import { brand, img, nav } from "../../data/site";
import { CTA } from "../ui/CTA";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.callout}>
          <p className={styles.kicker}>La Primera Travesía</p>
          <h2 className={styles.title}>
            Encendamos el <span className={styles.italicAmber}>destello</span>.
          </h2>
          <CTA to="/lista-de-espera" variant="gold">
            Únete a la lista de espera
          </CTA>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.brand}>
            <img src={img.logo} alt="" className={styles.logo} />
            <span>L'ATALANTE</span>
          </Link>
          <p className={styles.note}>{brand.origin}.</p>
          <p className={styles.note}>Edición limitada y numerada.</p>
        </div>

        <nav className={styles.col} aria-label="Navegación del pie">
          <span className={styles.colHead}>Explorar</span>
          {nav.map((n) =>
            n.to.startsWith("/#") ? (
              <a key={n.to} href={n.to}>{n.label}</a>
            ) : (
              <Link key={n.to} to={n.to}>{n.label}</Link>
            )
          )}
          <Link to="/lista-de-espera">Lista de espera</Link>
        </nav>

        <div className={styles.col}>
          <span className={styles.colHead}>Contacto</span>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href={brand.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <span className={styles.muted}>{brand.domain}</span>
        </div>
      </div>

      <div className={styles.legal}>
        <span>© {new Date().getFullYear()} L'Atalante · Hecho a mano en España</span>
        <span className={styles.muted}>Nacido para la noche</span>
      </div>
    </footer>
  );
}
