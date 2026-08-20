import React from 'react'

export default function Success({ data, onRestart }) {
  const pronounDisplay = data.pronoun === 'Self-describe' ? data.customPronoun : data.pronoun

  return (
    <div className="success-wrap">
      <div className="success-badge" aria-hidden="true">✓</div>
      <h2>Welcome to CampusLoop, {data.name?.split(' ')[0] || 'there'}!</h2>
      <p>Your profile is live. You can start exploring clubs, classmates, and campus events right away.</p>

      <div className="summary-card">
        <div className="summary-row"><span>Name</span><span>{data.name}</span></div>
        <div className="summary-row"><span>Email</span><span>{data.email}</span></div>
        <div className="summary-row"><span>Pronouns</span><span>{pronounDisplay}</span></div>
        <div className="summary-row"><span>College</span><span>{data.college}</span></div>
        <div className="summary-row"><span>City</span><span>{data.city}, {data.state}</span></div>
      </div>

      <button type="button" className="btn btn-primary btn-block" onClick={onRestart}>
        Start the demo again
      </button>
    </div>
  )
}
