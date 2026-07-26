import React, { useState, useEffect } from 'react';
import ReplyBottle from './ReplyBottle';

const letterLines = [
  "Happy Birthday, Yona.",
  "",
  "You're one of the rarest people I've ever known, the kind of rare where nature, coffee, and slow mornings all somehow remind me of you.",
  "",
  "I love how you find peace in the little things, how a good cup of coffee can make your whole day, how you notice beauty in places most people walk right past.",
  "",
  "Dolce far niente, the sweetness of doing nothing. That's what I want to give you today. No pressure, no waiting, just this moment, made for you.",
  "",
  "I'm so grateful the internet, of all things, brought me to you. I can't wait for all the 'firsts' still ahead of us.",
  "",
  "Happy Birthday. I love you.",
];

const Letter = ({ targetDate }) => {
  // Check if she is late on initial load
  const [isLate] = useState(() => (targetDate - new Date()) <= 0);
  
  // If late, force a 5 second wait. Otherwise use the real target date.
  const [activeTargetDate] = useState(() => {
    if ((targetDate - new Date()) <= 0) {
      return new Date(Date.now() + 5000); // 5 seconds from now
    }
    return targetDate;
  });

  const [timeLeft, setTimeLeft] = useState(activeTargetDate - new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(activeTargetDate - new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTargetDate]);

  const isZero = timeLeft <= 0;

  // Typewriter state
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [typingComplete, setTypingComplete] = useState(false);

  useEffect(() => {
    if (!isZero || typingComplete) return;

    if (currentLineIndex < letterLines.length) {
      const currentLine = letterLines[currentLineIndex];
      if (currentCharIndex < currentLine.length) {
        const timeout = setTimeout(() => {
          setCurrentCharIndex(prev => prev + 1);
        }, Math.random() * 30 + 30); // 30-60ms per char
        return () => clearTimeout(timeout);
      } else {
        // Pause between lines
        const timeout = setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, currentLine === "" ? 400 : 800);
        return () => clearTimeout(timeout);
      }
    } else {
      setTypingComplete(true);
    }
  }, [isZero, currentLineIndex, currentCharIndex, typingComplete]);

  const [wishMade, setWishMade] = useState(false);
  const [wishFinished, setWishFinished] = useState(false);

  const handleWish = () => {
    setWishMade(true);
    setTimeout(() => setWishFinished(true), 2000); // 2s flicker/puff
  };

  const formatTime = (ms) => {
    if (ms <= 0) return "00:00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute inset-0 z-50 overflow-hidden bg-[#041a24] transition-colors duration-[2000ms]">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 to-transparent" />
        {/* Subtle slow drift for calm feeling */}
        <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)] animate-pulse" style={{ animationDuration: '8s' }} />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto">
        {!isZero ? (
          <div className="flex flex-col items-center animate-pulse duration-1000">
            <h2 className="text-2xl md:text-3xl text-cyan-200/50 font-light tracking-widest mb-8 uppercase text-center">
              {isLate ? (
                <span className="normal-case tracking-normal italic text-cyan-200/70 text-xl md:text-2xl">
                  lol u are late but i ll make u wait 5 seconds hehehe
                </span>
              ) : (
                "Almost there"
              )}
            </h2>
            <div 
              className="text-7xl md:text-[10rem] font-mono text-cyan-50/80" 
              style={{ textShadow: '0 0 20px rgba(103,232,249,0.3)' }}
            >
              {formatTime(timeLeft)}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-3xl flex flex-col items-center text-center pb-20">
            {/* The Letter */}
            <div className="w-full flex flex-col items-center space-y-4 mb-16">
              {letterLines.map((line, idx) => {
                if (idx > currentLineIndex) return null;
                
                const isCurrentLine = idx === currentLineIndex;
                const textToShow = isCurrentLine ? line.substring(0, currentCharIndex) : line;
                const isTypingCursor = isCurrentLine && currentCharIndex < line.length;

                return (
                  <p 
                    key={idx} 
                    className="text-lg md:text-2xl text-[#f5f5f0] font-serif leading-relaxed"
                    style={{ textShadow: '0 0 10px rgba(255,255,255,0.2)' }}
                  >
                    {textToShow}
                    {isTypingCursor && <span className="inline-block w-[2px] h-[1em] bg-white/70 ml-1 animate-pulse align-middle" />}
                    {/* Render a blank space to maintain height for empty lines */}
                    {line === "" && textToShow === "" && <span className="opacity-0">_</span>}
                  </p>
                );
              })}
            </div>

            {/* Wish Button */}
            {typingComplete && !wishMade && (
              <button 
                onClick={handleWish}
                className="text-cyan-100 uppercase tracking-widest font-light text-sm border border-cyan-400/20 bg-cyan-900/10 backdrop-blur-md px-8 py-4 rounded-full hover:bg-cyan-800/30 transition-all duration-500 animate-fadeIn"
              >
                Make a Wish <span className="inline-block ml-2 opacity-80" style={{ animation: 'flicker 1s infinite' }}>🕯️</span>
              </button>
            )}

            {/* Wish Animation & Message */}
            {wishMade && (
              <div className="flex flex-col items-center animate-fadeIn w-full">
                {!wishFinished ? (
                  <div className="relative mt-8">
                    <span className="text-4xl inline-block" style={{ animation: 'blowOut 2s forwards' }}>🕯️</span>
                    <div className="absolute inset-0 pointer-events-none" style={{ animation: 'smokePuff 2s forwards' }}>
                       {Array.from({length: 12}).map((_, i) => (
                          <div 
                            key={i}
                            className="absolute w-1 h-1 bg-white/60 rounded-full"
                            style={{
                              left: '50%',
                              top: '20%',
                              '--tx': `${(Math.random() - 0.5) * 40}px`,
                              '--ty': `-${Math.random() * 40 + 20}px`,
                              animation: `smokeParticle 2s cubic-bezier(0.2, 0.8, 0.3, 1) forwards`,
                            }}
                          />
                       ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center w-full">
                    <p className="text-cyan-200/70 font-light italic text-xl tracking-wider animate-fadeIn mt-4" style={{ animationDuration: '2s' }}>
                      Wish sent. I hope it comes true.
                    </p>
                    <ReplyBottle />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes flicker {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(0.95); }
          25%, 75% { opacity: 0.9; transform: scale(1.05); }
        }
        @keyframes blowOut {
          0% { opacity: 1; filter: grayscale(0) brightness(1); }
          20% { opacity: 0.8; filter: grayscale(0.5) brightness(1.5) blur(2px); transform: scale(1.2); }
          100% { opacity: 0.2; filter: grayscale(1) brightness(0.5) blur(5px); transform: scale(0.8) translateY(-10px); }
        }
        @keyframes smokePuff {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes smokeParticle {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(3); opacity: 0; }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Letter;
