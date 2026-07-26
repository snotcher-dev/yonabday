import React from 'react';
import StoryTrench from './StoryTrench';

const OceanScene = ({ onAscend }) => {
  return (
    <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#083344] to-[#0f766e] overflow-hidden">
      
      {/* Whale Background Image */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen scale-110"
        style={{ animation: 'whaleDrift 10s ease-in-out infinite' }}
      >
        {/* Bioluminescence Glow behind whale */}
        <div className="absolute inset-0 bg-cyan-400/40 blur-[120px]" />
        <img 
          src="/whale.jpg" 
          alt="Majestic Whale" 
          className="w-full h-full object-cover relative z-10"
        />
      </div>

      {/* Story Trench Content */}
      <StoryTrench onAscend={onAscend} />

      <style>{`
        @keyframes whaleDrift {
          0%, 100% { transform: translateY(-20px); }
          50% { transform: translateY(20px); }
        }
      `}</style>
    </div>
  );
};

export default OceanScene;
