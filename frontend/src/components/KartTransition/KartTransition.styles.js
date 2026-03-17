export const kartTransitionStyles = {
  container: {
    position: 'relative',
    width: '100%',
    minHeight: '100%',
  },
  kartWrapper: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 9999,
    pointerEvents: 'none',
  },
  kartSvg: {
    width: '180px',
    height: '65px',
    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))',
  },
};
