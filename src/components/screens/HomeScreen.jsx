import { SCREENS } from '../../hooks/usePaymentFlow'

const RECENT_TXS = [
  { icon: '💡', name: 'ELFEC Luz',      date: '30 May', amount: '-Bs 89.50',  type: 'debit'  },
  { icon: '💧', name: 'EPSAS Agua',     date: '30 May', amount: '-Bs 45.00',  type: 'debit'  },
  { icon: '📱', name: 'Entel Recarga',  date: '29 May', amount: '-Bs 50.00',  type: 'debit'  },
  { icon: '⬇️', name: 'Sueldo Mayo',   date: '28 May', amount: '+Bs 4,500',  type: 'credit' },
]

const QUICK_PAY = [
  { id: 'luz',      icon: '💡', name: 'Luz',     color: '#FFF9E6' },
  { id: 'agua',     icon: '💧', name: 'Agua',    color: '#EEF4FD' },
  { id: 'gas',      icon: '🔥', name: 'Gas',     color: '#FFF0EC' },
  { id: 'internet', icon: '📡', name: 'Internet',color: '#F0EBF9' },
  { id: 'telefono', icon: '📱', name: 'Celular', color: '#EBF7EF' },
]

export default function HomeScreen({ state, dispatch }) {
  const showBalance = state.showBalance
  const unread = state.notifications.filter(n => !n.read).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div className="app-header" style={{ paddingBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          <div className="app-header-label">Hola, {state.user.name.split(' ')[0]} 👋</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => dispatch({ type: 'NAVIGATE', screen: SCREENS.NOTIFICATIONS })}
              style={{
                position: 'relative', width: 32, height: 32, borderRadius: '50%',
                background: 'rgba(255,255,255,0.12)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: 14, cursor: 'pointer',
              }}
            >
              🔔
              {unread > 0 && (
                <span style={{
                  position: 'absolute', top: -2, right: -2,
                  background: 'var(--red)', color: 'white', fontSize: 8, fontWeight: 700,
                  borderRadius: 8, padding: '1px 4px', minWidth: 14, textAlign: 'center',
                  border: '1.5px solid var(--navy)',
                }}>{unread}</span>
              )}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="app-header-balance" style={{ fontFamily: 'IBM Plex Sans' }}>
                {showBalance ? 'Bs 4,215.50' : 'Bs ••••••'}
              </div>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_BALANCE' })}
                style={{
                  background: 'rgba(255,255,255,0.1)', border: 'none',
                  width: 26, height: 26, borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 12, cursor: 'pointer',
                }}
                aria-label="Toggle balance"
              >
                {showBalance ? '👁️' : '🙈'}
              </button>
            </div>
            <div className="app-header-sub">Cta. Ahorro · {state.user.account}</div>
          </div>
          <div className="profile-avatar" onClick={() => dispatch({ type: 'SET_TAB', tab: 'profile' })}>
            {state.user.initials}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="app-nav">
        <button
          className="app-nav-btn"
          onClick={() => dispatch({ type: 'NAVIGATE', screen: SCREENS.TRANSFER })}
        >
          <span style={{ fontSize: 16 }}>↗️</span>
          <span>Transferir</span>
        </button>
        <button
          className="app-nav-btn"
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'services' })}
        >
          <span style={{ fontSize: 16 }}>📄</span>
          <span>Pagar</span>
        </button>
        <button
          className="app-nav-btn"
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'history' })}
        >
          <span style={{ fontSize: 16 }}>📋</span>
          <span>Historial</span>
        </button>
        <button
          className="app-nav-btn"
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'cards' })}
        >
          <span style={{ fontSize: 16 }}>💳</span>
          <span>Tarjetas</span>
        </button>
      </div>

      {/* Content */}
      <div className="app-content" style={{ paddingTop: 10 }}>
        {/* PagoSeguro widget */}
        <div className="pagoseguro-widget" onClick={() => dispatch({ type: 'SET_TAB', tab: 'profile' })}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="status-dot green pulse" />
              <span style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--green)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                PagoSeguro Activo
              </span>
            </div>
            <span style={{ fontSize: 9, color: 'var(--muted)' }}>→</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--green)' }}>{state.stats.guaranteedThisMonth}</div>
              <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>GARANTIZADOS</div>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{state.stats.totalPaid}</div>
              <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>PAGOS MES</div>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--amber)' }}>Bs {state.stats.savedFromOutages.toFixed(0)}</div>
              <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>AHORRADOS</div>
            </div>
          </div>
        </div>

        {/* Quick pay shortcuts */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '12px 0 8px' }}>
          ⚡ Pagar rápido
        </div>
        <div className="quick-pay-row">
          {QUICK_PAY.map(s => (
            <button
              key={s.id}
              className="quick-pay-btn"
              onClick={() => dispatch({ type: 'SET_TAB', tab: 'services' })}
            >
              <div style={{ width: 36, height: 36, borderRadius: 10, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 4 }}>
                {s.icon}
              </div>
              <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--text)' }}>{s.name}</span>
            </button>
          ))}
        </div>

        {/* Goals progress mini */}
        {state.goals[0] && (
          <div className="goal-mini" onClick={() => dispatch({ type: 'NAVIGATE', screen: SCREENS.GOALS })}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `${state.goals[0].color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                {state.goals[0].icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono', textTransform: 'uppercase' }}>
                  {state.goals[0].name}
                </div>
                <div style={{ fontSize: 11, fontWeight: 600 }}>
                  Bs {state.goals[0].current.toLocaleString('es-BO')} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>/ Bs {state.goals[0].target.toLocaleString('es-BO')}</span>
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: state.goals[0].color }}>
                {Math.round((state.goals[0].current / state.goals[0].target) * 100)}%
              </div>
            </div>
            <div className="progress-track" style={{ marginTop: 8, marginBottom: 0 }}>
              <div className="progress-fill" style={{ width: `${(state.goals[0].current / state.goals[0].target) * 100}%`, background: state.goals[0].color }} />
            </div>
          </div>
        )}

        {/* Recent transactions */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '12px 0 8px', display: 'flex', justifyContent: 'space-between' }}>
          <span>Movimientos recientes</span>
          <span
            onClick={() => dispatch({ type: 'SET_TAB', tab: 'history' })}
            style={{ color: 'var(--blue)', cursor: 'pointer' }}
          >Ver todo →</span>
        </div>
        <div style={{ background: 'white', borderRadius: 10, border: '1px solid var(--border)', padding: '4px 12px' }}>
          {RECENT_TXS.map((tx, i) => (
            <div key={i} className="tx-item">
              <div className="tx-icon" style={{ background: i === 3 ? 'var(--green-light)' : 'var(--blue-pale)' }}>
                {tx.icon}
              </div>
              <div className="tx-info">
                <div className="tx-name">{tx.name}</div>
                <div className="tx-date">{tx.date}</div>
              </div>
              <div className={`tx-amount ${tx.type}`}>{tx.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
