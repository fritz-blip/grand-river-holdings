import styles from './Why.module.css';

const ITEMS = [
  {
    n: 'i.',
    title: 'Permanent ownership',
    body: 'No fund clock, no forced exit. Hold periods are measured in decades; success is measured in customer outcomes and durable cash flow.',
  },
  {
    n: 'ii.',
    title: 'Operator empathy',
    body: 'Our founder has built and sold software, run product teams, and managed compliance. We understand what it costs an owner to step away.',
  },
  {
    n: 'iii.',
    title: 'Technology fluency',
    body: 'We understand the products, customers, ticketing systems, and SLAs of IT services from the inside. Diligence is a conversation, not a checklist.',
  },
  {
    n: 'iv.',
    title: 'A platform, not a portfolio',
    body: 'Operating companies share best practices, cross-sell, and build common infrastructure — without forcing rebrands or distractions on day one.',
  },
];

export default function Why() {
  return (
    <section className={styles.sec} id="why">
      <div className={styles.head}>
        <div>
          <div className={styles.label}>Section · Three</div>
          <div className={styles.num}>03.</div>
        </div>
        <h2>
          We've built and run the kinds of businesses we now <em>acquire</em>.
        </h2>
      </div>

      <div className={styles.grid}>
        {ITEMS.map(({ n, title, body }) => (
          <div key={n} className={styles.item}>
            <div className={styles.n}>{n}</div>
            <h4>{title}</h4>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
