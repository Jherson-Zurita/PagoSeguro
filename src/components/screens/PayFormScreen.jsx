import { SCREENS } from '../../hooks/usePaymentFlow'

const QUICK_AMOUNTS = [50, 100, 200, 500]

export default function PayFormScreen({ state, dispatch, serverStatus }) {
  const svc = state.selectedService
  const isDown = serverStatus === 'down'
  const canPay = state.amount && parseFloat(state.amount) > 0
  const selectedCard = state.cards.find(c => c.id === state.paymentMethod)

  function handlePay() {
    dispatch({ type: '_TRIGGER_PAYMENT', isOnline: !isDown })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div className="app-header">
        <button
          onClick={() => dispatch({ type: 'SET_TAB', tab: 'services' })}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer', marginBottom: 4, padding: 0, fontFamily: 'IBM Plex Sans' }}
        >
          ← Volver
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>{svc?.icon}</span>
          <div className="app-header-title" style={{ fontSize: 15 }}>{svc?.name}</div>
        </div>
      </div>

      <div className="app-content">
        {/* Server status warning / ok */}
        {isDown ? (
          <div className="status-banner warn">
            <span style={{ fontSize: 16 }}>⚠️</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--amber)', marginBottom: 2 }}>
                Servidor bancario no disponible
              </div>
              <div style={{ fontSize: 10, color: '#7A4F10', lineHeight: 1.5 }}>
                PagoSeguro se activa: tu pago será certificado y procesado al restaurar el core.
              </div>
            </div>
          </div>
        ) : (
          <div className="status-banner ok">
            <span className="status-dot green" />
            <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>
              Servidor en línea · Pago directo disponible
            </div>
          </div>
        )}

        {/* Saved accounts */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
          Cuentas guardadas
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
          {state.savedAccounts.map(acc => (
            <button
              key={acc}
              className={`chip-pill ${state.recipient === acc ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_RECIPIENT', value: acc })}
            >
              {acc}
            </button>
          ))}
        </div>

        {/* Account input */}
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
            Número de cuenta / NIT
          </label>
          <input
            className="app-input"
            type="text"
            placeholder="Ej. 0012345678"
            value={state.recipient}
            onChange={e => dispatch({ type: 'SET_RECIPIENT', value: e.target.value })}
          />
        </div>

        {/* Amount */}
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
            Monto a pagar (Bs)
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
              fontSize: 13, color: 'var(--muted)', fontWeight: 600,
            }}>Bs</span>
            <input
              className="app-input"
              type="number"
              placeholder="0.00"
              style={{ paddingLeft: 30, fontSize: 18, fontWeight: 700, color: 'var(--navy)' }}
              value={state.amount}
              onChange={e => dispatch({ type: 'SET_AMOUNT', value: e.target.value })}
              min="1"
            />
          </div>
        </div>

        {/* Quick amounts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 6, marginBottom: 14 }}>
          {QUICK_AMOUNTS.map(a => (
            <button
              key={a}
              className={`quick-amount ${state.amount === String(a) ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_AMOUNT', value: String(a) })}
            >
              Bs {a}
            </button>
          ))}
        </div>

        {/* Payment method selector */}
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
          Método de pago
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflowX: 'auto' }}>
          {state.cards.map(c => (
            <button
              key={c.id}
              className={`card-mini ${state.paymentMethod === c.id ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_PAYMENT_METHOD', id: c.id })}
            >
              <div style={{ fontSize: 8, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>{c.brand}</div>
              <div style={{ fontSize: 11, fontWeight: 600 }}>••• {c.last4}</div>
              <div style={{ fontSize: 8, color: 'var(--muted)' }}>{c.type}</div>
            </button>
          ))}
        </div>

        {/* Summary */}
        {canPay && (
          <div className="summary-box">
            <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.06em' }}>
              Resumen
            </div>
            <Row label="Servicio"  value={svc?.name} />
            <Row label="Cuenta"    value={state.recipient || '—'} mono />
            <Row label="Monto"     value={`Bs ${state.amount}`} bold />
            <Row label="Cargo a"   value={`${selectedCard?.brand} •• ${selectedCard?.last4}`} mono />
            <Row label="Modo"      value={isDown ? '🛡️ GARANTIZADO' : '✓ DIRECTO'} accent={isDown ? 'amber' : 'green'} />
          </div>
        )}

        <button className="btn-primary" disabled={!canPay} onClick={handlePay}>
          {isDown ? '🛡️ Garantizar Pago' : '💳 Confirmar Pago'}
        </button>

        <p style={{ fontSize: 10, color: 'var(--muted)', textAlign: 'center', marginTop: 8, lineHeight: 1.5 }}>
          {isDown
            ? 'Tu pago quedará certificado y se procesará automáticamente.'
            : 'Pago seguro cifrado con TLS 1.3 + SDK PagoSeguro.'}
        </p>
      </div>
    </div>
  )
}

function Row({ label, value, bold, mono, accent }) {
  const color = accent === 'amber' ? 'var(--amber)' : accent === 'green' ? 'var(--green)' : 'var(--text)'
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
      <span style={{ fontSize: 11, color: 'var(--muted)' }}>{label}</span>
      <span style={{
        fontSize: 11,
        fontWeight: bold ? 700 : 500,
        fontFamily: mono ? 'IBM Plex Mono' : 'IBM Plex Sans',
        color,
      }}>{value}</span>
    </div>
  )
}