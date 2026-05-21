import { useState, useCallback } from 'react';

export const NUM_RODS = 13;
// Rod index of the pink bead (color cycle: Red=0,Green=1,Yellow=2,Orange=3,Blue=4,White=5,Pink=6)
// With 13 rods, rod index 6 is pink → ones unit (10^0)
export const ONES_ROD_INDEX = 6;

function createInitialState() {
  return Array.from({ length: NUM_RODS }, () => ({
    upper: false,
    lower: [false, false, false, false],
  }));
}

function calculateValue(rodsState) {
  let total = 0;
  rodsState.forEach((rod, i) => {
    const exp = ONES_ROD_INDEX - i;          // positive = left of ones, negative = decimals
    const placeValue = Math.pow(10, exp);
    const upperVal = rod.upper ? 5 : 0;
    const lowerVal = rod.lower.filter(Boolean).length;
    total += (upperVal + lowerVal) * placeValue;
  });
  // Round to 6 decimal places to remove floating-point noise
  return Math.round(total * 1e6) / 1e6;
}

export function useSoroban() {
  const [rods, setRods] = useState(createInitialState);

  const toggleUpper = useCallback((rodIndex) => {
    setRods(prev =>
      prev.map((r, i) => i !== rodIndex ? r : { ...r, upper: !r.upper })
    );
  }, []);

  const toggleLower = useCallback((rodIndex, beadIndex) => {
    setRods(prev =>
      prev.map((r, i) => {
        if (i !== rodIndex) return r;
        const newLower = [...r.lower];
        const currentlyActive = newLower[beadIndex];
        if (!currentlyActive) {
          for (let j = 0; j <= beadIndex; j++) newLower[j] = true;
        } else {
          for (let j = beadIndex; j < 4; j++) newLower[j] = false;
        }
        return { ...r, lower: newLower };
      })
    );
  }, []);

  const reset = useCallback(() => setRods(createInitialState()), []);

  const value = calculateValue(rods);

  return { rods, value, toggleUpper, toggleLower, reset };
}
