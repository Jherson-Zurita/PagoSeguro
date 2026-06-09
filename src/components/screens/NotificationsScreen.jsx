import { SCREENS } from '../../hooks/usePaymentFlow'

export default function NotificationsScreen({ state, dispatch }) {
  const unread = state.notifications.filter(n => !n.read).length
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="app-header">
        <button
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'profile' })}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer', marginBottom: 4, padding: 0, fontFamily: 'IBM Plex Sans' }}
        >
          ← Perfil
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="app-header-title">Notificaciones</div>
          {unread > 0 && (
            <span style={{ background: 'var(--red)', color: 'white', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 10 }}>
              {unread} nuevas
            </span>
          )}
        </div>
      </div>

      <div className="app-content" style={{ padding: '12px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Hoy · {state.notifications.length} en total
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              onClick={() => dispatch({ type: 'MARK_ALL_READ' })}
              style={{ background: 'none', border: 'none', color: 'var(--blue)', fontSize: 10, fontWeight: 600, cursor: 'pointer', fontFamily: 'IBM Plex Sans' }}
            >
              Marcar todo leído
            </button>
            <button
              onClick={() => dispatch({ type: 'CLEAR_NOTIFS' })}
              style={{ background: 'none', border: 'none', color: 'var(--red)', fontSize: 10, fontWeight: 600, cursor: 'pointer', fontFamily: 'IBM Plex Sans' }}
            >
              Limpiar
            </button>
          </div>
        </div>

        {state.notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🔕</div>
            <div style={{ fontSize: 12 }}>No tienes notificaciones</div>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: 10, border: '1px solid var(--border)', padding: '0 12px' }}>
            {state.notifications.map((n, i) => (
              <button
                key={n.id}
                className={`notif-row ${!n.read ? 'unread' : ''}`}
                onClick={() => dispatch({ type: 'MARK_NOTIF_READ', id: n.id })}
                style={i === state.notifications.length - 1 ? { borderBottom: 'none' } : {}}
              >
                <div className="notif-icon" style={{ background: `${n.color}15`, color: n.color }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{n.title}</span>
                    {!n.read && <span className="notif-dot" />}
                  </div>
                  <div style={{ fontSize: 10.5, color: 'var(--muted)', lineHeight: 1.4 }}>{n.body}</div>
                  <div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'IBM Plex Mono', marginTop: 2 }}>{n.time}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
