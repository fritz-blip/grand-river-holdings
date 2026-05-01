import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e = {};
    if (!fields.name.trim()) e.name = true;
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = true;
    if (!fields.message.trim()) e.message = true;
    return e;
  }

  async function handleSubmit(evt) {
    evt.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'form-name': 'contact', ...fields }).toString(),
    });
    setSubmitted(true);
  }

  function set(key) {
    return (evt) => {
      setFields((f) => ({ ...f, [key]: evt.target.value }));
      setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
    };
  }

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.head}>
        <div className={styles.num}>§ 04 — Contact</div>
        <h2>
          If you own, advise, or know of an IT services business looking for a long-term{' '}
          <em>home</em>, we'd welcome a conversation.
        </h2>
      </div>

      <div className={styles.row}>
        {submitted ? (
          <div className={styles.thanks}>
            <p className={styles.thanksHead}>Thank you — we'll be in touch.</p>
            <p>All conversations are treated with strict confidentiality.</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate name="contact" data-netlify="true">
            <input type="hidden" name="form-name" value="contact" />
            <input
              className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              placeholder="Your name"
              value={fields.name}
              onChange={set('name')}
            />
            <input
              className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              placeholder="Email"
              type="email"
              value={fields.email}
              onChange={set('email')}
            />
            <input
              className={`${styles.input} ${styles.full}`}
              placeholder="Company / role"
              value={fields.company}
              onChange={set('company')}
            />
            <textarea
              className={`${styles.input} ${styles.full} ${errors.message ? styles.inputError : ''}`}
              placeholder="Tell us about the business or inquiry"
              value={fields.message}
              onChange={set('message')}
            />
            <button type="submit" className={`${styles.send} ${styles.full}`}>
              Start a conversation →
            </button>
          </form>
        )}

        <div className={styles.direct}>
          <p>
            Owners, brokers, and referral partners — reach out directly. All conversations are
            treated with strict confidentiality.
          </p>
          <div className={styles.directItem}>
            <div className={styles.directLabel}>Direct Email</div>
            <div className={styles.directValue}>contact@grandriverholdings.com</div>
          </div>
          <div className={styles.directItem}>
            <div className={styles.directLabel}>LinkedIn</div>
            <div className={styles.directValue}>/in/fritzcharles</div>
          </div>
          <div className={styles.directItem}>
            <div className={styles.directLabel}>Response Time</div>
            <div className={styles.directValue}>24–48 hours · Confidential</div>
          </div>
        </div>
      </div>
    </section>
  );
}
