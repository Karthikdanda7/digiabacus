import { useMemo } from 'react';
import UpperBead from './UpperBead';
import LowerBead from './LowerBead';
import { ONES_ROD_INDEX } from '../hooks/useSoroban';

const BEAD_COLORS = [
  { base: '#e53e3e', light: '#fc8181', dark: '#9b2c2c', glow: '#fc8181' }, // Red
  { base: '#276749', light: '#68d391', dark: '#1c4532', glow: '#68d391' }, // Green
  { base: '#d69e2e', light: '#faf089', dark: '#975a16', glow: '#faf089' }, // Yellow
  { base: '#c05621', light: '#fbd38d', dark: '#7b341e', glow: '#fbd38d' }, // Orange
  { base: '#2b6cb0', light: '#90cdf4', dark: '#1a365d', glow: '#90cdf4' }, // Blue
  { base: '#e2e8f0', light: '#ffffff', dark: '#a0aec0', glow: '#e2e8f0' }, // White
  { base: '#b83280', light: '#f687b3', dark: '#702459', glow: '#f687b3' }, // Pink
];

const UPPER_H = 90;
const LOWER_H = 168;
const DIVIDER_H = 12;
const ROD_H = UPPER_H + DIVIDER_H + LOWER_H;

// exp = ONES_ROD_INDEX - rodIndex
// positive → integer place values to the left
// negative → decimal place values to the right
function getPlaceLabel(exp) {
  const posLabels = { 0: '1', 1: '10', 2: '100', 3: '1K', 4: '10K', 5: '100K', 6: '1M' };
  const negLabels = { '-1': '0.1', '-2': '0.01', '-3': '0.001', '-4': '0.0001', '-5': '0.00001', '-6': '0.000001' };
  return posLabels[exp] ?? negLabels[String(exp)] ?? `10^${exp}`;
}

export default function Rod({ rodIndex, rodState, onUpperClick, onLowerClick }) {
  const colorIndex = rodIndex % BEAD_COLORS.length;
  const color = BEAD_COLORS[colorIndex];
  const isOnesCol = rodIndex === ONES_ROD_INDEX;

  const exp = ONES_ROD_INDEX - rodIndex;
  const placeLabel = useMemo(() => getPlaceLabel(exp), [exp]);

  // Decimal dot separator: show between ones column and the first decimal column
  const isDecimalBoundary = rodIndex === ONES_ROD_INDEX;

  return (
    <div className="flex flex-col items-center relative" style={{ width: 44 }}>
      {/* Ones column highlight glow */}
      {isOnesCol && (
        <div
          className="absolute inset-0 pointer-events-none rounded-lg"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(184,50,128,0.08) 0%, transparent 70%)',
            zIndex: 0,
          }}
        />
      )}

      <div className="relative flex flex-col items-center" style={{ height: ROD_H, width: 44 }}>
        {/* Metallic spindle */}
        <div
          className="absolute"
          style={{
            left: '50%',
            transform: 'translateX(-50%)',
            top: 0,
            width: 6,
            height: ROD_H,
            background: 'linear-gradient(90deg, #2d3748 0%, #718096 30%, #e2e8f0 50%, #718096 70%, #2d3748 100%)',
            borderRadius: 3,
            boxShadow: '0 0 6px rgba(0,0,0,0.8), inset 0 0 2px rgba(255,255,255,0.2)',
          }}
        />

        {/* UPPER SECTION */}
        <div className="relative w-full" style={{ height: UPPER_H }}>
          <UpperBead active={rodState.upper} color={color} onClick={onUpperClick} />
        </div>

        {/* Spacer matching center beam */}
        <div style={{ height: DIVIDER_H }} />

        {/* LOWER SECTION */}
        <div className="relative w-full" style={{ height: LOWER_H }}>
          {rodState.lower.map((active, beadIndex) => (
            <LowerBead
              key={beadIndex}
              active={active}
              beadIndex={beadIndex}
              color={color}
              onClick={() => onLowerClick(beadIndex)}
            />
          ))}
        </div>
      </div>

      {/* Decimal point dot — shown between ones rod and the one to its right */}
      {isDecimalBoundary && (
        <div
          className="absolute"
          style={{
            right: -6,
            bottom: 18,
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#f687b3',
            boxShadow: '0 0 8px #f687b3, 0 0 16px rgba(246,135,179,0.5)',
            zIndex: 30,
          }}
        />
      )}

      {/* Place value label */}
      <div
        className="mt-2 text-center font-mono"
        style={{
          fontSize: 9,
          color: isOnesCol ? '#f687b3' : exp < 0 ? 'rgba(246,135,179,0.45)' : 'rgba(160,174,192,0.55)',
          letterSpacing: '0.04em',
          minHeight: 12,
          fontWeight: isOnesCol ? 700 : 400,
          textShadow: isOnesCol ? '0 0 8px rgba(246,135,179,0.6)' : 'none',
        }}
      >
        {placeLabel}
      </div>
    </div>
  );
}
