import React, { useState } from 'react'

const PRONOUN_OPTIONS = ['She/Her', 'He/Him', 'They/Them', 'Self-describe']
const INTERESTS = [
  'Music', 'Sports', 'Coding', 'Art', 'Photography', 'Gaming',
  'Reading', 'Travel', 'Fitness', 'Debate', 'Volunteering', 'Film',
]
const MAX_INTERESTS = 5
const BIO_LIMIT = 150

export default function StepIdentity({ data, update, onNext, onBack }) {
  const [pronoun, setPronoun] = useState(data.pronoun || '')
  const [customPronoun, setCustomPronoun] = useState(data.customPronoun || '')
  const [bio, setBio] = useState(data.bio || '')
  const [interests, setInterests] = useState(data.interests || [])
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const needsCustom = pronoun === 'Self-describe'
  const customTrimmed = customPronoun.trim()
  const pronounError = touched && !pronoun ? 'Choose how you’d like to be addressed.' :
    touched && needsCustom && customTrimmed.length === 0 ? 'Tell us your pronouns, or pick whitespace won’t count.' :
    touched && needsCustom && customTrimmed.length > 30 ? 'Keep it under 30 characters.' : ''

  const bioOver = bio.length > BIO_LIMIT
  const bioWhitespaceOnly = bio.length > 0 && bio.trim().length === 0

  const formValid = !!pronoun && (!needsCustom || (customTrimmed.length > 0 && customTrimmed.length <= 30)) && !bioOver && !bioWhitespaceOnly

  const toggleInterest = (topic) => {
    setInterests((prev) => {
      if (prev.includes(topic)) return prev.filter((t) => t !== topic)
      if (prev.length >= MAX_INTERESTS) return prev
      return [...prev, topic]
    })
  }

  const handleNext = () => {
    setTouched(true)
    if (!formValid) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      update({
        pronoun,
        customPronoun: needsCustom ? customTrimmed : '',
        bio: bio.trim(),
        interests,
      })
      onNext()
    }, 450)
  }

  return (
    <>
      <div className="field">
        <label>Pronouns</label>
        <div className="chip-group" role="group" aria-label="Pronouns">
          {PRONOUN_OPTIONS.map((p) => (
            <button
              type="button"
              key={p}
              className={`chip${pronoun === p ? ' active' : ''}`}
              onClick={() => setPronoun(p)}
              aria-pressed={pronoun === p}
            >
              {p}
            </button>
          ))}
        </div>
        {needsCustom && (
          <input
            className={`input${touched && pronounError ? ' has-error' : ''}`}
            style={{ marginTop: 12 }}
            type="text"
            maxLength={30}
            placeholder="Type your pronouns"
            value={customPronoun}
            onChange={(e) => setCustomPronoun(e.target.value)}
          />
        )}
        {pronounError && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {pronounError}</div>}
      </div>

      <div className="field">
        <label htmlFor="bio">Short bio <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>(optional)</span></label>
        <textarea
          id="bio"
          className={`input${bioOver || bioWhitespaceOnly ? ' has-error' : ''}`}
          placeholder="Second-year CS major, into indie music and rock climbing."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={BIO_LIMIT + 20}
        />
        <div className={`char-count${bioOver ? ' over' : ''}`}>{bio.length}/{BIO_LIMIT}</div>
        {bioWhitespaceOnly && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> Bio can't be just whitespace — clear it or add real text.</div>}
        {bioOver && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> Keep your bio under {BIO_LIMIT} characters.</div>}
      </div>

      <div className="field">
        <label>Interests <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>(pick up to {MAX_INTERESTS})</span></label>
        <div className="chip-group" role="group" aria-label="Interests">
          {INTERESTS.map((topic) => {
            const active = interests.includes(topic)
            const disabled = !active && interests.length >= MAX_INTERESTS
            return (
              <button
                type="button"
                key={topic}
                className={`chip${active ? ' active' : ''}${disabled ? ' disabled' : ''}`}
                onClick={() => !disabled && toggleInterest(topic)}
                aria-pressed={active}
                disabled={disabled}
              >
                {topic}
              </button>
            )
          })}
        </div>
        <p className="hint">{interests.length}/{MAX_INTERESTS} selected</p>
      </div>

      <div className="back-row" style={{ padding: 0, marginBottom: 6 }}>
        <button type="button" className="back-link" onClick={onBack}>← Back</button>
      </div>
      <div className="wizard-actions">
        <button type="button" className="btn btn-primary" disabled={submitting} onClick={handleNext}>
          {submitting ? <><span className="spinner" aria-hidden="true" /> Saving…</> : 'Continue'}
        </button>
      </div>
    </>
  )
}
