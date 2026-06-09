import { useEffect, useState } from 'react'
import { STEP_LABELS } from '../../hooks/usePaymentFlow'

const MESSAGES_ONLINE = [
  'Verificando identidad…',
  'Conectando al servidor…',
  'Procesando pago…',
  'Confirmando transacción…',
]

const MESSAGES_OFFLINE = [
  'Conectando al servidor…',
  'Servidor no disponible…',
  'Activando modo garantía…',
  'Cifrando transacción…',
  'Generando certificado…',
]

export default function ProcessingScreen({ state, serverStatus }) {
  const [msgIdx, setMsgIdx] = useState(0)
  const isDown = serverStatus === 'down'
  const messages = isDown ? MESSAGES_OFFLINE : MESSAGES_ONLINE
  const steps = isDown ? STEP_LABELS.offline : STEP_LABELS.online

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(i => (i + 1) % messages.length)
    }, 900)
    return () => clearInterval(interval)
  }, [messages.length])

  const [dots, setDots] = useState('')
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 400)
    return () => clearInterval(t)
  }, [])

  // Estimate progress based on which message is shown
  const progress = Math.round(((msgIdx + 1) / messages.length) * 100)

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'flex-start',
      height: '100%', padding: '20px 20px', gap: 18,
      background: isDown ? '#FFFAF4' : '#F8F9FC',
      overflowY: 'auto',
    }}>
      {/* Spinner */}
      <div style={{ position: 'relative', width: 72, height: 72, marginTop: 8 }}>
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: isDown ? 'var(--amber)' : 'var(--navy)',
          borderRightColor: isDown ? 'var(--amber)' : 'var(--navy)',
          animation: 'spin 0.9s linear infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 8,
          borderRadius: '50%',
          border: '2px solid transparent',
          borderTopColor: isDown ? '#E8C870' : 'var(--blue-light)',
          animation: 'spin 1.4s linear infinite reverse',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22,
        }}>
          {isDown ? '🛡️' : '💳'}
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)', marginBottom: 6 }}>
          {isDown ? 'Activando modo garantía' : 'Procesando pago'}
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'IBM Plex Mono', minHeight: 20 }}>
          {messages[msgIdx]}{dots}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--muted)', fontFamily: 'IBM Plex Mono', marginBottom: 4 }}>
          <span>PASO {Math.min(msgIdx + 1, messages.length)}/{messages.length}</span>
          <span>{progress}%</span>
        </div>
        <div className="progress-track" style={{ background: 'rgba(0,0,0,0.05)' }}>
          <div className="progress-fill" style={{
            width: `${progress}%`,
            background: isDown
              ? 'linear-gradient(90deg, #E8C870, var(--amber))'
              : 'linear-gradient(90deg, var(--blue), var(--navy))',
          }} />
        </div>
      </div>

      {/* Steps list */}
      <div style={{ width: '100%', background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px' }}>
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
          Pipeline
        </div>
        {steps.map((s, i) => {
          const isDone = i < msgIdx
          const isActive = i === msgIdx
          return (
            <div key={s.key} style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0',
              opacity: i <= msgIdx ? 1 : 0.4,
            }}>
              <div className={`step-num ${isDone ? 'done' : isActive ? 'active' : 'pending'}`}>
                {isDone ? '✓' : isActive ? '→' : (i + 1)}
              </div>
              <div style={{ flex: 1, fontSize: 10.5, color: isDone ? 'var(--muted)' : 'var(--text)' }}>
                {s.label}
              </div>
            </div>
          )
        })}
      </div>

      {isDown && (
        <div style={{
          background: 'var(--amber-light)', borderRadius: 10, padding: '10px 14px',
          border: '1px solid #E8C870', width: '100%', textAlign: 'left',
        }}>
          <div style={{ fontSize: 10, color: 'var(--amber)', fontWeight: 600, fontFamily: 'IBM Plex Mono', marginBottom: 4 }}>
            🛡️ SDK PagoSeguro activo
          </div>
          <div style={{ fontSize: 10, color: '#7A4F10', lineHeight: 1.5 }}>
            El servidor está caído, pero tu pago no se perderá. Estamos cifrando y certificando la transacción localmente.
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}