import React, { useEffect, useRef, useState } from 'react';

const MemoryCard = ({ card, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target); // Only animate once
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative w-full max-w-md mx-auto my-16 p-5 rounded-2xl bg-cyan-900/20 backdrop-blur-md border border-cyan-300/10 shadow-[0_10px_30px_rgba(6,182,212,0.15)] transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-32'
      }`}
      style={{
        animation: `driftX 8s ease-in-out infinite alternate ${index * 0.7}s`,
      }}
    >
      <div className="w-full aspect-video bg-cyan-950/40 rounded-xl overflow-hidden mb-5 relative flex items-center justify-center border border-cyan-800/50">
        {card.imageUrl ? (
          <img src={card.imageUrl} alt={card.caption} className="w-full h-full object-cover opacity-80" />
        ) : (
          <span className="text-cyan-500/40 font-light tracking-widest text-sm uppercase">Memory Captured</span>
        )}
      </div>
      <div className="flex justify-between items-start gap-4">
        <p className="text-cyan-50 font-medium text-lg leading-relaxed">{card.caption}</p>
        <span className="text-cyan-300/60 text-sm font-mono shrink-0 pt-1">{card.date}</span>
      </div>
    </div>
  );
};

const MemoryTrench = ({ memories }) => {
  return (
    <div className="relative z-20 w-full h-full overflow-y-auto overflow-x-hidden py-32 px-4 custom-scrollbar">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        {memories.map((memory, i) => (
          <MemoryCard key={i} card={memory} index={i} />
        ))}
      </div>
      <style>{`
        @keyframes driftX {
          0% { transform: translateX(-20px); }
          100% { transform: translateX(20px); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(34, 211, 238, 0.2); 
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(34, 211, 238, 0.4); 
        }
      `}</style>
    </div>
  );
};

export default MemoryTrench;
