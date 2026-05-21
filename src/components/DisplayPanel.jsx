import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

function formatValue(n) {
  if (n === 0) return '0';
  // Detect max decimal places needed
  const str = n.toString();
  const dotIdx = str.indexOf('.');
  const decimals = dotIdx >= 0 ? str.length - dotIdx - 1 : 0;
  if (decimals === 0) return n.toLocaleString('en-IN');
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: 6,
  });
}

export default function DisplayPanel({ value }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col items-center gap-2 mb-6">
      <div
        className="relative px-10 py-4 rounded-2xl border border-white/10 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(15,20,50,0.95) 0%, rgba(8,12,35,0.98) 100%)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px rgba(99,102,241,0.15)',
          minWidth: 260,
        }}
      >
        {/* Glassmorphism shimmer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 60%)' }}
        />

        {/* Header row */}
        <div className="flex items-center justify-between mb-1 gap-4">
          <div className="text-xs font-semibold tracking-[0.2em] text-indigo-400 uppercase">
            Current Value
          </div>
          <motion.button
            onClick={() => setVisible(v => !v)}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="flex items-center gap-1 text-xs font-semibold rounded-lg px-2 py-1 border transition-all"
            style={{
              borderColor: visible ? 'rgba(167,139,250,0.4)' : 'rgba(255,255,255,0.12)',
              background: visible ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.04)',
              color: visible ? '#a78bfa' : '#6b7280',
            }}
          >
            {visible ? <Eye size={12} /> : <EyeOff size={12} />}
            {visible ? 'Hide' : 'Show'}
          </motion.button>
        </div>

        {/* Value display */}
        <div className="relative" style={{ minHeight: '3.6rem' }}>
          <AnimatePresence mode="popLayout">
            {visible ? (
              <motion.div
                key={`val-${value}`}
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className="text-center font-bold tracking-tight"
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                  lineHeight: 1.15,
                  background: 'linear-gradient(135deg, #a5b4fc 0%, #818cf8 40%, #c4b5fd 80%, #f0abfc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 12px rgba(165,180,252,0.5))',
                }}
              >
                {formatValue(value)}
              </motion.div>
            ) : (
              <motion.div
                key="hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center"
                style={{ minHeight: '3.6rem' }}
              >
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="rounded-full"
                      style={{ width: 8, height: 8, background: 'rgba(139,92,246,0.35)' }}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.4, delay: i * 0.15, repeat: Infinity }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* LED dots */}
        <div className="flex justify-center gap-1 mt-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full"
              style={{
                background: visible && value !== 0
                  ? `hsl(${240 + i * 15}, 80%, 65%)`
                  : 'rgba(255,255,255,0.1)',
                boxShadow: visible && value !== 0
                  ? `0 0 4px hsl(${240 + i * 15}, 80%, 65%)`
                  : 'none',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
