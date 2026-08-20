import React, { useState } from 'react'
import StepAccount from './steps/StepAccount.jsx'
import StepProfile from './steps/StepProfile.jsx'
import StepIdentity from './steps/StepIdentity.jsx'
import StepLocation from './steps/StepLocation.jsx'
import Success from './Success.jsx'
import Terms from './Terms.jsx'

const STEPS = [
  { key: 'account', tag: 'Step 01', title: 'Verify your email', sub: 'We use this to keep CampusLoop verified-students-only.', label: 'Account' },
  { key: 'profile', tag: 'Step 02', title: "Let's get the basics", sub: 'This helps classmates recognize you — and confirms you’re eligible to join.', label: 'Profile' },
  { key: 'identity', tag: 'Step 03', title: 'Tell us about you', sub: 'Optional details that help you find your people faster.', label: 'Identity' },
  { key: 'location', tag: 'Step 04', title: 'Find your campus', sub: 'Last step — tell us where you study.', label: 'Campus' },
]

export default function Wizard({ initialEmail, onExit }) {
  const [stepIdx, setStepIdx] = useState(0)
  const [done, setDone] = useState(false)
  const [showTerms, setShowTerms] = useState(false)
  const [data, setData] = useState({ email: initialEmail || '' })

  const update = (patch) => setData((d) => ({ ...d, ...patch }))
  const goNext = () => setStepIdx((i) => Math.min(i + 1, STEPS.length - 1))
  const goBack = () => {
    if (stepIdx === 0) { onExit(); return }
    setStepIdx((i) => Math.max(i - 1, 0))
  }
  const goToStep = (i) => {
    // only allow jumping to already-completed steps
    if (i < stepIdx) setStepIdx(i)
  }

  if (done) {
    return (
      <div className="wizard-shell">
        <div className="wizard-card">
          <div className="wizard-body" style={{ paddingTop: 30 }}>
            <Success data={data} onRestart={onExit} />
          </div>
        </div>
      </div>
    )
  }

  if (showTerms) {
    return <Terms onBack={() => setShowTerms(false)} embedded onAccept={() => setShowTerms(false)} />
  }

  const step = STEPS[stepIdx]

  return (
    <div className="wizard-shell">
      <div className="wizard-card">
        <div className="progress-strip">
          {STEPS.map((s, i) => (
            <div className="progress-seg" key={s.key}>
              <i style={{ width: i < stepIdx ? '100%' : i === stepIdx ? '60%' : '0%' }} />
            </div>
          ))}
        </div>

        <div className="step-pips">
          {STEPS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className={`pip${i < stepIdx ? ' done' : ''}${i === stepIdx ? ' current' : ''}`}
              onClick={() => goToStep(i)}
              disabled={i >= stepIdx}
              aria-current={i === stepIdx ? 'step' : undefined}
            >
              <span className="dot">{i < stepIdx ? '✓' : i + 1}</span>
              <span className="label">{s.label}</span>
            </button>
          ))}
        </div>

        <div className="step-meta">
          <span className="step-tag">{step.tag}</span>
          <span className="step-of">{stepIdx + 1} / {STEPS.length}</span>
        </div>
        <h2 className="step-title">{step.title}</h2>
        <p className="step-sub">{step.sub}</p>

        <div className="wizard-body" style={{ paddingTop: 0 }}>
          {step.key === 'account' && (
            <StepAccount data={data} update={update} onNext={goNext} onEditEmail={() => {}} />
          )}
          {step.key === 'profile' && (
            <StepProfile data={data} update={update} onNext={goNext} onBack={goBack} />
          )}
          {step.key === 'identity' && (
            <StepIdentity data={data} update={update} onNext={goNext} onBack={goBack} />
          )}
          {step.key === 'location' && (
            <StepLocation
              data={data}
              update={update}
              onBack={goBack}
              onViewTerms={() => setShowTerms(true)}
              onSubmitSuccess={() => setDone(true)}
            />
          )}
        </div>
      </div>
    </div>
  )
}
