import { SCREENS } from '../../hooks/usePaymentFlow'
import { useState } from 'react'

export default function TransferScreen({ state, dispatch }) {
  const step = state.transferStep

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="app-header">
        <button
          onClick={() => step === 'pick_contact'
            ? dispatch({ type: 'NAVIGATE', screen: SCREENS.HOME })
            : dispatch({ type: 'TRANSFER_NEXT', step: step === 'amount' ? 'pick_contact' : 'amount' })}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: 14, cursor: 'pointer', marginBottom: 4, padding: 0, fontFamily: 'IBM Plex Sans' }}
        >
          ← Volver
        </button>
        <div className="app-header-title">Transferir</div>
      </div>

      <div className="app-content">
        {/* Step indicator */}
        <div className="stepper">
          <div className={`stepper-dot ${step !== 'pick_contact' ? 'done' : 'active'}`}>1</div>
          <div className={`stepper-line ${step === 'confirm' || step === 'done' ? 'done' : ''}`} />
          <div className={`stepper-dot ${step === 'confirm' || step === 'done' ? 'done' : step === 'amount' ? 'active' : ''}`}>2</div>
          <div className={`stepper-line ${step === 'done' ? 'done' : ''}`} />
          <div className={`stepper-dot ${step === 'done' ? 'done' : step === 'confirm' ? 'active' : ''}`}>3</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', marginBottom: 14, padding: '0 8px' }}>
          <span>Contacto</span>
          <span>Monto</span>
          <span>Confirmar</span>
        </div>

        {step === 'pick_contact' && <PickContact state={state} dispatch={dispatch} />}
        {step === 'amount' && <AmountStep state={state} dispatch={dispatch} />}
        {step === 'confirm' && <ConfirmStep state={state} dispatch={dispatch} />}
        {step === 'done' && <DoneStep state={state} dispatch={dispatch} />}
      </div>
    </div>
  )
}

function PickContact({ state, dispatch }) {
  const [q, setQ] = useState('')
  const filtered = state.contacts.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) || c.account.includes(q)
  )
  return (
    <>
      <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
        Contactos frecuentes
      </div>
      <input
        className="app-input"
        placeholder="🔍 Buscar contacto o cuenta"
        value={q}
        onChange={e => setQ(e.target.value)}
        style={{ marginBottom: 10 }}
      />
      <div style={{ background: 'white', borderRadius: 10, border: '1px solid var(--border)', padding: '4px 12px' }}>
        {filtered.length === 0 && (
          <div style={{ padding: 14, textAlign: 'center', color: 'var(--muted)', fontSize: 11 }}>
            No se encontraron contactos
          </div>
        )}
        {filtered.map(c => (
          <button
            key={c.id}
            className="contact-row"
            onClick={() => dispatch({ type: 'TRANSFER_PICK_CONTACT', contact: c })}
          >
            <div className="contact-avatar" style={{ background: c.color }}>{c.initials}</div>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{c.name}</div>
              <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>
                {c.bank} · {c.account}
              </div>
            </div>
            <span style={{ color: 'var(--muted)', fontSize: 14 }}>›</span>
          </button>
        ))}
      </div>
    </>
  )
}

function AmountStep({ state, dispatch }) {
  const c = state.transferContact
  const [val, setVal] = useState(state.amount || '')
  const quickAmounts = [50, 100, 200, 500]

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'white', border: '1px solid var(--border)', borderRadius: 10, marginBottom: 14 }}>
        <div className="contact-avatar" style={{ background: c.color, width: 36, height: 36, fontSize: 13 }}>{c.initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600 }}>{c.name}</div>
          <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>{c.bank}</div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
          ¿Cuánto enviar?
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 18, color: 'var(--muted)', fontWeight: 600 }}>Bs</span>
          <input
            type="number"
            placeholder="0.00"
            value={val}
            onChange={e => { setVal(e.target.value); dispatch({ type: 'SET_AMOUNT', value: e.target.value }) }}
            style={{
              fontSize: 32, fontWeight: 700, color: 'var(--navy)', textAlign: 'center',
              border: 'none', outline: 'none', background: 'transparent', width: '70%',
              fontFamily: 'IBM Plex Sans',
            }}
            min="1"
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 6, marginBottom: 12 }}>
        {quickAmounts.map(a => (
          <button
            key={a}
            className="quick-amount"
            onClick={() => { setVal(String(a)); dispatch({ type: 'SET_AMOUNT', value: String(a) }) }}
          >
            Bs {a}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
          Nota (opcional)
        </label>
        <input
          className="app-input"
          placeholder="Ej. Almuerzo, alquiler…"
          value={state.transferNote}
          onChange={e => dispatch({ type: 'TRANSFER_SET_NOTE', value: e.target.value })}
        />
      </div>

      <button
        className="btn-primary"
        disabled={!val || parseFloat(val) <= 0}
        onClick={() => dispatch({ type: 'TRANSFER_NEXT', step: 'confirm' })}
      >
        Continuar
      </button>
    </>
  )
}

function ConfirmStep({ state, dispatch }) {
  const c = state.transferContact
  return (
    <>
      <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
        Confirma la transferencia
      </div>
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 16px', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid #f0f0ee' }}>
          <div className="contact-avatar" style={{ background: c.color, width: 40, height: 40, fontSize: 14 }}>{c.initials}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{c.name}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'IBM Plex Mono' }}>{c.bank} · {c.account}</div>
          </div>
        </div>
        <Row label="Monto" value={`Bs ${state.amount}`} bold />
        <Row label="Comisión" value="Bs 0.00" green />
        <Row label="Nota" value={state.transferNote || '—'} />
        <Row label="Total a debitar" value={`Bs ${state.amount}`} bold navy />
      </div>
      <button
        className="btn-primary"
        onClick={() => dispatch({ type: 'TRANSFER_NEXT', step: 'done' })}
      >
        🔒 Confirmar y enviar
      </button>
      <button
        onClick={() => dispatch({ type: 'TRANSFER_NEXT', step: 'amount' })}
        style={{
          width: '100%', marginTop: 8, padding: 11, borderRadius: 10,
          border: '1.5px solid var(--border)', background: 'white',
          color: 'var(--muted)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
        }}
      >
        Editar monto
      </button>
    </>
  )
}

function DoneStep({ state, dispatch }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px 0' }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%',
        background: 'var(--green-light)', border: '2px solid var(--green)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 28, marginBottom: 12,
      }}>✅</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--green)', marginBottom: 4 }}>
        Transferencia enviada
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 16 }}>
        Bs {state.amount} a {state.transferContact.name}
      </div>
      <button
        className="btn-primary"
        onClick={() => dispatch({ type: 'TRANSFER_RESET' })}
      >
        Volver al inicio
      </button>
    </div>
  )
}

function Row({ label, value, bold, green, navy }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}>
      <span style={{ fontSize: 11, color: 'var(--muted)' }}>{label}</span>
      <span style={{
        fontSize: 11,
        fontWeight: bold ? 700 : 500,
        color: green ? 'var(--green)' : navy ? 'var(--navy)' : 'var(--text)',
      }}>{value}</span>
    </div>
  )
}
