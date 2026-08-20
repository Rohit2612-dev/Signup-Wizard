import React from 'react'

export default function Terms({ onBack, embedded, onAccept }) {
  return (
    <div className="terms-page">
      <div className="terms-wrap">
        <div className="terms-top-actions">
          <button type="button" className="back-link" onClick={onBack} style={{ padding: 0 }}>
            ← Back
          </button>
        </div>
        <h1>Terms &amp; Conditions</h1>
        <p className="terms-updated">Last updated · August 2026</p>

        <div className="terms-section">
          <h3>1. Who can use CampusLoop</h3>
          <p>
            CampusLoop is for students who are <strong>18 years of age or older</strong>. We verify
            date of birth during signup and will not create an account for anyone under 18 — this
            protects younger students and keeps CampusLoop's community appropriate for its intended
            adult audience.
          </p>
        </div>

        <div className="terms-section">
          <h3>2. Your account</h3>
          <ul>
            <li>You must verify your email address with a one-time code before your profile is created.</li>
            <li>You're responsible for keeping your login details private.</li>
            <li>One account per person — impersonation or fake profiles may be removed.</li>
          </ul>
        </div>

        <div className="terms-section">
          <h3>3. Your information</h3>
          <p>
            We collect your name, date of birth, phone number, pronouns, and campus details to
            build your profile and connect you with your college community. This demo does not
            transmit data to a live server — everything you enter stays in your browser session.
          </p>
        </div>

        <div className="terms-section">
          <h3>4. Community guidelines</h3>
          <ul>
            <li>Be respectful — harassment, hate speech, and impersonation are not allowed.</li>
            <li>No sharing of others' private information without consent.</li>
            <li>Report anything that makes you feel unsafe using the in-app report tool.</li>
          </ul>
        </div>

        <div className="terms-section">
          <h3>5. Changes</h3>
          <p>We may update these terms as CampusLoop evolves. Material changes will be announced in-app before they take effect.</p>
        </div>

        {embedded && (
          <button type="button" className="btn btn-primary" onClick={onAccept} style={{ marginTop: 8 }}>
            Got it, back to signup
          </button>
        )}
      </div>
    </div>
  )
}
