import { CTA } from "../components/ui/CTA";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <p className="label">Error 404</p>
      <h1 className={styles.title}>
        Te has perdido en la <span className={styles.italic}>niebla</span>.
      </h1>
      <p className={styles.body}>Esta página no existe. Volvamos a puerto.</p>
      <CTA to="/" variant="gold">
        Volver al inicio
      </CTA>
    </div>
  );
}
