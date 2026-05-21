import SoundToggle from './SoundToggle';
import ResetButton from './ResetButton';

export default function ControlPanel({ soundEnabled, onSoundToggle, onReset }) {
  return (
    <div className="flex items-center justify-center gap-3 mt-5">
      <SoundToggle enabled={soundEnabled} onToggle={onSoundToggle} />
      <ResetButton onReset={onReset} />
    </div>
  );
}
