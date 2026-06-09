import { SCREENS } from '../hooks/usePaymentFlow'

const TABS = [
  { id: 'home',     label: 'Inicio',     icon: '🏠' },
  { id: 'services', label: 'Pagar',      icon: '📄' },
  { id: 'history',  label: 'Historial',  icon: '📋' },
  { id: 'cards',    label: 'Tarjetas',   icon: '💳' },
  { id: 'profile',  label: 'Perfil',     icon: '👤' },
]

export default function BottomTabBar({ currentTab, dispatch, unreadCount }) {
  return (
    <div className="bottom-tabbar">
      {TABS.map(tab => {
        const isActive = currentTab === tab.id
        return (
          <button
            key={tab.id}
            className={`bottom-tab ${isActive ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
          >
            <span className="bottom-tab-icon" style={{ position: 'relative' }}>
              {tab.icon}
              {tab.id === 'profile' && unreadCount > 0 && (
                <span className="tab-badge">{unreadCount}</span>
              )}
            </span>
            <span className="bottom-tab-label">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export { TABS, SCREENS }
