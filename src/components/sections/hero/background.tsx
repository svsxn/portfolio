import styles from "./hero.module.css";

export function HeroBackground() {
  return <div aria-hidden="true" className={styles.backdrop} />;
}
