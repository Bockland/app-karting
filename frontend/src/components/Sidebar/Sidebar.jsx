import { useNavigate, useLocation } from 'react-router-dom';
import { sidebarStyles, getNavItemStyle, getIconStyle } from './Sidebar.styles';

const NAV_ITEMS = [
  { label: 'Inicio', path: '/', icon: 'bi-house-fill', color: 'var(--color-home)' },
  { label: 'Pilotos', path: '/pilots', icon: 'bi-person-fill', color: 'var(--color-pilots)' },
  { label: 'Equipos', path: '/teams', icon: 'bi-people-fill', color: 'var(--color-teams)' },
  { label: 'Carreras', path: '/races', icon: 'bi-flag-fill', color: 'var(--color-races)' },
  { label: 'Puntaje', path: '/score-configs', icon: 'bi-trophy-fill', color: 'var(--color-score)' },
  { label: 'Usuarios', path: '/users', icon: 'bi-shield-lock-fill', color: 'var(--color-users)' },
];

export const Sidebar = ({ collapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const getActiveColor = () => {
    const active = NAV_ITEMS.find((item) => isActive(item.path));
    return active?.color || 'var(--color-home)';
  };

  return (
    <div style={{
      ...sidebarStyles.sidebar,
      width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
    }}>
      <div style={sidebarStyles.header}>
        <i className="bi bi-speedometer2" style={{ ...sidebarStyles.logoIcon, color: getActiveColor() }} />
        {!collapsed && (
          <span style={sidebarStyles.logoText}>KARTING</span>
        )}
      </div>

      <div style={sidebarStyles.divider} />

      <nav style={sidebarStyles.nav}>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={getNavItemStyle(active, item.color, collapsed)}
              title={collapsed ? item.label : undefined}
            >
              <i
                className={`bi ${item.icon}`}
                style={getIconStyle(active, item.color)}
              />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div style={sidebarStyles.footer}>
        <div style={sidebarStyles.divider} />
        <button
          onClick={onToggle}
          style={sidebarStyles.toggleBtn}
          title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          <i className={`bi ${collapsed ? 'bi-chevron-double-right' : 'bi-chevron-double-left'}`} />
          {!collapsed && <span>Colapsar</span>}
        </button>
      </div>
    </div>
  );
};
