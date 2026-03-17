export const layoutStyles = {
  root: {
    display: 'flex',
    minHeight: '100vh',
  },
  content: {
    flexGrow: 1,
    padding: '1.5rem',
    paddingTop: '1rem',
    transition: 'margin-left var(--transition-speed) ease',
    minHeight: '100vh',
  },
  mobileNav: {
    backgroundColor: 'var(--bg-sidebar)',
    borderBottom: '1px solid var(--border-color)',
    height: '56px',
    zIndex: 999,
  },
  offcanvas: {
    backgroundColor: 'var(--bg-sidebar)',
    width: '240px',
    borderRight: '1px solid var(--border-color)',
  },
  topBar: {
    paddingTop: '0.25rem',
  },
  userName: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
  },
};
