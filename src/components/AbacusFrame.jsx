import { motion } from 'framer-motion';
import Rod from './Rod';

// Must match Rod.jsx constants
const UPPER_H = 90;
const DIVIDER_H = 12;
const LOWER_H = 168;
const ROD_H = UPPER_H + DIVIDER_H + LOWER_H;

const FRAME_PADDING_X = 24;
const FRAME_PADDING_Y = 20;
const ROD_GAP = 8;

export default function AbacusFrame({ rods, onUpperClick, onLowerClick }) {
  const numRods = rods.length;

  return (
    <div className="flex justify-center w-full px-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 }}
        className="relative overflow-visible"
        style={{
          borderRadius: 20,
          padding: `${FRAME_PADDING_Y}px ${FRAME_PADDING_X}px`,
          background: 'linear-gradient(145deg, #1e2040 0%, #141628 40%, #0d0f1e 100%)',
          boxShadow: [
            '0 30px 80px rgba(0,0,0,0.8)',
            '0 10px 30px rgba(0,0,0,0.6)',
            'inset 0 2px 0 rgba(255,255,255,0.08)',
            'inset 0 -2px 0 rgba(0,0,0,0.4)',
            '0 0 0 1px rgba(255,255,255,0.06)',
          ].join(', '),
        }}
      >
        {/* Frame top rail */}
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            height: FRAME_PADDING_Y + 8,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.07) 0%, transparent 100%)',
            borderRadius: '20px 20px 0 0',
          }}
        />

        {/* Frame bottom rail */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: FRAME_PADDING_Y + 8,
            background: 'linear-gradient(0deg, rgba(0,0,0,0.3) 0%, transparent 100%)',
            borderRadius: '0 0 20px 20px',
          }}
        />

        {/* Center horizontal beam / divider bar */}
        <div
          className="absolute left-0 right-0 z-10 pointer-events-none"
          style={{
            top: FRAME_PADDING_Y + UPPER_H,
            height: DIVIDER_H,
          }}
        >
          {/* Back dark shadow */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, #0a0c1a 0%, #0d1025 50%, #12152e 100%)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.9), 0 -2px 8px rgba(0,0,0,0.6)',
            }}
          />
          {/* Top highlight line */}
          <div
            className="absolute top-0 left-0 right-0"
            style={{
              height: 2,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), rgba(255,255,255,0.35), rgba(255,255,255,0.2), transparent)',
            }}
          />
          {/* Bottom shadow line */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: 2,
              background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.6), rgba(0,0,0,0.8), rgba(0,0,0,0.6), transparent)',
            }}
          />
          {/* Glossy mid stripe */}
          <div
            className="absolute left-0 right-0"
            style={{
              top: 3,
              height: 3,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), rgba(255,255,255,0.15), rgba(255,255,255,0.08), transparent)',
            }}
          />
        </div>

        {/* Rods row */}
        <div
          className="relative flex items-start no-select"
          style={{ gap: ROD_GAP, height: ROD_H + 24 }}
        >
          {rods.map((rodState, i) => (
            <Rod
              key={i}
              rodIndex={i}
              rodState={rodState}
              totalRods={numRods}
              onUpperClick={() => onUpperClick(i)}
              onLowerClick={(beadIndex) => onLowerClick(i, beadIndex)}
            />
          ))}
        </div>

        {/* Corner screws */}
        {[
          { top: 10, left: 10 },
          { top: 10, right: 10 },
          { bottom: 10, left: 10 },
          { bottom: 10, right: 10 },
        ].map((pos, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              ...pos,
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #718096, #2d3748)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15)',
            }}
          >
            {/* Screw slot */}
            <div
              className="absolute"
              style={{
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%) rotate(45deg)',
                width: '60%', height: 1,
                background: 'rgba(0,0,0,0.6)',
              }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
