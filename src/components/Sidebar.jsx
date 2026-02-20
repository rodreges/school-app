import { NavLink } from 'react-router-dom'

const NAV = [
  { to: '/',         icon: '⬡', label: 'Tableau de bord' },
  { to: '/modules',  icon: '⊞', label: 'Modules' },
]
const ADMIN = [
  { to: '/students',  icon: '🎓', label: 'Élèves',        badge: 3 },
  { to: '/teachers',  icon: '👩‍🏫', label: 'Enseignants' },
  { to: '/classes',   icon: '📚', label: 'Classes' },
  { to: '/grades',    icon: '📊', label: 'Notes' },
]
const SERVICES = [
  { to: '/finance',   icon: '💰', label: 'Finance' },
  { to: '/transport', icon: '🚌', label: 'Transport' },
  { to: '/comms',     icon: '📬', label: 'Communication', badge: 5 },
]

function NavItem({ to, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
    >
      <span className="nav-icon">{icon}</span>
      {label}
      {badge && <span className="notif-badge">{badge}</span>}
    </NavLink>
  )
}

export default function Sidebar({ user, onLogout }) {
  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🏫</div>
        <div className="brand-name">École Al-Nour</div>
        <div className="brand-sub">Gestion Scolaire</div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(item => <NavItem key={item.to} {...item} />)}

        <div className="nav-section-label">Administration</div>
        {ADMIN.map(item => <NavItem key={item.to} {...item} />)}

        <div className="nav-section-label">Finance & Services</div>
        {SERVICES.map(item => <NavItem key={item.to} {...item} />)}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card" style={{ marginBottom: 8 }}>
          <div className="user-avatar">{user?.avatar || 'U'}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="user-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name || 'Utilisateur'}
            </div>
            <div className="user-role">{user?.role || ''}</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          style={{
            width: '100%', padding: '8px 12px', border: '1px solid var(--border)',
            borderRadius: 8, background: 'transparent', color: 'var(--muted)',
            fontSize: 13, fontWeight: 500, cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', transition: 'all 0.18s',
            display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center',
          }}
          onMouseEnter={e => { e.target.style.background = 'rgba(248,113,113,0.08)'; e.target.style.borderColor = '#f87171'; e.target.style.color = '#f87171'; }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--muted)'; }}
        >
          🚪 Se déconnecter
        </button>
      </div>
    </div>
  )
}
