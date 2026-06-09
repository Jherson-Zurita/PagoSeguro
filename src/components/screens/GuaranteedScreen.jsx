import { SCREENS } from '../../hooks/usePaymentFlow'
import { useEffect, useState } from 'react'

export default function GuaranteedScreen({ state, dispatch }) {
  const isSynced = !!state.syncedAt
  const [countdown, setCountdown] = useState(4)

  useEffect(() => {
    if (isSynced) return
    const t = setInterval(() => setCountdown(c => Math.max(0, c - 1)), 1000)
    return () => clearInterval(t)
  }, [isSynced])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      padding: '16px', height: '100%', background: '#FFFBF4',
      overflowY: 'auto',
    }}>
      {/* Header icon */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 12 }}>
        <div className="guarantee-shield">
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--amber-light)', border: '2px solid var(--amber)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, marginBottom: 8,
            boxShadow: '0 0 16px rgba(186,117,23,0.2)',
          }}>🛡️</div>
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--amber)' }}>
          Pago Garantizado
        </div>
        <div style={{ fontSize: 10.5, color: 'var(--muted)', textAlign: 'center', marginTop: 2 }}>
          Servidor bancario no disponible. Tu pago está protegido.
        </div>
      </div>

      {/* Cert box */}
      <div className="cert-box" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green)', fontWeight: 700 }}>
            🔒 Certificado PagoSeguro
          </div>
          <button
            className="chip-pill"
            style={{ padding: '2px 8px', fontSize: 9 }}
            onClick={() => navigator.clipboard?.writeText(state.certHash || '')}
          >📋 Copiar</button>
        </div>
        <CertRow label="Hash" value={state.certHash} accent />
        <CertRow label="Servicio" value={state.selectedService?.name} />
        <CertRow label="Monto" value={`Bs ${state.amount}`} />
        <CertRow label="Garantizado" value={state.guaranteedAt} />
        <CertRow label="Cifrado" value="AES-256-GCM" last />
      </div>

      {/* What this means */}
      <div style={{
        background: 'white', border: '1px solid var(--border)', borderRadius: 10,
        padding: '10px 12px', marginBottom: 12,
      }}>
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>
          ¿Qué significa esto?
        </div>
        {[
          { icon: '✅', text: 'Tu pago quedó registrado localmente con firma criptográfica.' },
          { icon: '🚫', text: 'No recibirás multas ni cortes por este pago.' },
          { icon: '⚡', text: 'Se procesará automáticamente cuando el servidor vuelva.' },
          { icon: '📋', text: 'Este certificado es válido como comprobante legal.' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, padding: '4px 0', borderBottom: i < 3 ? '1px solid #f0f0ee' : 'none' }}>
            <span style={{ fontSize: 13 }}>{item.icon}</span>
            <span style={{ fontSize: 10.5, color: 'var(--text)', lineHeight: 1.5 }}>{item.text}</span>
          </div>
        ))}
      </div>

      {/* Sync status */}
      <div style={{
        borderRadius: 10, padding: '10px 12px', marginBottom: 14,
        background: isSynced ? 'var(--green-light)' : 'var(--blue-pale)',
        border: `1px solid ${isSynced ? '#B4DEC0' : 'var(--blue-light)'}`,
        display: 'flex', gap: 8, alignItems: 'center',
      }}>
        {isSynced ? (
          <>
            <span style={{ fontSize: 16 }}>✅</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--green)' }}>Sincronizado con el banco</div>
              <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>Procesado a las {state.syncedAt} · {state.txId}</div>
            </div>
          </>
        ) : (
          <>
            <span className="status-dot blue pulse" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--navy)' }}>
                Esperando restauración del core…
              </div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>
                Auto-sync en ~{countdown}s · Cero intervención del usuario
              </div>
            </div>
          </>
        )}
      </div>

      <button
        className="btn-primary"
        onClick={() => dispatch({ type: 'RESET' })}
      >
        Entendido · Volver al inicio
      </button>

      <style>{`
        @keyframes shield-glow {
          0%, 100% { box-shadow: 0 0 16px rgba(186,117,23,0.2); }
          50%      { box-shadow: 0 0 28px rgba(186,117,23,0.4); }
        }
        .guarantee-shield > div {
          animation: shield-glow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

function CertRow({ label, value, accent, last }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between',
      padding: '4px 0',
      borderBottom: last ? 'none' : '1px dashed rgba(26,92,48,0.15)',
    }}>
      <span style={{ color: 'var(--muted)' }}>{label}</span>
      <span style={{ color: accent ? 'var(--green)' : 'var(--text)', fontWeight: accent ? 700 : 500 }}>
        {value || '—'}
      </span>
    </div>
  )
}