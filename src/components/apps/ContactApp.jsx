import { useState } from 'react'
import { profile } from '../../data/portfolio.js'

export default function ContactApp() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    /* Simulated send — replace with real API / EmailJS / mailto: */
    setTimeout(() => { setLoading(false); setSent(true) }, 1200)
  }

  return (
    <div className="contact">
      <div className="contact__hd">
        <h2>Get in Touch</h2>
        <p>
          I'm always open to discussing new roles, freelance projects, or just a good
          conversation about frontend engineering.
        </p>
      </div>

      <div className="contact__avail">Open to opportunities</div>

      {/* Direct links */}
      <div className="contact__links">
        <a className="clink" href={`mailto:${profile.email}`}>
          <span className="clink__icon">✉️</span>
          <div>
            <span className="clink__lbl">Email</span>
            <span className="clink__val">{profile.email}</span>
          </div>
        </a>

        <a className="clink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <span className="clink__icon">🔗</span>
          <div>
            <span className="clink__lbl">LinkedIn</span>
            <span className="clink__val">linkedin.com/in/ammarabuothman</span>
          </div>
        </a>

        <a className="clink" href={`tel:${profile.phone}`}>
          <span className="clink__icon">📞</span>
          <div>
            <span className="clink__lbl">Phone</span>
            <span className="clink__val">{profile.phone}</span>
          </div>
        </a>

        <div className="clink" style={{ cursor: 'default' }}>
          <span className="clink__icon">📍</span>
          <div>
            <span className="clink__lbl">Location</span>
            <span className="clink__val">{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Quick message form */}
      <div className="contact__form-wrap">
        <div className="contact__form-hd">Send a message</div>

        {sent ? (
          <div className="contact__sent">
            ✅ Message sent! I'll get back to you soon.
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="cfield">
                <label>name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handle}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="cfield">
                <label>email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handle}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div className="cfield">
              <label>message</label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handle}
                placeholder="What would you like to discuss?"
                required
              />
            </div>
            <button className="contact__send" type="submit" disabled={loading}>
              {loading ? 'Sending...' : '→ Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
