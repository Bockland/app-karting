import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Button from 'react-bootstrap/Button';
import { Sidebar } from '@/components/Sidebar/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { layoutStyles } from './MainLayout.styles';

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < breakpoint);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, [breakpoint]);
  return isMobile;
};

export const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isMobile = useIsMobile();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarMargin = isMobile ? 0 : (collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)');

  return (
    <div style={layoutStyles.root}>
      {!isMobile && (
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      )}

      {isMobile && (
        <>
          <Navbar fixed="top" style={layoutStyles.mobileNav}>
            <div className="d-flex align-items-center w-100 px-3">
              <Button variant="link" className="text-light p-0 me-3" onClick={() => setMobileOpen(true)}>
                <i className="bi bi-list fs-4" />
              </Button>
              <i className="bi bi-speedometer2 me-2" style={{ color: 'var(--accent-red)' }} />
              <span className="font-display fw-bold">KARTING</span>
            </div>
          </Navbar>

          <Offcanvas
            show={mobileOpen}
            onHide={() => setMobileOpen(false)}
            placement="start"
            style={layoutStyles.offcanvas}
          >
            <Offcanvas.Header closeButton closeVariant="white">
              <Offcanvas.Title className="font-display fw-bold">
                <i className="bi bi-speedometer2 me-2" style={{ color: 'var(--accent-red)' }} />
                KARTING
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body className="p-0" onClick={() => setMobileOpen(false)}>
              <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} />
            </Offcanvas.Body>
          </Offcanvas>
        </>
      )}

      <main style={{
        ...layoutStyles.content,
        marginLeft: sidebarMargin,
        paddingTop: isMobile ? '4.5rem' : '1rem',
      }}>
        <div className="d-flex justify-content-end align-items-center mb-3 gap-2" style={layoutStyles.topBar}>
          <span style={layoutStyles.userName}>
            <i className="bi bi-person-circle me-1" />
            {user?.name || user?.email}
          </span>
          <Button variant="outline-light" size="sm" onClick={handleLogout} className="d-flex align-items-center gap-1">
            <i className="bi bi-box-arrow-right" />
            <span className="d-none d-sm-inline">Salir</span>
          </Button>
        </div>
        {children}
      </main>
    </div>
  );
};
