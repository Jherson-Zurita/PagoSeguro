import { useReducer, useCallback, useRef, useMemo } from 'react'

// ─── SCREENS ──────────────────────────────────────────────────────────────────
export const SCREENS = {
  LOCK: 'lock',             // biometric / lock screen
  HOME: 'home',
  SERVICES: 'services',
  TRANSFER: 'transfer',
  PAY_FORM: 'pay_form',
  PROCESSING: 'processing',
  SUCCESS: 'success',
  GUARANTEED: 'guaranteed', // offline path
  HISTORY: 'history',
  CARDS: 'cards',
  PROFILE: 'profile',
  NOTIFICATIONS: 'notifications',
  GOALS: 'goals',
}

// ─── STATIC DATA ─────────────────────────────────────────────────────────────
const INITIAL_CARDS = [
  { id: 'card_1', type: 'Débito',  brand: 'VISA',     last4: '4821', color: '#0D3468', exp: '08/27', limit: null },
  { id: 'card_2', type: 'Crédito', brand: 'Mastercard', last4: '9012', color: '#1A5C30', exp: '03/28', limit: 8000 },
  { id: 'card_3', type: 'Crédito', brand: 'VISA',     last4: '3344', color: '#5B21B6', exp: '11/26', limit: 3500 },
]

const INITIAL_CONTACTS = [
  { id: 'c1', name: 'María Rojas',    account: '**** 7711', bank: 'Banco Unión',     initials: 'MR', color: '#2D6FCC' },
  { id: 'c2', name: 'Carlos Mendoza', account: '**** 2244', bank: 'BNB',             initials: 'CM', color: '#1A5C30' },
  { id: 'c3', name: 'Lucía Vargas',   account: '**** 9090', bank: 'Banco BISA',      initials: 'LV', color: '#BA7517' },
  { id: 'c4', name: 'Pedro Quispe',   account: '**** 0011', bank: 'Banco Sol',       initials: 'PQ', color: '#5B21B6' },
  { id: 'c5', name: 'Ana Flores',     account: '**** 5582', bank: 'Banco Económico', initials: 'AF', color: '#A32D2D' },
  { id: 'c6', name: 'Roberto Silva',  account: '**** 3399', bank: 'BNB',             initials: 'RS', color: '#006064' },
]

const INITIAL_GOALS = [
  { id: 'g1', name: 'Fondo de emergencia',  target: 6000, current: 4250, icon: '🛟', color: '#2D6FCC' },
  { id: 'g2', name: 'Viaje a Copacabana',   target: 2500, current: 1750, icon: '🏖️', color: '#BA7517' },
  { id: 'g3', name: 'Nuevo laptop',         target: 8500, current: 3200, icon: '💻', color: '#5B21B6' },
]

const INITIAL_NOTIFICATIONS = [
  { id: 'n1', icon: '✅', title: 'Pago procesado',         body: 'ELFEC Electricidad · Bs 89.50',                       time: 'Hace 2 min', read: false, color: '#1A5C30' },
  { id: 'n2', icon: '🛡️', title: 'Pago garantizado',      body: 'EPSAS Agua · Se procesará al restaurar el core.',     time: 'Hace 8 min', read: false, color: '#BA7517' },
  { id: 'n3', icon: '🎁', title: 'Promo: 2x1 en recargas', body: 'Carga Bs 30 y obtén Bs 60 en Entel.',                 time: 'Hoy, 09:14', read: true,  color: '#5B21B6' },
  { id: 'n4', icon: '💰', title: 'Sueldo acreditado',      body: 'Has recibido tu sueldo de Junio.',                    time: 'Ayer',        read: true,  color: '#1A5C30' },
  { id: 'n5', icon: '🔔', title: 'Recordatorio de pago',   body: 'Tu factura de gas vence en 3 días.',                  time: 'Hace 2 días', read: true,  color: '#2D6FCC' },
]

// ─── INITIAL STATE ────────────────────────────────────────────────────────────
const initialState = {
  screen: SCREENS.LOCK,
  // selected service / form
  selectedService: null,
  amount: '',
  recipient: '',
  // payment result
  txId: null,
  certHash: null,
  guaranteedAt: null,
  syncedAt: null,
  // UI
  processingStep: 0,
  showBalance: true,
  // collections
  cards: INITIAL_CARDS,
  contacts: INITIAL_CONTACTS,
  goals: INITIAL_GOALS,
  notifications: INITIAL_NOTIFICATIONS,
  // transfer
  transferStep: 'pick_contact',
  transferContact: null,
  transferNote: '',
  // pay form
  savedAccounts: ['0012345678', '9988776655', 'NIT 1020304050'],
  recentRecipients: ['0012345678'],
  paymentMethod: 'card_1',
  // biometric
  biometricAttempts: 0,
  // current tab
  currentTab: 'home',
  // stats
  stats: {
    totalPaid: 14,
    guaranteedThisMonth: 2,
    savedFromOutages: 134.50,
    streak: 12,
  },
  // user
  user: {
    name: 'Juan Mamani',
    initials: 'EM',
    account: '**** 4821',
    level: 'Gold',
    points: 12480,
  },
}

