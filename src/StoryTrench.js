import React, { useEffect, useRef, useState } from 'react';

const futureMoments = [
  {
    title: "The Pickup",
    text: "Standing outside your door, finally not through a screen. I'm picking you up and I'm probably way more nervous than I'll admit.",
  },
  {
    title: "Meeting Your Mom",
    text: "Sitting across from your mom, trying to be charming, probably sweating a little. She'll see why I love you.",
  },
  {
    title: "Her Coffee",
    text: "You handing me a coffee you made just for me. I don't even care if it's good — you made it.",
  },
  {
    title: "The Diaries",
    text: "You letting me read the pages you've never shown anyone. That's when I'll know you really trust me.",
  },
  {
    title: "The Beach Day",
    text: "Just us, the waves, and way too many photos neither of us will ever post.",
  },
  {
    title: "Our Songs, Out Loud",
    text: "Windows down or headphones split in half, finally hearing 'our songs' together instead of sending them across the distance.",
  },
  {
    title: "Somewhere Far",
    text: "Packing bags, bad airport food, and you falling asleep on my shoulder mid-flight. Our first trip, wherever it takes us.",
  },
];

const StoryCard = ({ moment, index }) => {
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
      { threshold: 0.3 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full min-h-[90vh] flex items-center justify-center py-20 px-4">
      <div
        ref={cardRef}
        className={`relative w-full max-w-lg p-8 rounded-3xl bg-cyan-900/30 backdrop-blur-md border border-cyan-300/20 shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-[1500ms] ease-out ${
          isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-32 scale-95'
        }`}
        style={{
          animation: `driftX 7s ease-in-out infinite alternate ${index * 0.8}s`,
        }}
      >
        <h3 className="text-cyan-200/90 font-medium text-xl uppercase tracking-widest mb-6 border-b border-cyan-400/20 pb-4">
          {moment.title}
        </h3>
        <p className="text-cyan-50/80 font-light text-2xl leading-relaxed italic font-serif">
          "{moment.text}"
        </p>
      </div>
    </div>
  );
};

const StoryTrench = ({ onAscend }) => {
  return (
    <div className="relative z-20 w-full h-full overflow-y-auto overflow-x-hidden custom-scrollbar">
      
      {/* Intro Heading */}
      <div className="w-full min-h-[70vh] flex items-end justify-center pb-20 px-4">
        <h2 className="text-3xl md:text-5xl font-light text-cyan-100 tracking-widest text-center animate-pulse" style={{ textShadow: '0 0 20px rgba(103,232,249,0.5)' }}>
          Memories we haven't made yet.
        </h2>
      </div>

      <div className="flex flex-col items-center">
        {futureMoments.map((moment, i) => (
          <StoryCard key={i} moment={moment} index={i} />
        ))}
      </div>

      {/* Ascend Button */}
      <div className="w-full min-h-[50vh] flex items-center justify-center pb-32">
        <button 
          onClick={onAscend} 
          className="text-cyan-100 uppercase tracking-[0.3em] font-light text-sm md:text-base border border-cyan-400/30 bg-cyan-900/20 backdrop-blur-sm px-8 py-4 rounded-full transition-all hover:bg-cyan-800/40 hover:scale-110 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] animate-pulse"
        >
          Rise to the surface
        </button>
      </div>

      <style>{`
        @keyframes driftX {
          0% { transform: translateX(-15px); }
          100% { transform: translateX(15px); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(34, 211, 238, 0.2); 
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default StoryTrench;
