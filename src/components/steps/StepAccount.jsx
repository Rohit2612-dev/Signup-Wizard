import React, { useEffect, useRef, useState } from 'react'
import { useToast } from '../Toast.jsx'

const DEMO_CODE = '123456'
const RESEND_SECONDS = 30
const MAX_ATTEMPTS = 5

export default function StepAccount({ data, update, onNext, onEditEmail }) {
  const [stage, setStage] = useState(data.otpVerified ? 'verified' : data.otpSent ? 'otp' : 'email')
  const [email, setEmail] = useState(data.email || '')
  const [touched, setTouched] = useState(false)
  const [sending, setSending] = useState(false)
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [otpError, setOtpError] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [locked, setLocked] = useState(false)
  const [cooldown, setCooldown] = useState(RESEND_SECONDS)
  const inputsRef = useRef([])
  const { push } = useToast()

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  useEffect(() => {
    if (stage !== 'otp' || cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [stage, cooldown])

  const sendCode = () => {
    setTouched(true)
    if (!emailValid) return
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setStage('otp')
      setCooldown(RESEND_SECONDS)
      update({ email: email.trim(), otpSent: true })
      push(`We sent a 6-digit code to ${email.trim()}`, 'success')
      setTimeout(() => inputsRef.current[0]?.focus(), 50)
    }, 1000)
  }

  const resend = () => {
    if (cooldown > 0) return
    setOtp(Array(6).fill(''))
    setOtpError('')
    setCooldown(RESEND_SECONDS)
    push(`New code sent to ${email.trim()}`, 'success')
    inputsRef.current[0]?.focus()
  }

  const handleOtpChange = (idx, val) => {
    if (locked) return
    const digit = val.replace(/\D/g, '').slice(-1)
    const next = [...otp]
    next[idx] = digit
    setOtp(next)
    setOtpError('')
    if (digit && idx < 5) inputsRef.current[idx + 1]?.focus()
  }

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    e.preventDefault()
    const next = text.split('')
    while (next.length < 6) next.push('')
    setOtp(next)
    const lastIdx = Math.min(text.length, 6) - 1
    inputsRef.current[lastIdx]?.focus()
  }

  const verify = () => {
    const code = otp.join('')
    if (code.length < 6) {
      setOtpError('Enter all 6 digits.')
      return
    }
    setVerifying(true)
    setTimeout(() => {
      setVerifying(false)
      if (code === DEMO_CODE) {
        setStage('verified')
        update({ otpVerified: true, email: email.trim() })
        push('Email verified.', 'success')
        setTimeout(onNext, 450)
      } else {
        const nextAttempts = attempts + 1
        setAttempts(nextAttempts)
        setOtp(Array(6).fill(''))
        inputsRef.current[0]?.focus()
        if (nextAttempts >= MAX_ATTEMPTS) {
          setLocked(true)
          setOtpError('')
          push('Too many incorrect attempts. Request a new code to keep trying.', 'error')
        } else {
          setOtpError(`That code doesn't match. ${MAX_ATTEMPTS - nextAttempts} attempt${MAX_ATTEMPTS - nextAttempts === 1 ? '' : 's'} left. (Hint: use ${DEMO_CODE} in this demo.)`)
        }
      }
    }, 850)
  }

  const changeEmail = () => {
    setStage('email')
    setOtp(Array(6).fill(''))
    setOtpError('')
    setAttempts(0)
    setLocked(false)
    update({ otpSent: false, otpVerified: false })
    onEditEmail?.()
  }

  if (stage === 'email') {
    return (
      <>
        <div className="field">
          <label htmlFor="acc-email">Email address</label>
          <input
            id="acc-email"
            className={`input${touched && !emailValid ? ' has-error' : ''}`}
            type="email"
            placeholder="you@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            onKeyDown={(e) => e.key === 'Enter' && sendCode()}
            autoFocus
          />
          {touched && !emailValid && (
            <div className="error-msg" role="alert"><span aria-hidden="true">⚠</span> Enter a valid email address to continue.</div>
          )}
          <p className="hint">We'll send a 6-digit verification code to this address.</p>
        </div>
        <div className="wizard-actions">
          <button type="button" className="btn btn-primary" disabled={sending} onClick={sendCode}>
            {sending ? <><span className="spinner" aria-hidden="true" /> Sending code…</> : 'Send verification code'}
          </button>
        </div>
      </>
    )
  }

  if (stage === 'verified') {
    return (
      <div className="success-msg" style={{ fontSize: 14.5 }}>
        <span aria-hidden="true">✓</span> {data.email} is verified. Moving to the next step…
      </div>
    )
  }

  return (
    <>
      <div className="email-pill" style={{ marginBottom: 18 }}>
        {email}
        <button type="button" onClick={changeEmail}>Edit</button>
      </div>

      <div className="field">
        <label htmlFor="otp-0">Enter the 6-digit code</label>
        <div className="otp-row" onPaste={handlePaste}>
          {otp.map((digit, idx) => (
            <input
              key={idx}
              id={`otp-${idx}`}
              ref={(el) => (inputsRef.current[idx] = el)}
              className={`otp-box${otpError && !locked ? ' has-error' : ''}`}
              inputMode="numeric"
              maxLength={1}
              value={digit}
              disabled={locked}
              onChange={(e) => handleOtpChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              aria-label={`Digit ${idx + 1} of 6`}
            />
          ))}
        </div>
        {otpError && !locked && <div className="error-msg shake" role="alert"><span aria-hidden="true">⚠</span> {otpError}</div>}
      </div>

      {locked && (
        <div className="lockout-banner" role="alert">
          <span aria-hidden="true">⚠</span>
          <span>Too many incorrect attempts. Please request a new code below to try again.</span>
        </div>
      )}

      <div className="otp-meta">
        <button type="button" className="resend-link" disabled={cooldown > 0} onClick={resend}>
          {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
        </button>
        <span style={{ color: 'var(--ink-soft)' }}>Demo code: {DEMO_CODE}</span>
      </div>

      <div className="wizard-actions" style={{ marginTop: 22 }}>
        <button type="button" className="btn btn-primary" disabled={verifying || locked} onClick={verify}>
          {verifying ? <><span className="spinner" aria-hidden="true" /> Verifying…</> : 'Verify & continue'}
        </button>
      </div>
    </>
  )
}
