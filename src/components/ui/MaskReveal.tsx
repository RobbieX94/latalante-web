import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import styles from "./MaskReveal.module.css";

type Props = {
  children: ReactNode;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
};

/**
 * A line-wipe reveal for display headings: the text is always present
 * (visible default, no content gating), a clip-path mask lifts it into view.
 */
export function MaskReveal({ children, delay = 0, as = "h2", className }: Props) {
  const reduced = useReducedMotion();
  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag className={className}>
      <span className={styles.clip}>
        <motion.span
          className={styles.inner}
          initial={{ y: "110%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
        >
          {children}
        </motion.span>
      </span>
    </Tag>
  );
}
