import { useCallback } from 'react'
import PhoneMockup from './components/PhoneMockup'
import ServerPanel from './components/ServerPanel'
import { usePaymentFlow, SCREENS } from './hooks/usePaymentFlow'

export default function App() {
  const { state, dispatch: rawDispatch, logs, steps, serverStatus, toggleServer, runPayment, metrics } = usePaymentFlow()

  // Smart dispatch: intercepts special actions, passes rest to reducer
  const dispatch = useCallback((action) => {
    if (action.type === '_TRIGGER_PAYMENT') {
      runPayment(action.isOnline)
      return
    }
    if (action.type === '_TOGGLE_SERVER') {
      toggleServer()
      return
    }
    rawDispatch(action)
  }, [rawDispatch, runPayment, toggleServer])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Top bar */}
      <header
        style={{ background: 'var(--navy)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        className="flex items-center justify-between px-8 py-4"
      >
        <div className="flex items-center gap-3">
          <div
            style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 8, padding: '6px 12px' }}
            className="flex items-center gap-2"
          >
            <span style={{ color: '#7EB8F7', fontFamily: 'IBM Plex Mono', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              PagoSeguro
            </span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>·</span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontFamily: 'IBM Plex Sans' }}>
            Demo Interactivo — Infraestructura Edge-Cloud
          </span>
        </div>
        <div className="flex items-center gap-6">
          <ServerStatusChip status={serverStatus} />
        </div>
      </header>

      {/* Main layout */}
      <main className="flex-1 flex items-center justify-center gap-8 px-8 py-10" style={{ flexWrap: 'wrap' }}>
        {/* Phone */}
        <div className="flex flex-col items-center gap-4">
          <SectionLabel text="App Banco Bolivia" subtext="iOS · Android · PagoSeguro SDK v3" />
          <PhoneMockup state={state} dispatch={dispatch} serverStatus={serverStatus} />
        </div>

        {/* Arrow connector */}
        <div className="flex flex-col items-center gap-1" style={{ color: 'var(--muted)' }}>
          <ConnectorArrow />
        </div>

        {/* Server panel */}
        <div className="flex flex-col gap-4" style={{ width: 520 }}>
          <ArchHeader serverStatus={serverStatus} />
          <ServerPanel
            logs={logs}
            steps={steps}
            serverStatus={serverStatus}
            dispatch={dispatch}
            state={state}
            metrics={metrics}
          />
        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '14px 32px' }} className="flex items-center justify-between">
        <span style={{ fontSize: 11, fontFamily: 'IBM Plex Mono', color: 'var(--muted)' }}>
          PagoSeguro · Demo Estático · Bolivia 2025
        </span>
        <span style={{ fontSize: 11, fontFamily: 'IBM Plex Mono', color: 'var(--muted)' }}>
          Edge Computing + Cloud Sync · 0 cobros dobles · 100% garantizadas
        </span>
      </footer>
    </div>
  )
}

function SectionLabel({ text, subtext }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <p style={{
        fontSize: 12, fontFamily: 'IBM Plex Mono',
        color: 'var(--navy)', fontWeight: 700,
        letterSpacing: '0.12em', textTransform: 'uppercase', margin: 0,
      }}>
        {text}
      </p>
      {subtext && (
        <p style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono', marginTop: 2 }}>
          {subtext}
        </p>
      )}
    </div>
  )
}

function ArchHeader({ serverStatus }) {
  return (
    <div className="arch-header" style={{
      background: 'linear-gradient(135deg, #0D3468 0%, #2D6FCC 100%)',
      color: 'white', borderRadius: 12, padding: '14px 18px',
      boxShadow: '0 4px 16px rgba(13,52,104,0.25)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <span style={{ fontSize: 16 }}>🏛️</span>
            <span style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', opacity: 0.7, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Arquitectura
            </span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>
            PagoSeguro — Capa de Garantía
          </div>
          <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2, fontFamily: 'IBM Plex Mono' }}>
            SDK embebido · Edge queue · Auto-sync · Certificación criptográfica
          </div>
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="live-dot" />
            <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              LIVE
            </span>
          </div>
          <div style={{ fontSize: 9, opacity: 0.6, fontFamily: 'IBM Plex Mono' }}>
            v3.2.1
          </div>
        </div>
      </div>
      <style>{`
        @keyframes arch-glow {
          0%, 100% { opacity: 0.4; }
          50%      { opacity: 0.7; }
        }
        .arch-header::before {
          content: '';
          position: absolute;
          top: -30%; right: -10%;
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(126,184,247,0.3), transparent 70%);
          animation: arch-glow 4s ease-in-out infinite;
          pointer-events: none;
        }
      `}</style>
    </div>
  )
}

function ServerStatusChip({ status }) {
  const configs = {
    online:   { label: 'Core Bancario Online',  dot: 'green', bg: 'rgba(45,158,80,0.12)',  border: 'rgba(45,158,80,0.25)',  color: '#2D9E50' },
    degraded: { label: 'Core Degradado',         dot: 'amber', bg: 'rgba(186,117,23,0.12)', border: 'rgba(186,117,23,0.25)', color: '#BA7517' },
    down:     { label: 'Core Bancario CAÍDO',    dot: 'red',   bg: 'rgba(163,45,45,0.12)',  border: 'rgba(163,45,45,0.3)',   color: '#A32D2D' },
    restoring:{ label: 'Core Restaurando…',      dot: 'blue',  bg: 'rgba(45,111,204,0.12)', border: 'rgba(45,111,204,0.25)', color: '#2D6FCC' },
  }
  const c = configs[status] || configs.online
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: 20, padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
      <span className={`status-dot ${c.dot} ${status !== 'online' ? 'pulse' : ''}`} />
      <span style={{ fontFamily: 'IBM Plex Mono', fontSize: 11, fontWeight: 600, color: c.color, letterSpacing: '0.04em' }}>
        {c.label}
      </span>
    </div>
  )
}

function ConnectorArrow() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, transparent, var(--border))' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 6, height: 6, borderRight: '2px solid #bbb', borderBottom: '2px solid #bbb',
            transform: 'rotate(-45deg)',
            opacity: 1 - i * 0.25,
          }} />
        ))}
      </div>
      <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--border), transparent)' }} />
      <div style={{
        background: 'white', border: '1px solid var(--border)', borderRadius: 6,
        padding: '3px 10px', fontSize: 9, fontFamily: 'IBM Plex Mono',
        color: 'var(--muted)', letterSpacing: '0.06em', textAlign: 'center',
        whiteSpace: 'nowrap',
      }}>
        SDK intercepta
      </div>
    </div>
  )
}