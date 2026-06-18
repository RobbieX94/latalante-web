import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { nav, brand, img } from "../../data/site";
import { CTA } from "../ui/CTA";
import styles from "./Nav.module.css";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.solid : ""}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label={`${brand.name} — inicio`}>
          <img src={img.logo} alt="" className={styles.logo} />
          <span className={styles.wordmark}>L'ATALANTE</span>
        </Link>

        <nav className={styles.links} aria-label="Principal">
          {nav.map((item) =>
            item.to.startsWith("/#") ? (
              <a key={item.to} href={item.to} className={styles.link}>
                {item.label}
              </a>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className={`${styles.link} ${pathname === item.to ? styles.active : ""}`}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className={styles.actions}>
          <CTA to="/lista-de-espera" variant="ghost" className={styles.cta}>
            Lista de espera
          </CTA>
          <button
            className={styles.burger}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? styles.x1 : ""} />
            <span className={open ? styles.x2 : ""} />
          </button>
        </div>
      </div>

      <div className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`}>
        {nav.map((item) =>
          item.to.startsWith("/#") ? (
            <a key={item.to} href={item.to} className={styles.sheetLink} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ) : (
            <Link key={item.to} to={item.to} className={styles.sheetLink}>
              {item.label}
            </Link>
          )
        )}
        <CTA to="/lista-de-espera" variant="gold" className={styles.sheetCta}>
          Únete a la lista de espera
        </CTA>
      </div>
    </header>
  );
}
