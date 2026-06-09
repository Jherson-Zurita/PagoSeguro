import { STEP_LABELS } from '../hooks/usePaymentFlow'

export default function ServerPanel({ logs, steps, serverStatus, dispatch, state, metrics }) {
  const isDown = serverStatus === 'down'
  const stepConfig = isDown ? STEP_LABELS.offline : STEP_LABELS.online
  const isProcessing = state.screen === 'processing'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

      {/* ── LIVE METRICS STRIP ── */}
      <div className="metrics-strip">
        <div className="metric-card">
          <div className="metric-label">Uptime</div>
          <div className="metric-value" style={{ color: '#2D9E50' }}>
            {metrics.uptime.toFixed(3)}<span className="metric-unit">%</span>
          </div>
          <div className="metric-sub">Últimos 30 días</div>
          <div className="metric-spark green" />
        </div>
        <div className="metric-card">
          <div className="metric-label">Latencia P50</div>
          <div className="metric-value" style={{ color: isDown ? '#BA7517' : '#2D6FCC' }}>
            {metrics.latency}<span className="metric-unit">ms</span>
          </div>
          <div className="metric-sub">Edge → Core</div>
          <div className="metric-spark blue" />
        </div>
        <div className="metric-card">
          <div className="metric-label">TPS</div>
          <div className="metric-value" style={{ color: '#0D3468' }}>
            {metrics.tps.toLocaleString('es-BO')}
          </div>
          <div className="metric-sub">transacciones/seg</div>
          <div className="metric-spark navy" />
        </div>
        <div className="metric-card">
          <div className="metric-label">Cola Edge</div>
          <div className="metric-value" style={{ color: metrics.edgeQueueDepth > 0 ? '#BA7517' : '#1A5C30' }}>
            {metrics.edgeQueueDepth}<span className="metric-unit">tx</span>
          </div>
          <div className="metric-sub">Pendientes sync</div>
          <div className="metric-spark amber" />
        </div>
      </div>

      {/* ── ARCHITECTURE DIAGRAM ── */}
      <div style={{
        background: 'white', border: '1px solid var(--border)', borderRadius: 12,
        padding: '16px 18px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.09em' }}>
              Diagrama de arquitectura
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)', marginTop: 2 }}>
              Capa de Garantía PagoSeguro
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="live-dot" />
            <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              En vivo
            </span>
          </div>
        </div>

        {/* Vertical architecture flow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          <NodeRow icon="📱" label="App Banco Bolivia" sublabel="iOS / Android · SDK Embebido" status="green" pulse={isProcessing && !isDown} />
          <Connector label="SDK intercepta → cifra payload AES-256" active={isProcessing && !isDown} />
          <NodeRow icon="⚡" label="Motor de Riesgo Express" sublabel="Validación en < 50ms · Score 94/100" status="green" pulse={isProcessing && !isDown} />
          <Connector
            label={isDown ? "Falla detectada → Circuit breaker abierto" : "TLS 1.3 · HTTPS/2 · mTLS mutuo"}
            warn={isDown} active={isProcessing && !isDown}
          />
          <NodeRow
            icon="🏦"
            label="Core Bancario"
            sublabel={isDown ? 'CAÍDO · HTTP 503 · Sobrecarga detectada' : 'En línea · Procesando · Latencia ' + metrics.latency + 'ms'}
            status={isDown ? 'red' : 'green'}
            big={isDown}
          />
          {isDown && (
            <>
              <Connector label="Fallback automático → Edge Queue" warn active />
              <NodeRow icon="🛡️" label="Cola Local Cifrada" sublabel="AES-256-GCM · SQLite Room DB · IV rotativo" status="amber" pulse />
              <Connector label="Batch sync cuando se restaure el core" sync active />
            </>
          )}
          <Connector label={isDown ? "Auto-sync nocturno programado" : "Confirmación al usuario"} active={isProcessing} />
          <NodeRow
            icon="✅"
            label="Transacción Garantizada"
            sublabel="0 cobros dobles · 100% trazable · Firma criptográfica"
            status="green"
          />
        </div>
      </div>

      {/* ── STEP TRACKER ── */}
      {(isProcessing || steps.length > 0) && (
        <div style={{
          background: 'white', border: '1px solid var(--border)', borderRadius: 12,
          padding: '16px 18px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.09em' }}>
                Pipeline de la transacción
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy)', marginTop: 2 }}>
                {isDown ? '🛡️ Modo Garantía' : '⚡ Modo Directo'}
              </div>
            </div>
            <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)' }}>
              {steps.filter(s => s.status === 'done').length} / {stepConfig.length}
            </div>
          </div>
          {stepConfig.map(stepDef => {
            const found = steps.find(s => s.key === stepDef.key)
            const status = found?.status || 'pending'
            return (
              <div key={stepDef.key} className="step-row">
                <div className={`step-num ${status}`}>
                  {status === 'done'    ? '✓' :
                   status === 'active'  ? '→' :
                   status === 'error'   ? '✕' :
                   '·'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: status === 'pending' ? '#aaa' : 'var(--text)' }}>
                    {stepDef.label}
                  </div>
                </div>
                <StatusPill status={status} />
              </div>
            )
          })}
        </div>
      )}

      {/* ── LOG OUTPUT ── */}
      <div style={{
        background: '#1A1A1A', border: '1px solid #333', borderRadius: 12,
        padding: '14px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: '#888', textTransform: 'uppercase', letterSpacing: '0.09em' }}>
            Log del SDK · {logs.length} eventos
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            {['#FF5F57','#FEBC2E','#28C840'].map((c, i) => (
              <div key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
            ))}
          </div>
        </div>
        <div className="log-area server-log">
          {logs.length === 0 ? (
            <div style={{ fontFamily: 'IBM Plex Mono', fontSize: 10.5, color: '#555', fontStyle: 'italic' }}>
              — Esperando interacción del usuario…
            </div>
          ) : (
            logs.map(log => (
              <div key={log.id} className="log-line">
                <span className="log-ts">{log.ts}</span>
                <span className={`log-tag ${log.tag}`}>{log.tag}</span>
                <span className="log-msg" style={{ color: '#D1D5DB' }}>{log.msg}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ── CONTROLS ── */}
      <div style={{
        background: 'white', border: '1px solid var(--border)', borderRadius: 12,
        padding: '14px 16px',
      }}>
        <div style={{ fontSize: 10, fontFamily: 'IBM Plex Mono', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 10 }}>
          Controles del Demo
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => dispatch({ type: '_TOGGLE_SERVER' })}
            className={isDown ? 'btn-control restore' : 'btn-control kill'}
          >
            {isDown ? '✅ Restaurar Core Bancario' : '💥 Simular Caída del Core'}
          </button>
          <button
            onClick={() => dispatch({ type: 'RESET' })}
            className="btn-control ghost"
          >
            Reset
          </button>
        </div>
        <p style={{ fontSize: 10, color: 'var(--muted)', marginTop: 8, lineHeight: 1.5 }}>
          Simula un día de pago de sueldos: activa la caída del core y luego intenta pagar un servicio desde el celular para ver el flujo garantizado completo.
        </p>
      </div>
    </div>
  )
}

function NodeRow({ icon, label, sublabel, status, big, pulse }) {
  const colors = {
    green: { bg: '#EBF7EF', dot: 'green', text: '#1A5C30', border: '#B4DEC0' },
    red:   { bg: 'var(--red-light)', dot: 'red', text: 'var(--red)', border: 'rgba(163,45,45,0.3)' },
    amber: { bg: 'var(--amber-light)', dot: 'amber', text: 'var(--amber)', border: '#E8C870' },
    blue:  { bg: 'var(--blue-pale)', dot: 'blue', text: 'var(--navy)', border: 'var(--blue-light)' },
  }
  const c = colors[status] || colors.blue
  return (
    <div className={`node-row ${pulse ? 'pulse-active' : ''}`} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      background: c.bg, borderRadius: 8, padding: big ? '11px 12px' : '8px 10px',
      border: `1.5px solid ${c.border}`,
      position: 'relative',
      boxShadow: big ? `0 0 0 1px ${c.border}, 0 2px 8px rgba(163,45,45,0.12)` : 'none',
    }}>
      <span style={{ fontSize: big ? 22 : 18 }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: big ? 12 : 11, fontWeight: 700, color: c.text }}>{label}</div>
        <div style={{ fontSize: 9.5, color: 'var(--muted)', fontFamily: 'IBM Plex Mono', marginTop: 1 }}>
          {sublabel}
        </div>
      </div>
      <span className={`status-dot ${c.dot} ${pulse ? 'pulse' : ''}`} />
    </div>
  )
}

