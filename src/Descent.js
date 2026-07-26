import React, { useState, useEffect } from 'react';

const Descent = ({ onComplete }) => {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    // Generate bubbles
    const newBubbles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * 20 + 10, // 10px to 30px
      left: Math.random() * 100,
      duration: Math.random() * 1.5 + 1.5, // 1.5s to 3s
      delay: Math.random() * 0.5,
      direction: Math.random() > 0.5 ? 'riseUpRight' : 'riseUpLeft'
    }));
    setBubbles(newBubbles);

    // Transition duration matches animation roughly
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="absolute inset-0 z-50 overflow-hidden flex items-center justify-center pointer-events-none">
      {/* Background color shift and ripple overlay */}
      <div 
        className="absolute inset-0 z-0 bg-gradient-to-b from-slate-900 to-black" 
        style={{
          animation: 'descentBgAnim 2.5s ease-in-out forwards',
        }}
      />
      
      {/* Ripple effect using a scaling radial gradient */}
      <div 
        className="absolute inset-0 z-0 opacity-50"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(6, 182, 212, 0.5) 50%, transparent 100%)',
          animation: 'ripple 2.5s ease-out forwards',
        }}
      />

      {/* Bubbles */}
      <div className="absolute inset-0 z-10">
        {bubbles.map(bubble => (
          <div
            key={bubble.id}
            className="absolute rounded-full border border-cyan-300/60 bg-cyan-100/20 shadow-[0_0_10px_rgba(103,232,249,0.5)]"
            style={{
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              left: `${bubble.left}%`,
              bottom: '-5%',
              animation: `${bubble.direction} ${bubble.duration}s ease-in ${bubble.delay}s forwards`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes descentBgAnim {
          0% { background: linear-gradient(to bottom, #0f172a, #000000); opacity: 0; }
          10% { opacity: 1; }
          100% { background: linear-gradient(to bottom, #083344, #0f766e); opacity: 1; }
        }
        @keyframes ripple {
          0% { transform: scale(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: scale(4); opacity: 0; }
        }
        @keyframes riseUpRight {
          0% { bottom: -5%; opacity: 0; transform: translateX(0) scale(1); }
          20% { opacity: 1; }
          100% { bottom: 120%; opacity: 0; transform: translateX(40px) scale(1.5); }
        }
        @keyframes riseUpLeft {
          0% { bottom: -5%; opacity: 0; transform: translateX(0) scale(1); }
          20% { opacity: 1; }
          100% { bottom: 120%; opacity: 0; transform: translateX(-40px) scale(1.5); }
        }
      `}</style>
    </div>
  );
};

export default Descent;
