import React, { useState } from 'react'
import { useToast } from './Toast.jsx'

export default function Landing({ onStart, onViewTerms }) {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const { push } = useToast()

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  const showError = touched && !emailValid

  const handleContinue = (e) => {
    e.preventDefault()
    setTouched(true)
    if (!emailValid) {
      push('Enter a valid email address to continue.', 'error')
      return
    }
    setLoading(true)
    // simulate a quick "checking account" call before entering the wizard
    setTimeout(() => {
      setLoading(false)
      onStart(email.trim())
    }, 700)
  }

  return (
    <div className="landing">
      <div className="landing-panel">
        <div className="brand-mark">
          <div className="brand-crest">C</div>
          <div className="brand-name">CampusLoop</div>
        </div>

        <div className="landing-hero">
          <span className="landing-eyebrow">Semester 2026 · Now open</span>
          <h1>Your campus,<br />one loop closer.</h1>
          <p className="sub">
            Find classmates, clubs, and study groups on your campus. Verified students only —
            built for real connections, not endless scrolling.
          </p>
        </div>

        <div className="landing-stats">
          <div className="landing-stat"><b>240+</b><span>Campuses live</span></div>
          <div className="landing-stat"><b>92%</b><span>Verified profiles</span></div>
          <div className="landing-stat"><b>4 min</b><span>Avg. signup time</span></div>
        </div>
      </div>

      <div className="landing-form-side">
        <div className="landing-card">
          <h2>Create your account</h2>
          <p className="lede">Start with your email — we'll verify it's really you.</p>

          <div className="social-row">
            <button type="button" className="btn btn-ghost btn-block" onClick={() => push('Google sign-in is disabled in this demo build.', 'info')}>
              Continue with Google
            </button>
            <button type="button" className="btn btn-ghost btn-block" onClick={() => push('Apple sign-in is disabled in this demo build.', 'info')}>
              Continue with Apple
            </button>
          </div>

          <div className="divider">or use email</div>

          <form onSubmit={handleContinue} noValidate>
            <div className="field">
              <label htmlFor="landing-email">Email address</label>
              <input
                id="landing-email"
                className={`input${showError ? ' has-error' : ''}`}
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched(true)}
                autoComplete="email"
                aria-invalid={showError}
                aria-describedby={showError ? 'landing-email-error' : undefined}
              />
              {showError && (
                <div className="error-msg" id="landing-email-error" role="alert">
                  <span aria-hidden="true">⚠</span> Enter a valid email address, like you@university.edu
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? <><span className="spinner" aria-hidden="true" /> Checking…</> : 'Continue'}
            </button>
          </form>

          <p className="landing-footnote">
            By continuing you agree to our <button type="button" onClick={onViewTerms}>Terms &amp; Conditions</button>.
            <br />
            Already have an account? <button type="button" onClick={() => push('Login is out of scope for this demo — continue below to try the signup flow.', 'info')}>Log in</button>
          </p>
        </div>
      </div>
    </div>
  )
}
