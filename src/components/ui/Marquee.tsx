import styles from "./Marquee.module.css";

type Props = { items: string[] };

export function Marquee({ items }: Props) {
  const loop = [...items, ...items];
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.track}>
        {loop.map((it, i) => (
          <span key={i} className={styles.item}>
            {it}
            <span className={styles.dot}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
