import { useState, useMemo } from 'react'

const HISTORY = [
  { id: 'h1', icon: '🛡️', name: 'EPSAS Agua',     sub: 'Garantizado · 01 Jun',  date: '08:14', amount: '-Bs 45.00',  type: 'debit',  badge: 'guaranteed' },
  { id: 'h2', icon: '💡', name: 'ELFEC Electricidad', sub: 'Servicio · 01 Jun',  date: '08:02', amount: '-Bs 89.50',  type: 'debit',  badge: null },
  { id: 'h3', icon: '⬇️', name: 'Sueldo Junio',  sub: 'Transferencia recibida · 01 Jun', date: '07:55', amount: '+Bs 4,500', type: 'credit', badge: null },
  { id: 'h4', icon: '📡', name: 'Entel Internet', sub: 'Servicio · 30 May',  date: '18:22', amount: '-Bs 120.00', type: 'debit',  badge: null },
  { id: 'h5', icon: '🛡️', name: 'Tigo Celular',  sub: 'Garantizado · 30 May', date: '17:58', amount: '-Bs 60.00',  type: 'debit',  badge: 'guaranteed' },
  { id: 'h6', icon: '↗️', name: 'Transferencia María R.', sub: 'Enviado · 29 May', date: '11:30', amount: '-Bs 300.00', type: 'debit',  badge: null },
  { id: 'h7', icon: '🔥', name: 'EMTAGAS Gas',   sub: 'Servicio · 28 May',  date: '14:00', amount: '-Bs 35.00',  type: 'debit',  badge: null },
  { id: 'h8', icon: '💧', name: 'EPSAS Agua',    sub: 'Servicio · 15 May',  date: '09:00', amount: '-Bs 45.00',  type: 'debit',  badge: null },
  { id: 'h9', icon: '⬇️', name: 'Sueldo Mayo',   sub: 'Transferencia recibida · 28 Abr', date: '07:50', amount: '+Bs 4,500', type: 'credit', badge: null },
  { id: 'h10', icon: '💳', name: 'Cuota crédito Mastercard', sub: 'Cuota · 25 Abr', date: '12:00', amount: '-Bs 850.00', type: 'debit', badge: null },
]

const FILTERS = [
  { id: 'all',       label: 'Todos' },
  { id: 'debit',     label: 'Gastos' },
  { id: 'credit',    label: 'Ingresos' },
  { id: 'guaranteed',label: '🛡️ Garantizados' },
]

export default function HistoryScreen({ state, dispatch }) {
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    return HISTORY.filter(h => {
      if (filter === 'debit' && h.type !== 'debit') return false
      if (filter === 'credit' && h.type !== 'credit') return false
      if (filter === 'guaranteed' && h.badge !== 'guaranteed') return false
      if (q && !h.name.toLowerCase().includes(q.toLowerCase())) return false
      return true
    })
  }, [filter, q])

  const total = filtered.reduce((acc, h) => {
    const n = parseFloat(h.amount.replace(/[^\d.-]/g, ''))
    return acc + (h.type === 'credit' ? n : -n)
  }, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="app-header">
        <div className="app-header-label">Movimientos</div>
        <div className="app-header-title">Historial</div>
        <div className="app-header-sub" style={{ marginTop: 2 }}>
          {filtered.length} transacciones · neto Bs {total.toFixed(2)}
        </div>
      </div>

      <div className="app-content" style={{ paddingTop: 8 }}>
        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 8 }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 12, color: 'var(--muted)' }}>🔍</span>
          <input
            className="app-input"
            placeholder="Buscar por comercio…"
            value={q}
            onChange={e => setQ(e.target.value)}
            style={{ paddingLeft: 30, fontSize: 12 }}
          />
        </div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 5, marginBottom: 10, overflowX: 'auto', paddingBottom: 2 }}>
          {FILTERS.map(f => (
            <button
              key={f.id}
              className={`chip-pill ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: 'var(--muted)' }}>
            <div style={{ fontSize: 30, marginBottom: 6 }}>🔍</div>
            <div style={{ fontSize: 11 }}>Sin resultados</div>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: 10, border: '1px solid var(--border)', padding: '4px 12px' }}>
            {filtered.map((tx) => (
              <div key={tx.id} className="tx-item">
                <div className="tx-icon" style={{
                  background: tx.badge ? 'var(--amber-light)' : (tx.type === 'credit' ? 'var(--green-light)' : 'var(--blue-pale)'),
                  fontSize: 14,
                }}>{tx.icon}</div>
                <div className="tx-info" style={{ flex: 1 }}>
                  <div className="tx-name" style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                    {tx.name}
                    {tx.badge === 'guaranteed' && (
                      <span style={{
                        fontSize: 8, fontFamily: 'IBM Plex Mono', fontWeight: 700,
                        background: 'var(--amber-light)', color: 'var(--amber)',
                        borderRadius: 3, padding: '1px 5px', letterSpacing: '0.04em', textTransform: 'uppercase',
                      }}>🛡️ GARANTIZADO</span>
                    )}
                  </div>
                  <div className="tx-date" style={{ fontSize: 9.5 }}>{tx.sub} · {tx.date}</div>
                </div>
                <div className={`tx-amount ${tx.type}`} style={{ fontSize: 11 }}>{tx.amount}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: 12, background: 'var(--blue-pale)', borderRadius: 10, padding: '10px 12px', border: '1px solid var(--blue-light)' }}>
          <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--navy)', fontWeight: 600, marginBottom: 4 }}>
            🛡️ 2 pagos garantizados este mes
          </div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>
            Procesados automáticamente al restaurar el core. Sin multas generadas.
          </div>
        </div>
      </div>
    </div>
  )
}