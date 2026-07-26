import React, { useState, useEffect } from 'react';

const Surface = ({ targetDate, finalMessage }) => {
  const [timeLeft, setTimeLeft] = useState(targetDate - new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const isZero = timeLeft <= 0;

  // Calculate progress for background (over the last 1 hour)
  const oneHour = 3600000; // 1 hour in ms
  let progress = 1 - (Math.max(0, timeLeft) / oneHour);
  if (progress < 0) progress = 0;
  if (progress > 1) progress = 1;
  if (isZero) progress = 1;

  // Colors: Deep ocean to Surface daylight
  const r = Math.round(8 + (135 - 8) * progress);
  const g = Math.round(51 + (206 - 51) * progress);
  const b = Math.round(68 + (235 - 68) * progress);
  const bgColor = `rgb(${r}, ${g}, ${b})`;

  const formatTime = (ms) => {
    if (ms <= 0) return "00:00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden transition-colors duration-1000" 
      style={{ backgroundColor: bgColor }}
    >
      {!isZero ? (
        <div className="flex flex-col items-center z-10">
          <h2 className="text-2xl md:text-3xl text-white/80 font-light tracking-widest mb-8 uppercase text-center">
            Approaching the Surface
          </h2>
          <div 
            className="text-7xl md:text-[10rem] font-mono text-white animate-pulse" 
            style={{ textShadow: `0 0 ${30 + (progress * 50)}px rgba(255,255,255,0.9)` }}
          >
            {formatTime(timeLeft)}
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-sky-200 to-blue-50">
          {/* Whale Breaching (Reused asset, rotated and animated to look like a breach) */}
          <div className="absolute bottom-0 w-[150%] md:w-[100%] max-w-5xl opacity-80 z-0 origin-bottom" style={{ animation: 'breach 4s cubic-bezier(0.1, 0.8, 0.3, 1) forwards' }}>
            <img 
              src="/whale.jpg" 
              alt="Whale Breaching" 
              className="w-full h-auto object-cover mix-blend-overlay"
              style={{ transform: 'rotate(180deg) scale(1.5)', filter: 'brightness(1.5) contrast(1.2)' }}
            />
          </div>
          
          {/* Final Message */}
          <h1 
            className="relative z-10 text-8xl md:text-[12rem] font-bold text-white tracking-widest mb-6" 
            style={{ 
              textShadow: '0 0 40px rgba(255,255,255,1), 0 0 80px rgba(255,215,0,0.8)',
              animation: 'floatUpAndGlow 3s ease-out forwards'
            }}
          >
            YONA
          </h1>
          <p 
            className="relative z-10 text-3xl md:text-6xl text-sky-900 font-light italic text-center px-4" 
            style={{ 
              textShadow: '0 0 20px rgba(255,255,255,0.8)',
              animation: 'fadeInText 4s ease-out 1s forwards',
              opacity: 0
            }}
          >
            {finalMessage}
          </p>

          {/* Light Rays Burst */}
          <div 
            className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay opacity-60" 
            style={{ 
              background: 'conic-gradient(from 180deg at 50% 50%, transparent 0deg, #fff 45deg, transparent 90deg, #fff 135deg, transparent 180deg, #fff 225deg, transparent 270deg, #fff 315deg, transparent 360deg)', 
              animation: 'spinRays 30s linear infinite' 
            }} 
          />
          
          {/* Particle burst */}
          <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
             {Array.from({length: 50}).map((_, i) => (
                <div 
                  key={i}
                  className="absolute bg-white rounded-full shadow-[0_0_10px_#fff]"
                  style={{
                    '--rot': `${Math.random() * 360}deg`,
                    width: Math.random() * 8 + 4 + 'px',
                    height: Math.random() * 8 + 4 + 'px',
                    left: '50%',
                    top: '50%',
                    animation: `particleBurst ${Math.random() * 2 + 2}s cubic-bezier(0.1, 0.8, 0.3, 1) forwards`,
                  }}
                />
             ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes breach {
          0% { transform: translateY(100%) scale(0.8); opacity: 0; }
          100% { transform: translateY(-5%) scale(1); opacity: 1; }
        }
        @keyframes spinRays {
          0% { transform: rotate(0deg) scale(3); }
          100% { transform: rotate(360deg) scale(3); }
        }
        @keyframes floatUpAndGlow {
          0% { transform: translateY(50px) scale(0.9); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes fadeInText {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes particleBurst {
          0% { transform: rotate(var(--rot)) translateY(0) scale(1); opacity: 1; }
          100% { transform: rotate(var(--rot)) translateY(-1000px) scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Surface;
