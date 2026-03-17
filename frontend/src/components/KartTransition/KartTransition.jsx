import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { kartTransitionStyles } from './KartTransition.styles';

const SmokeParticle = ({ delay, y, size, duration }) => (
  <motion.circle
    cx="0"
    cy={y}
    r={size}
    fill="#aaa"
    initial={{ opacity: 0.7, cx: 0, r: size }}
    animate={{ opacity: 0, cx: -60, r: size * 3 }}
    transition={{ duration, delay, ease: 'easeOut' }}
  />
);

const RacingKartSVG = () => (
  <svg viewBox="-80 -10 250 80" style={kartTransitionStyles.kartSvg}>
    <g className="smoke">
      <SmokeParticle delay={0} y={35} size={4} duration={0.8} />
      <SmokeParticle delay={0.1} y={30} size={3} duration={0.7} />
      <SmokeParticle delay={0.15} y={38} size={5} duration={0.9} />
      <SmokeParticle delay={0.25} y={32} size={3.5} duration={0.75} />
      <SmokeParticle delay={0.3} y={40} size={4} duration={0.85} />
      <SmokeParticle delay={0.05} y={28} size={3} duration={0.65} />
      <SmokeParticle delay={0.2} y={36} size={4.5} duration={0.8} />
      <SmokeParticle delay={0.35} y={33} size={3} duration={0.7} />
    </g>

    <g transform="translate(30, 0)">
      <rect x="10" y="20" width="85" height="18" rx="3" fill="var(--accent-red)" />
      <polygon points="22,20 35,8 65,8 75,20" fill="#222" stroke="#444" strokeWidth="0.5" />
      <rect x="37" y="9" width="24" height="10" rx="1" fill="#88cfff" opacity="0.6" />
      <rect x="8" y="22" width="90" height="12" rx="2" fill="var(--accent-red)" />
      <rect x="5" y="26" width="6" height="8" rx="1" fill="#333" />

      <rect x="75" y="12" width="3" height="8" rx="0.5" fill="#555" />
      <rect x="76" y="8" width="10" height="6" rx="1" fill="var(--accent-red)" opacity="0.8" />

      <circle cx="28" cy="40" r="9" fill="#222" />
      <circle cx="28" cy="40" r="6.5" fill="#444" />
      <circle cx="28" cy="40" r="3" fill="#666" />
      <line x1="22" y1="40" x2="34" y2="40" stroke="#555" strokeWidth="0.8" />
      <line x1="28" y1="34" x2="28" y2="46" stroke="#555" strokeWidth="0.8" />

      <circle cx="82" cy="40" r="9" fill="#222" />
      <circle cx="82" cy="40" r="6.5" fill="#444" />
      <circle cx="82" cy="40" r="3" fill="#666" />
      <line x1="76" y1="40" x2="88" y2="40" stroke="#555" strokeWidth="0.8" />
      <line x1="82" y1="34" x2="82" y2="46" stroke="#555" strokeWidth="0.8" />

      <rect x="95" y="24" width="8" height="4" rx="1" fill="#ff3333" opacity="0.9" />
      <rect x="95" y="30" width="8" height="4" rx="1" fill="#ff3333" opacity="0.9" />

      <text x="35" y="33" fill="#fff" fontSize="7" fontFamily="var(--font-display)" fontWeight="800" letterSpacing="1">
        K1
      </text>
    </g>

    <g className="speed-lines" opacity="0.3">
      <motion.line x1="-10" y1="25" x2="-40" y2="25" stroke="#fff" strokeWidth="1.5"
        initial={{ x1: -10, x2: -10 }} animate={{ x1: -10, x2: -50 }}
        transition={{ duration: 0.4, repeat: Infinity, repeatType: 'loop' }} />
      <motion.line x1="-5" y1="32" x2="-30" y2="32" stroke="#fff" strokeWidth="1"
        initial={{ x1: -5, x2: -5 }} animate={{ x1: -5, x2: -40 }}
        transition={{ duration: 0.35, repeat: Infinity, repeatType: 'loop', delay: 0.1 }} />
      <motion.line x1="-8" y1="38" x2="-35" y2="38" stroke="#fff" strokeWidth="1.2"
        initial={{ x1: -8, x2: -8 }} animate={{ x1: -8, x2: -45 }}
        transition={{ duration: 0.45, repeat: Infinity, repeatType: 'loop', delay: 0.05 }} />
    </g>
  </svg>
);

export const KartTransition = ({ children }) => {
  const location = useLocation();
  const [showKart, setShowKart] = useState(false);

  return (
    <div style={kartTransitionStyles.container}>
      <AnimatePresence mode="wait" onExitComplete={() => setShowKart(false)}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          onAnimationStart={() => setShowKart(true)}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showKart && (
          <motion.div
            style={kartTransitionStyles.kartWrapper}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: 'calc(100vw)' }}
            transition={{
              opacity: { duration: 0.4 },
              scale: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
              x: { duration: 0.9, ease: 'easeIn' },
            }}
            onAnimationComplete={() => setShowKart(false)}
          >
            <RacingKartSVG />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