// ─── REDUCER ─────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, screen: action.screen }
    case 'GO_BACK': {
      const flow = {
        [SCREENS.PAY_FORM]: SCREENS.SERVICES,
        [SCREENS.SERVICES]: SCREENS.HOME,
        [SCREENS.TRANSFER]: SCREENS.HOME,
        [SCREENS.HISTORY]: SCREENS.HOME,
        [SCREENS.CARDS]: SCREENS.HOME,
        [SCREENS.PROFILE]: SCREENS.HOME,
        [SCREENS.NOTIFICATIONS]: SCREENS.HOME,
        [SCREENS.GOALS]: SCREENS.HOME,
      }
      return { ...state, screen: flow[state.screen] || SCREENS.HOME }
    }
    case 'SET_TAB':
      return {
        ...state,
        currentTab: action.tab,
        screen: {
          home: SCREENS.HOME, services: SCREENS.SERVICES,
          history: SCREENS.HISTORY, cards: SCREENS.CARDS,
          profile: SCREENS.PROFILE,
        }[action.tab] || SCREENS.HOME,
      }
    case 'SELECT_SERVICE':
      return { ...state, selectedService: action.service, screen: SCREENS.PAY_FORM, amount: '' }
    case 'SET_AMOUNT':
      return { ...state, amount: action.value }
    case 'SET_RECIPIENT':
      return { ...state, recipient: action.value }
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.id }
    case 'TOGGLE_BALANCE':
      return { ...state, showBalance: !state.showBalance }
    case 'UNLOCK':
      return { ...state, screen: SCREENS.HOME, biometricAttempts: 0 }
    case 'BIOMETRIC_FAIL':
      return { ...state, biometricAttempts: state.biometricAttempts + 1 }
    // Transfer flow
    case 'TRANSFER_PICK_CONTACT':
      return { ...state, transferContact: action.contact, transferStep: 'amount', screen: SCREENS.TRANSFER }
    case 'TRANSFER_SET_NOTE':
      return { ...state, transferNote: action.value }
    case 'TRANSFER_NEXT':
      return { ...state, transferStep: action.step }
    case 'TRANSFER_RESET':
      return { ...state, transferStep: 'pick_contact', transferContact: null, transferNote: '', amount: '', screen: SCREENS.HOME }
    // Notifications
    case 'MARK_NOTIF_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.id ? { ...n, read: true } : n
        ),
      }
    case 'MARK_ALL_READ':
      return { ...state, notifications: state.notifications.map(n => ({ ...n, read: true })) }
    case 'CLEAR_NOTIFS':
      return { ...state, notifications: [] }
    // Goals
    case 'ADD_TO_GOAL':
      return {
        ...state,
        goals: state.goals.map(g => g.id === action.id
          ? { ...g, current: Math.min(g.target, g.current + action.amount) }
          : g),
      }
    // Payment result
    case 'START_PROCESSING':
      return { ...state, screen: SCREENS.PROCESSING, processingStep: 0 }
    case 'SET_PROCESSING_STEP':
      return { ...state, processingStep: action.step }
    case 'PAYMENT_SUCCESS':
      return {
        ...state,
        screen: SCREENS.SUCCESS,
        txId: action.txId,
        certHash: null,
        guaranteedAt: null,
        syncedAt: null,
        stats: { ...state.stats, totalPaid: state.stats.totalPaid + 1 },
      }
    case 'PAYMENT_GUARANTEED':
      return {
        ...state,
        screen: SCREENS.GUARANTEED,
        txId: action.txId,
        certHash: action.certHash,
        guaranteedAt: action.guaranteedAt,
        syncedAt: null,
        notifications: [
          {
            id: `n-${Date.now()}`,
            icon: '🛡️',
            title: 'Pago garantizado emitido',
            body: `${state.selectedService?.name || 'Servicio'} · Bs ${state.amount || '—'} · ${action.certHash}`,
            time: 'Ahora',
            read: false,
            color: '#BA7517',
          },
          ...state.notifications,
        ],
        stats: { ...state.stats, guaranteedThisMonth: state.stats.guaranteedThisMonth + 1 },
      }
    case 'PAYMENT_SYNCED':
      return {
        ...state,
        syncedAt: action.syncedAt,
        notifications: [
          {
            id: `n-${Date.now()}`,
            icon: '✅',
            title: 'Pago garantizado sincronizado',
            body: `Procesado por el core · ${state.txId}`,
            time: 'Ahora',
            read: false,
            color: '#1A5C30',
          },
          ...state.notifications,
        ],
      }
    case 'RESET':
      return {
        ...initialState,
        screen: SCREENS.HOME,
        cards: state.cards,
        contacts: state.contacts,
        goals: state.goals,
        notifications: state.notifications,
        stats: state.stats,
        user: state.user,
      }
    default:
      return state
  }
}

