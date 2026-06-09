import { SCREENS } from '../../hooks/usePaymentFlow'

export default function CardsScreen({ state, dispatch }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="app-header">
        <button
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'home' })}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer', marginBottom: 4, padding: 0, fontFamily: 'IBM Plex Sans' }}
        >
          ← Inicio
        </button>
        <div className="app-header-title">Mis Tarjetas</div>
        <div className="app-header-sub" style={{ marginTop: 2 }}>{state.cards.length} tarjetas activas</div>
      </div>

      <div className="app-content" style={{ padding: '14px 14px' }}>
        {/* Card stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
          {state.cards.map((card, idx) => (
            <div
              key={card.id}
              className="credit-card"
              style={{
                background: `linear-gradient(135deg, ${card.color} 0%, ${shade(card.color, -25)} 100%)`,
                transform: idx === 0 ? 'rotate(-1.5deg)' : idx === 2 ? 'rotate(1.2deg)' : 'none',
                boxShadow: '0 8px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                <div>
                  <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.6)', fontFamily: 'IBM Plex Mono', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Banco Bolivia
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.9)', fontWeight: 600, marginTop: 2 }}>
                    {card.type}
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: 'white', fontStyle: 'italic', letterSpacing: '0.04em' }}>
                  {card.brand}
                </div>
              </div>

              <div style={{ fontSize: 16, color: 'white', fontFamily: 'IBM Plex Mono', letterSpacing: '0.18em', marginBottom: 14 }}>
                •••• •••• •••• {card.last4}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.6)', fontFamily: 'IBM Plex Mono', textTransform: 'uppercase' }}>Titular</div>
                  <div style={{ fontSize: 10, color: 'white', fontWeight: 600, letterSpacing: '0.04em' }}>{state.user.name.toUpperCase()}</div>
                </div>
                <div>
                  <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.6)', fontFamily: 'IBM Plex Mono', textTransform: 'uppercase' }}>Exp</div>
                  <div style={{ fontSize: 10, color: 'white', fontFamily: 'IBM Plex Mono' }}>{card.exp}</div>
                </div>
                <div style={{ width: 24, height: 18, borderRadius: 3, background: 'linear-gradient(135deg, #d4af37, #b8860b)' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Card actions */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
          Acciones rápidas
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button className="quick-btn" style={{ flexDirection: 'column', alignItems: 'center', gap: 4, padding: 14 }}>
            <span style={{ fontSize: 18 }}>🔒</span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>Bloquear</span>
          </button>
          <button className="quick-btn" style={{ flexDirection: 'column', alignItems: 'center', gap: 4, padding: 14 }}>
            <span style={{ fontSize: 18 }}>📊</span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>Movimientos</span>
          </button>
          <button className="quick-btn" style={{ flexDirection: 'column', alignItems: 'center', gap: 4, padding: 14 }}>
            <span style={{ fontSize: 18 }}>🔄</span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>Renovar</span>
          </button>
          <button className="quick-btn" style={{ flexDirection: 'column', alignItems: 'center', gap: 4, padding: 14 }}>
            <span style={{ fontSize: 18 }}>➕</span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>Solicitar</span>
          </button>
        </div>

        {/* Limits summary */}
        <div style={{ marginTop: 12, background: 'var(--blue-pale)', borderRadius: 10, padding: '10px 12px', border: '1px solid var(--blue-light)' }}>
          <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--navy)', fontWeight: 600, marginBottom: 6 }}>
            💳 Límite total crédito
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', fontFamily: 'IBM Plex Sans' }}>
              Bs 11,500
            </span>
            <span style={{ fontSize: 10, color: 'var(--muted)' }}>de Bs 11,500 disponible</span>
          </div>
          <div className="progress-track" style={{ marginTop: 6 }}>
            <div className="progress-fill" style={{ width: '24%' }} />
          </div>
          <div style={{ fontSize: 9, color: 'var(--muted)', marginTop: 4 }}>Usado: Bs 2,750 · 24%</div>
        </div>
      </div>
    </div>
  )
}

function shade(hex, percent) {
  // simple darken/lighten
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, (num >> 16) + percent))
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + percent))
  const b = Math.max(0, Math.min(255, (num & 0xff) + percent))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
