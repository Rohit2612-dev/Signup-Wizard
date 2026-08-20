import React, { useMemo, useState } from 'react'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function calcAge(day, month, year) {
  if (!day || !month || !year) return null
  const dob = new Date(Number(year), Number(month) - 1, Number(day))
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
  return age
}

export default function StepProfile({ data, update, onNext, onBack }) {
  const [name, setName] = useState(data.name || '')
  const [day, setDay] = useState(data.dobDay || '')
  const [month, setMonth] = useState(data.dobMonth || '')
  const [year, setYear] = useState(data.dobYear || '')
  const [phone, setPhone] = useState(data.phone || '')
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const years = useMemo(() => {
    const current = new Date().getFullYear()
    return Array.from({ length: 90 }, (_, i) => current - i)
  }, [])
  const days = useMemo(() => Array.from({ length: 31 }, (_, i) => i + 1), [])

  const nameTrimmed = name.trim()
  const nameError = touched.name && (
    nameTrimmed.length === 0 ? 'Enter your full name.' :
    nameTrimmed.length < 2 ? 'Name must be at least 2 characters.' :
    !/^[a-zA-Z\s.'-]+$/.test(nameTrimmed) ? 'Name can only contain letters, spaces, and ’ . -' :
    nameTrimmed.length > 50 ? 'Name must be under 50 characters.' : ''
  )

  const age = calcAge(day, month, year)
  const dobComplete = day && month && year
  const dobError = touched.dob && (
    !dobComplete ? 'Enter your full date of birth.' :
    age < 18 ? 'You must be 18 or older to join CampusLoop.' :
    age > 100 ? 'Please double-check your date of birth.' : ''
  )

  const phoneDigits = phone.replace(/\D/g, '')
  const phoneError = touched.phone && (
    phoneDigits.length === 0 ? 'Enter your phone number.' :
    phoneDigits.length !== 10 ? 'Phone number must be exactly 10 digits.' : ''
  )

  const formValid = nameTrimmed.length >= 2 && /^[a-zA-Z\s.'-]+$/.test(nameTrimmed) && nameTrimmed.length <= 50
    && dobComplete && age >= 18 && age <= 100
    && phoneDigits.length === 10

  const handleNext = () => {
    setTouched({ name: true, dob: true, phone: true })
    if (!formValid) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      update({ name: nameTrimmed, dobDay: day, dobMonth: month, dobYear: year, age, phone: phoneDigits })
      onNext()
    }, 500)
  }

  return (
    <>
      <div className="field">
        <label htmlFor="full-name">Full name</label>
        <input
          id="full-name"
          className={`input${nameError ? ' has-error' : ''}`}
          type="text"
          maxLength={50}
          placeholder="Ananya Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
          autoFocus
        />
        {nameError && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {nameError}</div>}
      </div>

      <div className="field">
        <label htmlFor="dob-day">Date of birth</label>
        <div className="row-3">
          <select id="dob-day" className={`input${dobError ? ' has-error' : ''}`} value={day} onChange={(e) => setDay(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, dob: true }))}>
            <option value="">Day</option>
            {days.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select className={`input${dobError ? ' has-error' : ''}`} value={month} onChange={(e) => setMonth(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, dob: true }))}>
            <option value="">Month</option>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </select>
          <select className={`input${dobError ? ' has-error' : ''}`} value={year} onChange={(e) => setYear(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, dob: true }))}>
            <option value="">Year</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        {dobError ? (
          <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {dobError}</div>
        ) : (
          <p className="hint">You must be 18 or older to create a CampusLoop account.</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="phone">Phone number</label>
        <div className="input-suffix-wrap">
          <span className="input-prefix">+91</span>
          <input
            id="phone"
            className={`input${phoneError ? ' has-error' : ''}`}
            type="tel"
            inputMode="numeric"
            placeholder="98765 43210"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
          />
        </div>
        {phoneError && <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> {phoneError}</div>}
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
