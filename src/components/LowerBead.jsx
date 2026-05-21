import { motion } from 'framer-motion';

const BEAD_H = 32;
const SLOT = 38;   // vertical slot per bead
const LOWER_H = 168; // must match Rod.jsx

// beadIndex 0 = closest to center beam, 3 = farthest (bottom)
// Active = moved up (toward beam), inactive = resting at bottom
export default function LowerBead({ active, beadIndex, color, onClick }) {
  const { base: baseColor, light: lightColor, dark: darkColor, glow: glowColor } = color;

  // Active: stack from beam downward (beadIndex 0 = top slot, 3 = lowest slot)
  const activeY = beadIndex * SLOT;
  // Inactive: stack at the bottom of the lower section (beadIndex 3 = bottom, 0 just above)
  const inactiveY = LOWER_H - BEAD_H - (3 - beadIndex) * SLOT;

  return (
    // Wrapper handles horizontal centering — no transform conflict with Framer
    <div
      className="absolute"
      style={{
        left: 4,
        width: 36,
        top: 0,
        zIndex: active ? 10 - beadIndex : beadIndex,
      }}
    >
      <motion.div
        onClick={onClick}
        animate={{ y: active ? activeY : inactiveY }}
        initial={{ y: inactiveY }}
        transition={{ type: 'spring', stiffness: 480, damping: 26, mass: 0.8 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="cursor-pointer no-select"
        style={{ width: 36, height: BEAD_H }}
      >
        <div
          className="w-full h-full rounded-full relative overflow-hidden"
          style={{
            background: `radial-gradient(ellipse at 38% 32%, ${lightColor} 0%, ${baseColor} 45%, ${darkColor} 100%)`,
            boxShadow: active
              ? `0 3px 12px ${glowColor}88, 0 1px 3px rgba(0,0,0,0.5), inset 0 1px 0 ${lightColor}88, 0 0 18px ${glowColor}55`
              : `0 3px 8px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.4), inset 0 1px 0 ${lightColor}66`,
            transition: 'box-shadow 0.2s ease',
          }}
        >
          <div
            className="absolute rounded-full"
            style={{
              top: '8%', left: '18%',
              width: '55%', height: '32%',
              background: 'radial-gradient(ellipse, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 100%)',
              filter: 'blur(1px)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              bottom: '12%', right: '10%',
              width: '20%', height: '30%',
              background: 'rgba(255,255,255,0.12)',
              filter: 'blur(2px)',
            }}
          />
          {active && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow: `inset 0 0 8px ${glowColor}66`,
                border: `1px solid ${glowColor}44`,
              }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
