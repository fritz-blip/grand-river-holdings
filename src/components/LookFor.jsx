import styles from './LookFor.module.css';

const SECTORS = [
  ['I.', 'Managed Service Providers'],
  ['II.', 'Managed Security (MSSPs)'],
  ['III.', 'IT Consulting'],
  ['IV.', 'Cybersecurity Services'],
  ['V.', 'B2B SaaS'],
  ['VI.', 'Tech-Enabled Services'],
  ['VII.', 'Fintech & Compliance'],
  ['VIII.', 'Value-Added Resellers'],
];

export default function LookFor() {
  return (
    <section className={styles.sec} id="look">
      <div className={styles.head}>
        <div>
          <div className={styles.label}>Section · Two</div>
          <div className={styles.num}>02.</div>
        </div>
        <h2>
          Established IT services businesses with steady cash flow and a{' '}
          <em>diversified</em> B2B customer base.
        </h2>
      </div>

      <div className={styles.critGrid}>
        <div className={styles.col}>
          <h4>Financial Profile</h4>
          <ul>
            <li><span className={styles.k}>Earnings / EBITDA / SDE</span><span className={styles.v}>$500K +</span></li>
            <li><span className={styles.k}>Operating history</span><span className={styles.v}>2+ years</span></li>
            <li><span className={styles.k}>Performance</span><span className={styles.v}>Stable or growing</span></li>
            <li><span className={styles.k}>Customer concentration</span><span className={styles.v}>No client &gt; 20%</span></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4>Operational Fit</h4>
          <ul>
            <li><span className={styles.k}>Customer base</span><span className={styles.v}>B2B</span></li>
            <li><span className={styles.k}>Geography</span><span className={styles.v}>NYC metro / nationwide remote</span></li>
            <li><span className={styles.k}>Independence</span><span className={styles.v}>Stand-alone or platform</span></li>
            <li><span className={styles.k}>Operator transition</span><span className={styles.v}>Succession-friendly</span></li>
          </ul>
        </div>
      </div>

      <div className={styles.sectors}>
        {SECTORS.map(([n, name]) => (
          <div key={n} className={styles.sectorItem}>
            <div className={styles.sectorNum}>{n}</div>
            <div className={styles.sectorName}>{name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
