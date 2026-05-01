import styles from './TopBar.module.css';

export default function TopBar() {
  return (
    <div className={styles.top}>
      <div className={styles.left}>
        <span>Vol. I</span>
        <span>No. 01</span>
        <span>NYC · MMXXVI</span>
      </div>
      <div>An Operator-Led Holding Company</div>
    </div>
  );
}
