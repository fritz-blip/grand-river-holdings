import styles from './TableOfContents.module.css';

const SECTIONS = [
  { href: '#about', num: '§ 01', title: ['About ', 'Grand River'] },
  { href: '#look',  num: '§ 02', title: ['What We ', 'Look For'] },
  { href: '#why',   num: '§ 03', title: ['Why ', 'Grand River'] },
  { href: '#contact', num: '§ 04', title: ['', 'Contact', ' Us'] },
];

export default function TableOfContents() {
  return (
    <nav className={styles.toc}>
      <a href="#about" className={styles.item}>
        <div className={styles.num}>§ 01</div>
        <div className={styles.title}>About <em>Grand River</em></div>
      </a>
      <a href="#look" className={styles.item}>
        <div className={styles.num}>§ 02</div>
        <div className={styles.title}>What We <em>Look For</em></div>
      </a>
      <a href="#why" className={styles.item}>
        <div className={styles.num}>§ 03</div>
        <div className={styles.title}>Why <em>Grand River</em></div>
      </a>
      <a href="#contact" className={styles.item}>
        <div className={styles.num}>§ 04</div>
        <div className={styles.title}><em>Contact</em> Us</div>
      </a>
    </nav>
  );
}
