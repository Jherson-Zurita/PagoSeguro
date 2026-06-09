import { SCREENS } from '../../hooks/usePaymentFlow'

export default function SuccessScreen({ state, dispatch }) {
  const now = new Date().toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })
  const time = new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' })
  const selectedCard = state.cards.find(c => c.id === state.paymentMethod)

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', padding: '20px 20px',
      height: '100%', background: '#F8FAF8', overflowY: 'auto',
    }}>
      {/* Check icon with pulse */}
      <div className="success-pulse">
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: 'var(--green-light)',
          border: '2px solid var(--green-mid)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28, marginTop: 8, marginBottom: 12,
          boxShadow: '0 0 20px rgba(45,158,80,0.2)',
        }}>✅</div>
      </div>

      <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--green)', marginBottom: 2 }}>
        ¡Pago exitoso!
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 14, textAlign: 'center' }}>
        La transacción fue procesada directamente por el core bancario.
      </div>

      {/* Amount card */}
      <div style={{
        background: 'linear-gradient(135deg, #0D3468, #2D6FCC)',
        color: 'white', borderRadius: 12, padding: '12px 16px', width: '100%',
        marginBottom: 14, textAlign: 'center',
      }}>
        <div style={{ fontSize: 9, opacity: 0.7, fontFamily: 'IBM Plex Mono', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Monto debitado
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, fontFamily: 'IBM Plex Sans', margin: '2px 0' }}>
          Bs {state.amount}
        </div>
        <div style={{ fontSize: 10, opacity: 0.85 }}>{state.selectedService?.name}</div>
      </div>

      {/* Receipt */}
      <div style={{
        background: 'white', border: '1px solid var(--border)', borderRadius: 12,
        padding: '14px 16px', width: '100%', marginBottom: 14,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            Comprobante
          </div>
          <button
            className="chip-pill"
            style={{ padding: '2px 8px', fontSize: 9 }}
            onClick={() => navigator.clipboard?.writeText(state.txId || '')}
          >
            📋 Copiar
          </button>
        </div>
        <Row label="Servicio"    value={state.selectedService?.name || '—'} />
        <Row label="Monto"       value={`Bs ${state.amount}`} bold />
        <Row label="ID Transac." value={state.txId || '—'} mono />
        <Row label="Fecha / Hora" value={`${now} · ${time}`} />
        <Row label="Canal"       value="App Banco Bolivia" />
        <Row label="Cargo a"     value={`${selectedCard?.brand} •• ${selectedCard?.last4}`} mono />
        <Row label="Estado"      value="✓ Procesado" green last />
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, width: '100%', marginBottom: 14 }}>
        <button className="quick-btn" style={{ flexDirection: 'column', gap: 4, padding: 10, fontSize: 10 }}>
          <span style={{ fontSize: 16 }}>📤</span>
          <span>Compartir</span>
        </button>
        <button className="quick-btn" style={{ flexDirection: 'column', gap: 4, padding: 10, fontSize: 10 }}>
          <span style={{ fontSize: 16 }}>📧</span>
          <span>Email</span>
        </button>
        <button className="quick-btn" style={{ flexDirection: 'column', gap: 4, padding: 10, fontSize: 10 }}>
          <span style={{ fontSize: 16 }}>📅</span>
          <span>Calendario</span>
        </button>
      </div>

      {/* Via PagoSeguro */}
      <div className="pagoseguro-footer">
        <span style={{ fontSize: 16 }}>🛡️</span>
        <div>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--navy)' }}>Protegido por PagoSeguro SDK</div>
          <div style={{ fontSize: 9.5, color: 'var(--muted)' }}>TLS 1.3 · AES-256 · Motor de riesgo express</div>
        </div>
      </div>

      <button
        className="btn-primary"
        onClick={() => dispatch({ type: 'RESET' })}
        style={{ width: '100%', marginTop: 12 }}
      >
        Volver al inicio
      </button>
    </div>
  )
}

function Row({ label, value, bold, mono, green, last }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between',
      padding: '5px 0',
      borderBottom: last ? 'none' : '1px solid #f0f0ee',
    }}>
      <span style={{ fontSize: 10.5, color: 'var(--muted)' }}>{label}</span>
      <span style={{
        fontSize: 10.5,
        fontWeight: bold ? 700 : 500,
        fontFamily: mono ? 'IBM Plex Mono' : 'IBM Plex Sans',
        color: green ? 'var(--green)' : 'var(--text)',
      }}>
        {value}
      </span>
    </div>
  )
}