import { useState, useCallback, useRef, useEffect } from 'react';

function createBeadClickSound() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();

  function playClick(freq = 800, duration = 0.06, gain = 0.18) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const biquad = ctx.createBiquadFilter();

    biquad.type = 'bandpass';
    biquad.frequency.value = freq;
    biquad.Q.value = 2;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + duration);

    gainNode.gain.setValueAtTime(gain, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(biquad);
    biquad.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  }

  function playReset() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => playClick(600 - i * 60, 0.05, 0.10), i * 40);
    }
  }

  return { playClick, playReset, ctx };
}

export function useSound() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem('abacus-sound') !== 'false'; }
    catch { return true; }
  });
  const soundRef = useRef(null);

  const getSound = useCallback(() => {
    if (!soundRef.current) {
      try { soundRef.current = createBeadClickSound(); }
      catch { return null; }
    }
    return soundRef.current;
  }, []);

  const playBead = useCallback(() => {
    if (!enabled) return;
    const s = getSound();
    if (s) s.playClick(900 + Math.random() * 200, 0.07, 0.15);
  }, [enabled, getSound]);

  const playReset = useCallback(() => {
    if (!enabled) return;
    const s = getSound();
    if (s) s.playReset();
  }, [enabled, getSound]);

  const toggle = useCallback(() => {
    setEnabled(v => {
      const next = !v;
      try { localStorage.setItem('abacus-sound', String(next)); } catch {}
      return next;
    });
  }, []);

  return { enabled, toggle, playBead, playReset };
}
