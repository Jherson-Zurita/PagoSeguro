import { useState, useEffect } from 'react'

export default function LockScreen({ state, dispatch }) {
  const [stage, setStage] = useState('idle') // idle | scanning | success | fail
  const attempts = state.biometricAttempts

  useEffect(() => {
    if (attempts > 2) {
      setStage('fail')
    }
  }, [attempts])

  function tryUnlock() {
    if (stage === 'scanning') return
    setStage('scanning')
    setTimeout(() => {
      // Simulate biometric success (90% success)
      const ok = Math.random() > 0.1
      if (ok) {
        setStage('success')
        setTimeout(() => dispatch({ type: 'UNLOCK' }), 450)
      } else {
        setStage('fail')
        dispatch({ type: 'BIOMETRIC_FAIL' })
        setTimeout(() => setStage('idle'), 1200)
      }
    }, 1100)
  }

  return (
    <div className="lock-screen">
      {/* Clock */}
      <div className="lock-clock">
        <div className="lock-time">
          {new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </div>
        <div className="lock-date">
          {new Date().toLocaleDateString('es-BO', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </div>

      {/* Avatar */}
      <div className="lock-avatar">{state.user.initials}</div>
      <div className="lock-name">Hola, {state.user.name.split(' ')[0]}</div>
      <div className="lock-hint">
        {stage === 'fail' && attempts > 2
          ? '❌ Demasiados intentos · Usa tu PIN'
          : 'Usa tu Face ID para acceder'}
      </div>

      {/* Biometric button */}
      <button
        className={`lock-biometric ${stage}`}
        onClick={tryUnlock}
        disabled={stage === 'scanning'}
      >
        <div className="lock-biometric-ring">
          <span style={{ fontSize: 28 }}>
            {stage === 'scanning' ? '🌀' : '🫆'}
          </span>
        </div>
        <div className="lock-biometric-label">
          {stage === 'scanning' ? 'Verificando…'
            : stage === 'success' ? '✓ Identidad verificada'
            : stage === 'fail' ? 'Reintentar'
            : 'Face ID'}
        </div>
      </button>

      {/* PagoSeguro badge */}
      <div className="lock-footer">
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 9, fontFamily: 'IBM Plex Mono', letterSpacing: '0.1em' }}>
          🛡️  PROTEGIDO POR  PAGOSEGURO SDK
        </span>
      </div>

      <style>{`
        @keyframes lock-scan {
          0%   { transform: scale(0.95); opacity: 0.7; }
          50%  { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.7; }
        }
        @keyframes lock-success {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.18); }
          100% { transform: scale(1); }
        }
        .lock-biometric.scanning .lock-biometric-ring {
          animation: lock-scan 1s ease-in-out infinite;
        }
        .lock-biometric.success .lock-biometric-ring {
          animation: lock-success 0.4s ease-out;
          background: var(--green-light);
          border-color: var(--green);
          color: var(--green);
        }
        .lock-biometric.fail .lock-biometric-ring {
          background: var(--red-light);
          border-color: var(--red);
          color: var(--red);
        }
      `}</style>
    </div>
  )
}
