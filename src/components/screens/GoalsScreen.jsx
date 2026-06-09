import { SCREENS } from '../../hooks/usePaymentFlow'

export default function GoalsScreen({ state, dispatch }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="app-header">
        <button
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'profile' })}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer', marginBottom: 4, padding: 0, fontFamily: 'IBM Plex Sans' }}
        >
          ← Perfil
        </button>
        <div className="app-header-title">Metas de Ahorro</div>
        <div className="app-header-sub">Avanza con cada pago que realizas</div>
      </div>

      <div className="app-content" style={{ padding: '12px 12px' }}>
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
          Tus metas · {state.goals.length}
        </div>
        {state.goals.map(g => {
          const pct = Math.round((g.current / g.target) * 100)
          return (
            <div key={g.id} className="goal-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: `${g.color}15`, color: g.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20,
                }}>{g.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{g.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>
                    Bs {g.current.toLocaleString('es-BO')} de Bs {g.target.toLocaleString('es-BO')}
                  </div>
                </div>
                <div style={{
                  fontSize: 14, fontWeight: 700, fontFamily: 'IBM Plex Mono',
                  color: g.color,
                }}>{pct}%</div>
              </div>
              <div className="progress-track" style={{ background: '#eee' }}>
                <div className="progress-fill" style={{ width: `${pct}%`, background: g.color }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 9, color: 'var(--muted)' }}>
                  Faltan Bs {(g.target - g.current).toLocaleString('es-BO')}
                </span>
                <button
                  className="goal-btn"
                  onClick={() => dispatch({ type: 'ADD_TO_GOAL', id: g.id, amount: 100 })}
                >
                  + Bs 100
                </button>
              </div>
            </div>
          )
        })}

        <button className="quick-btn" style={{ marginTop: 8, justifyContent: 'center', color: 'var(--navy)' }}>
          <span>🎯 Crear nueva meta</span>
          <span style={{ fontSize: 14 }}>+</span>
        </button>
      </div>
    </div>
  )
}
