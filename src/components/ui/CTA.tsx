import { Link } from "react-router-dom";
import styles from "./CTA.module.css";

type Props = {
  to: string;
  children: React.ReactNode;
  variant?: "gold" | "ghost";
  className?: string;
};

export function CTA({ to, children, variant = "gold", className = "" }: Props) {
  const cls = `${styles.cta} ${styles[variant]} ${className}`;
  if (to.startsWith("/") && !to.includes("#")) {
    return (
      <Link to={to} className={cls}>
        <span>{children}</span>
      </Link>
    );
  }
  return (
    <a href={to} className={cls}>
      <span>{children}</span>
    </a>
  );
}
