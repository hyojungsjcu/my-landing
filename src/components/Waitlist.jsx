import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'hankkibanchan-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const savedEmails = window.localStorage.getItem(STORAGE_KEY)
    if (!savedEmails) return []

    const parsedEmails = JSON.parse(savedEmails)
    if (!Array.isArray(parsedEmails)) return []

    return [
      ...new Set(
        parsedEmails
          .filter((email) => typeof email === 'string')
          .map((email) => email.trim().toLowerCase())
          .filter(Boolean),
      ),
    ]
  } catch {
    return []
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(readWaitlist)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      return
    }

    if (emails.includes(normalizedEmail)) {
      setMessage(content.waitlist.done)
      return
    }

    const updatedEmails = [...emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
    } catch {
      setMessage(content.waitlist.storageError)
      return
    }

    setEmails(updatedEmails)
    setEmail('')
    setMessage(content.waitlist.done)
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-inner section-wrap">
        <div className="section-heading">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="waitlist-description">{content.waitlist.description}</p>
        </div>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={content.waitlist.emailPlaceholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby="waitlist-message"
            />
            <button className="button button-primary" type="submit">
              {content.waitlist.submit}
            </button>
          </div>
          <p className="waitlist-message" id="waitlist-message" role="status" aria-live="polite">
            {message}
          </p>
          <p className="waitlist-count">
            {content.waitlist.count} {emails.length}
            {content.waitlist.countUnit}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Waitlist
