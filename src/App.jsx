import React, { useState } from 'react'
import Landing from './components/Landing.jsx'
import Terms from './components/Terms.jsx'
import Wizard from './components/Wizard.jsx'
import { ToastProvider } from './components/Toast.jsx'

export default function App() {
  const [view, setView] = useState('landing') // 'landing' | 'terms' | 'wizard'
  const [startEmail, setStartEmail] = useState('')

  return (
    <ToastProvider>
      <div className="app-shell">
        {view === 'landing' && (
          <Landing
            onStart={(email) => { setStartEmail(email); setView('wizard') }}
            onViewTerms={() => setView('terms')}
          />
        )}

        {view === 'terms' && (
          <Terms onBack={() => setView('landing')} embedded={false} />
        )}

        {view === 'wizard' && (
          <Wizard
            initialEmail={startEmail}
            onExit={() => { setStartEmail(''); setView('landing') }}
          />
        )}
      </div>
    </ToastProvider>
  )
}
