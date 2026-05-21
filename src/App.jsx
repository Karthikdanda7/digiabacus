import { useCallback } from 'react';
import { useSoroban } from './hooks/useSoroban';
import { useSound } from './hooks/useSound';
import AppLayout from './components/AppLayout';
import AbacusFrame from './components/AbacusFrame';
import DisplayPanel from './components/DisplayPanel';
import ControlPanel from './components/ControlPanel';

function App() {
  const { rods, value, toggleUpper, toggleLower, reset } = useSoroban();
  const { enabled: soundEnabled, toggle: toggleSound, playBead, playReset } = useSound();

  const handleUpperClick = useCallback((rodIndex) => {
    toggleUpper(rodIndex);
    playBead();
  }, [toggleUpper, playBead]);

  const handleLowerClick = useCallback((rodIndex, beadIndex) => {
    toggleLower(rodIndex, beadIndex);
    playBead();
  }, [toggleLower, playBead]);

  const handleReset = useCallback(() => {
    reset();
    playReset();
  }, [reset, playReset]);

  return (
    <AppLayout>
      <DisplayPanel value={value} />
      <div className="w-full overflow-x-auto pb-4">
        <div className="min-w-max mx-auto">
          <AbacusFrame
            rods={rods}
            onUpperClick={handleUpperClick}
            onLowerClick={handleLowerClick}
          />
        </div>
      </div>
      <ControlPanel
        soundEnabled={soundEnabled}
        onSoundToggle={toggleSound}
        onReset={handleReset}
      />
    </AppLayout>
  );
}

export default App;
