import { SCREENS } from '../../hooks/usePaymentFlow'

export default function ProfileScreen({ state, dispatch }) {
  const u = state.user
  const unread = state.notifications.filter(n => !n.read).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
          <div className="profile-avatar-lg">{u.initials}</div>
          <div style={{ flex: 1 }}>
            <div className="app-header-title" style={{ fontSize: 16 }}>{u.name}</div>
            <div className="app-header-sub">Cta. {u.account} · Nivel {u.level}</div>
          </div>
        </div>
      </div>

      <div className="app-content" style={{ padding: '14px 14px' }}>
        {/* Points card */}
        <div style={{
          background: 'linear-gradient(135deg, #1A5C30 0%, #2D9E50 100%)',
          color: 'white', borderRadius: 12, padding: '14px 16px', marginBottom: 12,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', opacity: 0.7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              ⭐ Puntos Banco Bolivia
            </span>
            <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono', background: 'rgba(255,255,255,0.15)', padding: '2px 6px', borderRadius: 4 }}>
              {u.level.toUpperCase()}
            </span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'IBM Plex Sans' }}>
            {u.points.toLocaleString('es-BO')} pts
          </div>
          <div style={{ fontSize: 10, opacity: 0.8, marginTop: 4 }}>
            Canjeables por descuentos, recargas y productos financieros
          </div>
          <div className="progress-track" style={{ marginTop: 10, background: 'rgba(255,255,255,0.15)' }}>
            <div className="progress-fill" style={{ width: '62%', background: 'linear-gradient(90deg, #FFD700, #FFA500)' }} />
          </div>
          <div style={{ fontSize: 9, opacity: 0.7, marginTop: 4 }}>5,520 pts para nivel Platinum</div>
        </div>

        {/* PagoSeguro stats */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
          Tu actividad PagoSeguro
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
          <StatCard icon="💳" label="Pagos totales"     value={state.stats.totalPaid}            sub="este mes" />
          <StatCard icon="🛡️" label="Garantizados"      value={state.stats.guaranteedThisMonth} sub="este mes" amber />
          <StatCard icon="💰" label="Ahorro en multas"  value={`Bs ${state.stats.savedFromOutages.toFixed(2)}`} sub="acumulado" green />
          <StatCard icon="🔥" label="Racha"            value={`${state.stats.streak} días`}    sub="con PagoSeguro" amber />
        </div>

        {/* Quick links */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
          Configuración
        </div>
        <div style={{ background: 'white', borderRadius: 10, border: '1px solid var(--border)', padding: '0 12px' }}>
          <Row icon="🎯" label="Metas de ahorro" sub={`${state.goals.length} activas`} onClick={() => dispatch({ type: 'NAVIGATE', screen: SCREENS.GOALS })} />
          <Row icon="🔔" label="Notificaciones"  sub={unread > 0 ? `${unread} sin leer` : 'Todas leídas'} onClick={() => dispatch({ type: 'NAVIGATE', screen: SCREENS.NOTIFICATIONS })} badge={unread} />
          <Row icon="🛡️" label="Seguridad"        sub="Face ID · 2FA activo" />
          <Row icon="🌐" label="Idioma"           sub="Español (Bolivia)" />
          <Row icon="📞" label="Soporte 24/7"    sub="Línea gratuita 800-12-3456" />
          <Row icon="ℹ️" label="Acerca de"        sub="v3.2.1 · build 4821" last />
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, sub, green, amber }) {
  const bg = green ? 'var(--green-light)' : amber ? 'var(--amber-light)' : 'var(--blue-pale)'
  const text = green ? 'var(--green)' : amber ? 'var(--amber)' : 'var(--navy)'
  return (
    <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <div style={{ width: 22, height: 22, borderRadius: 6, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>
          {icon}
        </div>
        <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: text, fontFamily: 'IBM Plex Sans' }}>{value}</div>
      <div style={{ fontSize: 9, color: 'var(--muted)' }}>{sub}</div>
    </div>
  )
}

function Row({ icon, label, sub, onClick, badge, last }) {
  return (
    <button
      onClick={onClick}
      className="profile-row"
      style={last ? { borderBottom: 'none' } : {}}
    >
      <span style={{ fontSize: 16 }}>{icon}</span>
      <div style={{ flex: 1, textAlign: 'left' }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>{label}</div>
        <div style={{ fontSize: 10, color: 'var(--muted)' }}>{sub}</div>
      </div>
      {badge > 0 && (
        <span style={{
          background: 'var(--red)', color: 'white', fontSize: 9, fontWeight: 700,
          borderRadius: 10, padding: '2px 6px', minWidth: 18, textAlign: 'center',
        }}>{badge}</span>
      )}
      <span style={{ color: 'var(--muted)', fontSize: 14 }}>›</span>
    </button>
  )
}