// ─── LOG HELPERS ─────────────────────────────────────────────────────────────
let logId = 0
function makeLog(tag, msg) {
  const now = new Date()
  const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
  return { id: logId++, tag, msg, ts }
}

function randHex(n) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('')
}

// ─── STEPS CONFIG ─────────────────────────────────────────────────────────────
export const STEP_LABELS = {
  online: [
    { key: 'sdk_intercept',   label: 'SDK intercepta solicitud' },
    { key: 'risk_engine',     label: 'Motor de riesgo express' },
    { key: 'core_connect',    label: 'Conexión al core bancario' },
    { key: 'core_process',    label: 'Core procesa transacción' },
    { key: 'confirm',         label: 'Confirmación al usuario' },
  ],
  offline: [
    { key: 'sdk_intercept',   label: 'SDK intercepta solicitud' },
    { key: 'core_fail',       label: 'Core bancario — falla detectada' },
    { key: 'local_queue',     label: 'Cola local cifrada (AES-256)' },
    { key: 'crypto_cert',     label: 'Certificado criptográfico generado' },
    { key: 'guarantee_show',  label: 'Garantía mostrada al usuario' },
    { key: 'batch_sync',      label: 'Sync batch nocturno (auto)' },
  ],
}

// ─── METRICS HELPERS ─────────────────────────────────────────────────────────
export function calcUptime(prev) {
  const drift = (Math.random() - 0.5) * 0.02
  return Math.max(99.5, Math.min(99.999, (prev ?? 99.97) + drift))
}

export function calcLatency(prev) {
  const drift = (Math.random() - 0.5) * 18
  return Math.max(20, Math.min(420, Math.round((prev ?? 84) + drift)))
}