function Connector({ label, warn, sync, active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 4px 0 12px', minHeight: 22 }}>
      <div style={{
        width: 2, height: 18,
        background: warn ? 'var(--amber)' : sync ? 'var(--blue-mid)' : 'var(--border)',
        borderRadius: 1, flexShrink: 0, marginLeft: 8,
        position: 'relative', overflow: 'hidden',
      }}>
        {active && (
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
            background: 'linear-gradient(to bottom, transparent, white)',
            animation: 'flow-down 1s linear infinite',
          }} />
        )}
      </div>
      <span style={{
        fontSize: 9.5, fontFamily: 'IBM Plex Mono',
        color: warn ? 'var(--amber)' : sync ? 'var(--blue-mid)' : 'var(--muted)',
        letterSpacing: '0.04em', fontWeight: warn ? 600 : 400,
      }}>
        {warn && '⚠️ '}{label}
      </span>
      <style>{`
        @keyframes flow-down {
          from { transform: translateY(-100%); }
          to   { transform: translateY(200%); }
        }
      `}</style>
    </div>
  )
}

function StatusPill({ status }) {
  const config = {
    done:    { label: 'OK',      bg: 'var(--green-light)',  color: 'var(--green)' },
    active:  { label: 'ACTIVO',  bg: 'var(--blue-light)',   color: 'var(--navy)' },
    error:   { label: 'ERROR',   bg: 'var(--red-light)',    color: 'var(--red)' },
    pending: { label: '—',       bg: '#f0f0ee',             color: '#aaa' },
  }
  const c = config[status] || config.pending
  return (
    <span style={{
      fontSize: 9, fontFamily: 'IBM Plex Mono', fontWeight: 700,
      background: c.bg, color: c.color,
      padding: '2px 7px', borderRadius: 4,
      textTransform: 'uppercase', letterSpacing: '0.06em',
    }}>
      {c.label}
    </span>
  )
}