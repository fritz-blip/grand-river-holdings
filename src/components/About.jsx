import styles from './About.module.css';

export default function About({ showRiverway = true }) {
  return (
    <section className={styles.sec} id="about">
      <div className={styles.head}>
        <div>
          <div className={styles.label}>Section · One</div>
          <div className={styles.num}>01.</div>
        </div>
        <h2>
          Operators, not allocators. We run the businesses we own —{' '}
          <em>patiently</em>, and from the inside.
        </h2>
      </div>

      <div className={styles.cols}>
        <p className={styles.lede}>
          Grand River Holdings is a permanent home for IT services companies, bringing hands-on
          technology, compliance, and operations experience to every business we acquire.
        </p>
        <p>
          We are not a private equity firm. We do not raise vehicles, mark to market, or chase
          exits. We acquire one business at a time and stay involved in the work — supporting the
          team, the customers, and the systems that made it valuable.
        </p>
        <p>
          For owners weighing succession, this means a buyer who understands the operating
          realities of an IT services book, and intends to keep building on what you've made. We
          measure progress in decades, not quarters.
        </p>
      </div>

      <div className={styles.founder}>
        <div className={styles.founderText}>
          <div className={styles.role}>Founder &amp; Managing Partner</div>
          <h3>Fritz Charles</h3>
          <p>
            A technology executive with more than fifteen years of experience across fintech,
            product management, compliance, and digital operations. Leadership roles at Circle
            Internet Financial, Meta/Instagram, and Barclays Capital, with prior experience
            founding and selling a mobile software business.
          </p>
          <p>Lives in Brooklyn with his wife and two daughters.</p>
          <div className={styles.creds}>
            <div>Wharton MBA</div>
            <div>Baruch BBA</div>
            <div>Circle</div>
            <div>Meta · Instagram</div>
            <div>Barclays Capital</div>
          </div>
        </div>
        <img
          src="/Brooklyn_Headshot.jpg"
          alt="Fritz Charles"
          className={styles.portrait}
        />
      </div>

      {showRiverway && (
        <div className={styles.riverway}>
          <div className={styles.riverwayMark}>R</div>
          <div className={styles.riverwayBody}>
            <div className={styles.riverwayLabel}>Operating Companies · 01 of 01</div>
            <h3>Riverway Tech</h3>
            <p>
              IT services, systems support, and technology solutions for business clients. The
              first operating brand of the Grand River platform.
            </p>
          </div>
          <a href="https://riverwaytech.com" target="_blank" rel="noopener noreferrer" className={styles.visit}>Visit Riverway ↗</a>
        </div>
      )}
    </section>
  );
}
