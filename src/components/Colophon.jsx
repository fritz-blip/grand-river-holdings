import styles from './Colophon.module.css';

export default function Colophon() {
  return (
    <footer className={styles.colophon}>
      <span>© MMXXVI · Grand River Holdings LLC. All rights reserved.</span>
      <span>New York City</span>
      <span className={styles.value}>grandriverholdings.com</span>
    </footer>
  );
}
