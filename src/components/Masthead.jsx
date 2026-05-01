import styles from './Masthead.module.css';

export default function Masthead() {
  return (
    <header className={styles.masthead}>
      <div className={styles.wordmark}>
        Grand River <em>Holdings</em>
        <div className={styles.sub}>An Operator-Led Holding Company · Est. 2025</div>
      </div>
      <nav className={styles.nav}>
        <a href="#about">About</a>
        <a href="#look">Look For</a>
        <a href="#why">Why</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
