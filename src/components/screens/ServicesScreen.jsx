import { SCREENS } from '../../hooks/usePaymentFlow'

const SERVICES = [
  { id: 'luz',       icon: '💡', name: 'Electricidad (ELFEC / ENDE)',  desc: 'Pago de factura eléctrica', color: '#FFF9E6' },
  { id: 'agua',      icon: '💧', name: 'Agua (EPSAS / SAGUAPAC)',      desc: 'Servicio de agua potable',  color: '#EEF4FD' },
  { id: 'gas',       icon: '🔥', name: 'Gas domiciliario (EMTAGAS)',   desc: 'Factura de gas natural',    color: '#FFF0EC' },
  { id: 'internet',  icon: '📡', name: 'Internet (Entel / Tigo)',      desc: 'Servicio de internet',      color: '#F0EBF9' },
  { id: 'telefono',  icon: '📱', name: 'Teléfono / Celular',           desc: 'Recargas y facturas',       color: '#EBF7EF' },
  { id: 'transfer',  icon: '↗️', name: 'Transferencia bancaria',       desc: 'A otra cuenta o banco',     color: '#EEF4FD' },
]

export default function ServicesScreen({ state, dispatch }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div className="app-header">
        <button
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'home' })}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer', marginBottom: 4, padding: 0, fontFamily: 'IBM Plex Sans' }}
        >
          ← Volver
        </button>
        <div className="app-header-title">Pagar Servicios</div>
      </div>

      <div className="app-content">
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
          Selecciona un servicio
        </div>
        {SERVICES.map(svc => (
          <button
            key={svc.id}
            className="quick-btn"
            style={{ padding: '10px 12px' }}
            onClick={() => dispatch({ type: 'SELECT_SERVICE', service: svc })}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: svc.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, flexShrink: 0,
              }}>
                {svc.icon}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{svc.name}</div>
                <div style={{ fontSize: 10, color: 'var(--muted)' }}>{svc.desc}</div>
              </div>
            </div>
            <span style={{ color: 'var(--muted)', fontSize: 14 }}>›</span>
          </button>
        ))}
      </div>
    </div>
  )
}