import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export default function ResetButton({ onReset }) {
  return (
    <motion.button
      onClick={onReset}
      whileTap={{ scale: 0.92, rotate: -15 }}
      whileHover={{ scale: 1.06 }}
      className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 no-select"
      style={{
        background: 'linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(220,38,38,0.2) 100%)',
        borderColor: 'rgba(239,68,68,0.4)',
        color: '#fca5a5',
        boxShadow: '0 0 16px rgba(239,68,68,0.15)',
      }}
    >
      <RotateCcw size={16} />
      Reset
    </motion.button>
  );
}
