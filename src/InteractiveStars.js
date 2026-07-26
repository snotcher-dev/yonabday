import React, { useState, useMemo } from 'react';
import { reasons } from './reasons';

const InteractiveStars = ({ onPortalClick }) => {
  const [collected, setCollected] = useState(new Set());
  const [clickedSequence, setClickedSequence] = useState([]);
  const [popups, setPopups] = useState([]);

  const isPortalActive = (collected.size / reasons.length) >= 0.8;

  // Generate fixed positions for stars
  const starData = useMemo(() => {
    return reasons.map((reason, index) => {
      // Keep stars away from absolute edges (10% to 90%)
      const left = 10 + Math.random() * 80;
      const top = 15 + Math.random() * 70; // Keep away from top/bottom UI
      return { id: index, reason, left, top };
    });
  }, []);

  const handleStarClick = (star) => {
    if (collected.has(star.id)) return;

    // Mark as collected
    setCollected((prev) => {
      const next = new Set(prev);
      next.add(star.id);
      return next;
    });

    setClickedSequence((prev) => [...prev, star]);

    // Add popup
    const popupId = Date.now() + Math.random();
    setPopups((prev) => [...prev, { id: popupId, text: star.reason, left: star.left, top: star.top }]);

    // Remove popup after animation
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== popupId));
    }, 2500);
  };

  return (
    <div className="absolute inset-0 z-10">
      {/* Counter */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 text-white font-light tracking-wider z-50 pointer-events-none">
        Collected: <span className="font-bold text-cyan-300">{collected.size}</span> / {reasons.length}
      </div>

      {/* Pearl Portal */}
      {isPortalActive && (
        <div
          onClick={() => { if(onPortalClick) onPortalClick(); }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full cursor-pointer z-50 flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #a5f3fc 40%, #06b6d4 100%)',
            boxShadow: '0 0 30px 10px rgba(165, 243, 252, 0.4), inset -10px -10px 20px rgba(0,0,0,0.2)',
            animation: 'pulsePearl 3s ease-in-out infinite, fadeInPortal 2s ease-out forwards',
          }}
        />
      )}

      {/* Constellation SVG Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {clickedSequence.map((star, i) => {
          if (i === 0) return null;
          const prevStar = clickedSequence[i - 1];
          return (
            <line
              key={`line-${prevStar.id}-${star.id}`}
              x1={`${prevStar.left}%`}
              y1={`${prevStar.top}%`}
              x2={`${star.left}%`}
              y2={`${star.top}%`}
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="1.5"
              pathLength="1"
              strokeDasharray="1"
              style={{
                animation: 'drawLine 1.5s ease-out forwards',
              }}
            />
          );
        })}
      </svg>

      {/* Interactive Stars */}
      {starData.map((star) => {
        const isCollected = collected.has(star.id);
        
        return (
          <div
            key={star.id}
            onClick={() => handleStarClick(star)}
            className={`absolute rounded-full cursor-pointer transition-all duration-500 hover:scale-150 z-10 ${
              isCollected 
                ? 'w-4 h-4 bg-cyan-200 shadow-[0_0_15px_rgba(165,243,252,0.8)]' 
                : 'w-2 h-2 bg-blue-200/60 shadow-[0_0_5px_rgba(255,255,255,0.4)] animate-pulse hover:bg-white'
            }`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        );
      })}

      {/* Popups */}
      {popups.map((popup) => (
        <div
          key={popup.id}
          className="absolute text-cyan-100 font-medium text-lg whitespace-nowrap pointer-events-none drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] z-40"
          style={{
            left: `${popup.left}%`,
            top: `${popup.top - 2}%`,
            transform: 'translate(-50%, -100%)',
            animation: 'floatUpAndFade 2.5s ease-out forwards',
          }}
        >
          {popup.text}
        </div>
      ))}

      {/* Custom Keyframes */}
      <style>{`
        @keyframes floatUpAndFade {
          0% {
            opacity: 0;
            transform: translate(-50%, -10px) scale(0.8);
          }
          15% {
            opacity: 1;
            transform: translate(-50%, -20px) scale(1.1);
          }
          30% {
            transform: translate(-50%, -30px) scale(1);
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -60px) scale(0.9);
          }
        }
        @keyframes drawLine {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes fadeInPortal {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes pulsePearl {
          0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 30px 10px rgba(165, 243, 252, 0.4), inset -10px -10px 20px rgba(0,0,0,0.2); }
          50% { transform: translate(-50%, -50%) scale(1.05); box-shadow: 0 0 45px 15px rgba(165, 243, 252, 0.6), inset -10px -10px 20px rgba(0,0,0,0.2); }
        }
      `}</style>
    </div>
  );
};

export default InteractiveStars;
