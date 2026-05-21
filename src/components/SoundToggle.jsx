import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundToggle({ enabled, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.06 }}
      className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 no-select"
      style={{
        background: enabled
          ? 'linear-gradient(135deg, rgba(99,102,241,0.25) 0%, rgba(139,92,246,0.25) 100%)'
          : 'rgba(255,255,255,0.05)',
        borderColor: enabled ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.1)',
        color: enabled ? '#a5b4fc' : '#6b7280',
        boxShadow: enabled ? '0 0 16px rgba(99,102,241,0.2)' : 'none',
      }}
    >
      <motion.div
        key={enabled ? 'on' : 'off'}
        initial={{ rotate: -20, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </motion.div>
      {enabled ? 'Sound On' : 'Sound Off'}
    </motion.button>
  );
}
