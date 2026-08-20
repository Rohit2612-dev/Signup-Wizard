import React, { useState } from 'react'
import { STATES, citiesFor, collegesFor } from '../../data/locations.js'
import { useToast } from '../Toast.jsx'

export default function StepLocation({ data, update, onBack, onSubmitSuccess, onViewTerms }) {
  const [state, setState] = useState(data.state || '')
  const [city, setCity] = useState(data.city || '')
  const [college, setCollege] = useState(data.college || '')
  const [agree, setAgree] = useState(data.agreeTerms || false)
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const { push } = useToast()

  const cities = citiesFor(state)
  const colleges = collegesFor(state, city)

  const stateError = touched && !state ? 'Select your state.' : ''
  const cityError = touched && state && !city ? 'Select your city.' : ''
  const collegeError = touched && city && !college ? 'Select your college.' : ''
  const agreeError = touched && !agree ? 'You must accept the Terms & Conditions to continue.' : ''

  const formValid = !!state && !!city && !!college && agree

  const handleState = (val) => {
    setState(val)
    setCity('')
    setCollege('')
  }
  const handleCity = (val) => {
    setCity(val)
    setCollege('')
  }

  const handleSubmit = () => {
    setTouched(true)
    setSubmitError('')
    if (!formValid) {
      push('Please fix the highlighted fields before submitting.', 'error')
      return
    }
    setSubmitting(true)
    update({ state, city, college, agreeTerms: agree })

    setTimeout(() => {
      setSubmitting(false)
      // Simulate an occasional network failure to exercise error handling.
      const fails = Math.random() < 0.12
      if (fails) {
        setSubmitError('We couldn’t create your profile — the connection timed out. Nothing was lost, please try again.')
        push('Profile creation failed. Please retry.', 'error')
      } else {
        onSubmitSuccess()
      }
    }, 1500)
  }

  return (
    <>
      {submitError && (
        <div className="alert-banner error" role="alert" style={{ margin: '0 0 18px' }}>
          <span aria-hidden="true">⚠</span> {submitError}
        </div>
      )}

      <div className="field">
        <label htmlFor="state">State</label>
        <select id="state" className={`input${stateError ? ' has-error' : ''}`} value={state} onChange={(e) => handleState(e.target.value)} onBlur={() => setTouched(true)}>
          <option value="">Select state</option>
          {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {stateError && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {stateError}</div>}
      </div>

      <div className="field">
        <label htmlFor="city">City</label>
        <select id="city" className={`input${cityError ? ' has-error' : ''}`} value={city} onChange={(e) => handleCity(e.target.value)} onBlur={() => setTouched(true)} disabled={!state}>
          <option value="">{state ? 'Select city' : 'Select a state first'}</option>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {cityError && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {cityError}</div>}
      </div>

      <div className="field">
        <label htmlFor="college">College / University</label>
        <select id="college" className={`input${collegeError ? ' has-error' : ''}`} value={college} onChange={(e) => setCollege(e.target.value)} onBlur={() => setTouched(true)} disabled={!city}>
          <option value="">{city ? 'Select college' : 'Select a city first'}</option>
          {colleges.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {collegeError && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {collegeError}</div>}
      </div>

      <div className="field" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <input
          id="agree"
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0 }}
        />
        <label htmlFor="agree" style={{ marginBottom: 0, fontWeight: 400, fontSize: 13.5 }}>
          I confirm I'm 18 or older and I agree to the{' '}
          <button type="button" className="btn-text" style={{ display: 'inline', padding: 0, fontSize: 'inherit' }} onClick={onViewTerms}>
            Terms &amp; Conditions
          </button>.
        </label>
      </div>
      {agreeError && <div className="error-msg" role="alert" style={{ marginTop: -12, marginBottom: 16 }}><span aria-hidden="true">⚠</span> {agreeError}</div>}

      <div className="back-row" style={{ padding: 0, marginBottom: 6 }}>
        <button type="button" className="back-link" onClick={onBack} disabled={submitting}>← Back</button>
      </div>
      <div className="wizard-actions">
        <button type="button" className="btn btn-primary" disabled={submitting} onClick={handleSubmit}>
          {submitting ? <><span className="spinner" aria-hidden="true" /> Creating profile…</> : 'Create my profile'}
        </button>
      </div>
    </>
  )
}
