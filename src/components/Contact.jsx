import { useState } from 'react'
import styles from './Contact.module.css'

// ─── Web3Forms config ─────────────────────────────────────────────────────────
// Get your free access key at https://web3forms.com → enter abhilashmajumdar306@gmail.com
const ACCESS_KEY = 'b30891f0-5ab6-47e0-8815-e1d6fbc61209'
// ─────────────────────────────────────────────────────────────────────────────

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio Contact from ${form.name}`,
          from_name: form.name,
          ...form,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <span className="section-label">Get in Touch</span>
        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>
        <div className="divider" />

        <div className={styles.wrapper}>
          <div className={styles.info}>
            <h3 className={styles.infoTitle}>Let's work together</h3>
            <p className={styles.infoText}>
              Have a project in mind or just want to say hello? Fill out the form
              and I'll get back to you as soon as possible.
            </p>
            <ul className={styles.infoList}>
              <li>
                <span className={styles.infoIcon}>✉</span>
                abhilashmajumdar306@gmail.com
              </li>
              <li>
                <span className={styles.infoIcon}>📍</span>
                India
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className={`card ${styles.form}`} noValidate>
            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>Gmail Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="yourname@gmail.com"
                value={form.email}
                onChange={handleChange}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="phone" className={styles.label}>Contact Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={handleChange}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                required
                className={`${styles.input} ${styles.textarea}`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`btn btn-primary ${styles.submitBtn}`}
            >
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className={styles.successMsg}>
                Message sent successfully! I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className={styles.errorMsg}>
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
