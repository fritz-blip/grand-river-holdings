import styles from './Hero.module.css';

const HEADLINES = [
  { lead: 'We acquire, operate, and ', em: 'grow', tail: ' essential B2B technology services companies.' },
  { lead: 'A permanent home for the ', em: 'IT services', tail: ' companies that quietly run American business.' },
  { lead: 'Operator-led capital for ', em: 'owner-operators', tail: ' ready to step away from the businesses they\'ve built.' },
  { lead: 'Building the next generation of ', em: 'essential', tail: ' technology services — one company at a time.' },
];

export default function Hero({ headlineIndex = 0 }) {
  const { lead, em, tail } = HEADLINES[headlineIndex % HEADLINES.length];

  return (
    <section className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.meta}>
          <div className={styles.row}><span>Vehicle</span><span className={styles.value}>Operator-led holding co.</span></div>
          <div className={styles.row}><span>Hold Period</span><span className={styles.value}>Indefinite</span></div>
          <div className={styles.row}><span>Sector</span><span className={styles.value}>B2B IT services</span></div>
          <div className={styles.row}><span>Geography</span><span className={styles.value}>NYC metro / nat'l remote</span></div>
          <div className={styles.row}><span>Operating Co.</span><span className={styles.value}>Riverway Tech</span></div>
        </div>
        <div className={styles.content}>
          <h1 className={styles.headline}>
            {lead}<em>{em}</em>{tail}
          </h1>
          <p className={styles.sub}>
            Grand River Holdings is a permanent home for IT services businesses. We partner with owner-operators looking for succession, growth, or a long-term stewardship of what they've built.
          </p>
          <div className={styles.ctas}>
            <button className={styles.btnPrimary}>Discuss a Business →</button>
            <button className={styles.btnGhost}>Read Our Approach</button>
          </div>
        </div>
      </div>
    </section>
  );
}
