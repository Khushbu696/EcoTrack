import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Sidebar.css'

/* Navigation items for the dashboard sidebar */
const navItems = [
  { path: '/dashboard',   icon: '🏠', label: 'Dashboard' },
  { path: '/goals',       icon: '🎯', label: 'My Goals' },
  { path: '/challenges',  icon: '🏆', label: 'Challenges' },
  { path: '/analytics',   icon: '📊', label: 'Analytics' },
  { path: '/community',   icon: '🌍', label: 'Community' },
  { path: '/profile',     icon: '👤', label: 'Profile' },
]

function Sidebar() {
  const { state, logout } = useApp()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const user = state.user

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle sidebar"
        id="sidebar-toggle-btn"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
          role="presentation"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Dashboard sidebar"
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <span className="logo-icon">🌿</span>
          {!collapsed && (
            <span className="logo-text">
              Eco<span>Track</span>
            </span>
          )}
        </div>

        {/* User Info */}
        {!collapsed && user && (
          <div className="sidebar-user">
            <div className="sidebar-avatar">{user.avatar}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.name}</div>
              <div className="sidebar-user-level">{user.level}</div>
            </div>
          </div>
        )}

        {/* Points badge */}
        {!collapsed && user && (
          <div className="sidebar-points">
            <span>⚡</span>
            <span>{user.points?.toLocaleString()} pts</span>
          </div>
        )}

        <hr className="sidebar-divider" />

        {/* Navigation */}
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : ''}
                >
                  <span className="sidebar-link-icon">{item.icon}</span>
                  {!collapsed && (
                    <span className="sidebar-link-label">{item.label}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Actions */}
        <div className="sidebar-bottom">
          {/* Collapse toggle — desktop only */}
          <button
            className="sidebar-collapse-btn"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            id="sidebar-collapse-btn"
          >
            {collapsed ? '→' : '←'}
          </button>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
            title="Logout"
            id="sidebar-logout-btn"
          >
            <span>🚪</span>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
