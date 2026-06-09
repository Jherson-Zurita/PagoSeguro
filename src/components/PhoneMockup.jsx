import { SCREENS } from '../hooks/usePaymentFlow'
import HomeScreen from './screens/HomeScreen'
import ServicesScreen from './screens/ServicesScreen'
import PayFormScreen from './screens/PayFormScreen'
import ProcessingScreen from './screens/ProcessingScreen'
import SuccessScreen from './screens/SuccessScreen'
import GuaranteedScreen from './screens/GuaranteedScreen'
import HistoryScreen from './screens/HistoryScreen'
import TransferScreen from './screens/TransferScreen'
import CardsScreen from './screens/CardsScreen'
import ProfileScreen from './screens/ProfileScreen'
import NotificationsScreen from './screens/NotificationsScreen'
import GoalsScreen from './screens/GoalsScreen'
import LockScreen from './screens/LockScreen'
import BottomTabBar from './BottomTabBar'

const SCREEN_COMPONENTS = {
  [SCREENS.LOCK]:          LockScreen,
  [SCREENS.HOME]:          HomeScreen,
  [SCREENS.SERVICES]:      ServicesScreen,
  [SCREENS.PAY_FORM]:      PayFormScreen,
  [SCREENS.PROCESSING]:    ProcessingScreen,
  [SCREENS.SUCCESS]:       SuccessScreen,
  [SCREENS.GUARANTEED]:    GuaranteedScreen,
  [SCREENS.HISTORY]:       HistoryScreen,
  [SCREENS.TRANSFER]:      TransferScreen,
  [SCREENS.CARDS]:         CardsScreen,
  [SCREENS.PROFILE]:       ProfileScreen,
  [SCREENS.NOTIFICATIONS]: NotificationsScreen,
  [SCREENS.GOALS]:         GoalsScreen,
}

const TAB_SCREENS = [
  SCREENS.HOME, SCREENS.SERVICES, SCREENS.HISTORY, SCREENS.CARDS, SCREENS.PROFILE,
]

export default function PhoneMockup({ state, dispatch, serverStatus }) {
  const CurrentScreen = SCREEN_COMPONENTS[state.screen] || HomeScreen
  const isLock = state.screen === SCREENS.LOCK
  const showTabs = TAB_SCREENS.includes(state.screen)
  const unread = state.notifications.filter(n => !n.read).length

  return (
    <div className="phone-shell">
      <div className="phone-screen">
        {/* Status bar (hidden on lock) */}
        {!isLock && (
          <div className="status-bar">
            <span>
              {new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit', hour12: false })}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ServerDot status={serverStatus} />
              <span>BO · 4G</span>
              <BatteryIcon />
            </span>
          </div>
        )}

        {/* Screen content */}
        <div style={{
          flex: 1,
          height: isLock ? '100%' : 'calc(100% - 32px)',
          display: 'flex', flexDirection: 'column',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <CurrentScreen state={state} dispatch={dispatch} serverStatus={serverStatus} />
          </div>
          {showTabs && (
            <BottomTabBar currentTab={state.currentTab} dispatch={dispatch} unreadCount={unread} />
          )}
        </div>
      </div>
    </div>
  )
}

function ServerDot({ status }) {
  const color = status === 'online' ? '#2D9E50' : status === 'down' ? '#A32D2D' : '#BA7517'
  return (
    <span style={{
      display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: color,
      boxShadow: `0 0 4px ${color}`, flexShrink: 0,
    }} />
  )
}

function BatteryIcon() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
      <span style={{ fontSize: 9, fontFamily: 'IBM Plex Mono' }}>87%</span>
      <span style={{
        display: 'inline-block', width: 18, height: 9, border: '1px solid rgba(255,255,255,0.5)',
        borderRadius: 2, position: 'relative', padding: 1,
      }}>
        <span style={{
          display: 'block', height: '100%', width: '85%', background: 'white', borderRadius: 1,
        }} />
      </span>
    </span>
  )
}