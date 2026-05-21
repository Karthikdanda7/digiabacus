import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function Particles() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.4 + 0.1,
      hue: Math.floor(Math.random() * 80) + 220,
    }));

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${p.alpha})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
      });
      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

export default function AppLayout({ children }) {
  return (
    <div
      className="relative min-h-screen w-full flex flex-col items-center justify-start"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #0f1535 0%, #080b1a 55%, #040610 100%)',
      }}
    >
      <Particles />

      {/* Ambient glow blobs */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: '-10%',
          left: '20%',
          width: 500,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: '5%',
          right: '15%',
          width: 400,
          height: 350,
          background: 'radial-gradient(ellipse, rgba(168,85,247,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full flex flex-col items-center px-4 py-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-1">
            <div
              className="w-8 h-1 rounded-full"
              style={{ background: 'linear-gradient(90deg, transparent, #818cf8)' }}
            />
            <span
              className="text-xs font-bold tracking-[0.3em] uppercase"
              style={{ color: '#818cf8' }}
            >
              Digital
            </span>
            <div
              className="w-8 h-1 rounded-full"
              style={{ background: 'linear-gradient(90deg, #818cf8, transparent)' }}
            />
          </div>
          <h1
            className="font-black tracking-tight leading-none"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              background: 'linear-gradient(135deg, #e2e8f0 0%, #a5b4fc 40%, #818cf8 70%, #c4b5fd 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px rgba(165,180,252,0.3))',
            }}
          >
            Soroban Abacus
          </h1>
          <p
            className="mt-1 text-sm font-medium tracking-wider"
            style={{ color: 'rgba(160,174,192,0.6)' }}
          >
            Japanese counting instrument • 13 columns
          </p>
        </motion.div>

        {children}
      </div>
    </div>
  );
}