// ─── HOOK ─────────────────────────────────────────────────────────────────────
export function usePaymentFlow() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [logs, setLogs] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), [])
  const [steps, setSteps] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), [])
  const [serverStatus, setServerStatus] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), 'online')
  // Live metrics
  const [uptime, setUptime] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), 99.97)
  const [latency, setLatency] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), 84)
  const [tps, setTps] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), 1240)
  const [edgeQueueDepth, setEdgeQueue] = useReducer((_, a) => (typeof a === 'function' ? a(_) : a), 0)

  const addLog = useCallback((tag, msg) => {
    setLogs(prev => [...prev, makeLog(tag, msg)])
  }, [])

  const setStepStatus = useCallback((key, status) => {
    setSteps(prev => {
      const idx = prev.findIndex(s => s.key === key)
      if (idx === -1) return [...prev, { key, status }]
      const next = [...prev]
      next[idx] = { ...next[idx], status }
      return next
    })
  }, [])

  // Live metric tick
  const tickRef = useRef(null)
  useMemo(() => {
    if (tickRef.current) return
    tickRef.current = setInterval(() => {
      setUptime(prev => calcUptime(prev))
      setLatency(prev => calcLatency(prev))
      setTps(prev => Math.max(400, Math.min(2400, Math.round(prev + (Math.random() - 0.5) * 90))))
    }, 1500)
    return () => { if (tickRef.current) clearInterval(tickRef.current); tickRef.current = null }
  }, [])

  // ── TOGGLE SERVER ──────────────────────────────────────────────────────────
  const toggleServer = useCallback(() => {
    setServerStatus(prev => {
      const next = prev === 'online' ? 'down' : 'online'
      if (next === 'down') {
        addLog('bank', 'Core bancario — sobrecarga de peticiones detectada')
        addLog('warn', 'Circuit breaker activado · Día de pago masivo')
        addLog('sdk',  'PagoSeguro SDK → modo offline-first activado')
        addLog('edge', 'Inicializando cola local cifrada · AES-256-GCM')
        setEdgeQueue(0)
      } else {
        addLog('bank', 'Core bancario restaurado · Sincronización pendiente')
        addLog('sync', 'Cola de transacciones garantizadas → procesando batch…')
        addLog('ok',   'Reconciliación completa · 0 cobros dobles verificado')
      }
      return next
    })
  }, [addLog, setServerStatus, setEdgeQueue])

  // ── RUN PAYMENT FLOW ───────────────────────────────────────────────────────
  const runPayment = useCallback((isOnline) => {
    setLogs([])
    setSteps([])
    dispatch({ type: 'START_PROCESSING' })

    const stepList = isOnline ? STEP_LABELS.online : STEP_LABELS.offline
    setSteps(stepList.map(s => ({ key: s.key, status: 'pending' })))

    const delay = (ms) => new Promise(res => setTimeout(res, ms))

    async function run() {
      if (isOnline) {
        setStepStatus('sdk_intercept', 'active')
        addLog('sdk', `Solicitud capturada · Payload cifrado AES-256`)
        await delay(600)
        setStepStatus('sdk_intercept', 'done')

        setStepStatus('risk_engine', 'active')
        addLog('sdk', `Motor de riesgo express → verificando límites y fraude`)
        await delay(700)
        addLog('ok', `Riesgo: BAJO · Score 94/100 · Aprobado`)
        setStepStatus('risk_engine', 'done')

        setStepStatus('core_connect', 'active')
        addLog('bank', `Conectando a core bancario · Host: core.bancobolivia.bo:8443`)
        await delay(500)
        addLog('ok', `TLS 1.3 handshake OK · Latencia: ${Math.floor(Math.random() * 40 + 20)}ms`)
        setStepStatus('core_connect', 'done')

        setStepStatus('core_process', 'active')
        addLog('bank', `Core procesando transacción · Ref: ${randHex(8).toUpperCase()}`)
        await delay(900)
        const txId = `TXN-${randHex(6).toUpperCase()}`
        addLog('ok', `Débito confirmado · ${txId}`)
        setStepStatus('core_process', 'done')

        setStepStatus('confirm', 'active')
        addLog('sdk', `Confirmación enviada al dispositivo`)
        await delay(400)
        addLog('ok', `Pago procesado exitosamente · Sin cola necesaria`)
        setStepStatus('confirm', 'done')

        dispatch({ type: 'PAYMENT_SUCCESS', txId })

      } else {
        setStepStatus('sdk_intercept', 'active')
        addLog('sdk', `Solicitud capturada · Evaluando disponibilidad del core`)
        await delay(600)
        setStepStatus('sdk_intercept', 'done')

        setStepStatus('core_fail', 'active')
        addLog('bank', `Core bancario: TIMEOUT · Error 503 Service Unavailable`)
        await delay(500)
        addLog('bank', `Reintento 1/3 → Error 503 · Sobrecarga detectada`)
        await delay(400)
        addLog('warn', `Circuit breaker ABIERTO · Activando modo garantía local`)
        setStepStatus('core_fail', 'error')

        setStepStatus('local_queue', 'active')
        addLog('edge', `Cola local cifrada → serializando payload`)
        await delay(600)
        addLog('edge', `AES-256-GCM cifrado · IV: ${randHex(16)}`)
        addLog('edge', `Almacenado en SQLite local · Room DB v3`)
        setStepStatus('local_queue', 'done')
        setEdgeQueue(q => q + 1)

        setStepStatus('crypto_cert', 'active')
        addLog('crypto', `Generando certificado criptográfico de intento de pago`)
        await delay(700)
        const certHash = `CERT-${randHex(4).toUpperCase()}-${randHex(4).toUpperCase()}-${randHex(4).toUpperCase()}`
        const guaranteedAt = new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        addLog('crypto', `Hash SHA-256: ${randHex(16)}…`)
        addLog('ok', `Certificado emitido · ${certHash}`)
        setStepStatus('crypto_cert', 'done')

        setStepStatus('guarantee_show', 'active')
        addLog('sdk', `Enviando confirmación de garantía al usuario`)
        await delay(400)
        addLog('ok', `Usuario informado: "Pago Garantizado" · Sin multas`)
        setStepStatus('guarantee_show', 'done')

        const txId = `GTX-${randHex(6).toUpperCase()}`
        dispatch({ type: 'PAYMENT_GUARANTEED', txId, certHash, guaranteedAt })

        setStepStatus('batch_sync', 'active')
        addLog('sync', `Esperando restauración del core bancario…`)
        await delay(4000)
        addLog('sync', `Core bancario detectado online · Iniciando sync batch`)
        await delay(800)
        addLog('bank', `Debitando Bs ${state.amount || '—'} · Cola procesada · ${txId}`)
        await delay(400)
        addLog('ok', `Reconciliación completa · Cero cobros dobles verificado`)
        setStepStatus('batch_sync', 'done')
        setEdgeQueue(q => Math.max(0, q - 1))
        const syncedAt = new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        dispatch({ type: 'PAYMENT_SYNCED', syncedAt })
      }
    }

    run()
  }, [addLog, setLogs, setSteps, setStepStatus, setEdgeQueue, state.amount])

  return {
    state,
    dispatch,
    logs,
    steps,
    serverStatus,
    toggleServer,
    runPayment,
    metrics: { uptime, latency, tps, edgeQueueDepth },
  }
}