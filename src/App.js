import './App.css';
import Universe from './Universe';
import InteractiveStars from './InteractiveStars';
import Descent from './Descent';
import OceanScene from './OceanScene';
import Letter from './Letter';
import { useState, useEffect, useRef } from 'react';

function App() {
  const [stage, setStage] = useState('initial'); // 'initial', 'stars', 'descent', 'next', 'surface'
  const audioRef = useRef(null);
  const [musicUrl, setMusicUrl] = useState('/The Neighbourhood - Reflections (Lyrics).mp3');

  // Switch to the respective songs when reaching the different scenes
  useEffect(() => {
    if (stage === 'next') {
      setMusicUrl('/Montell Fish - Hotel.mp3');
    } else if (stage === 'surface') {
      setMusicUrl('/Adele - Lovesong (Lyric Video).mp3');
    }
  }, [stage]);

  // Auto-play when the musicUrl changes (if we've already started)
  useEffect(() => {
    if (audioRef.current && stage !== 'initial') {
      audioRef.current.load();
      audioRef.current.play().catch(e => console.error("Audio playback error:", e));
    }
  }, [musicUrl, stage]);

  const handleStart = () => {
    setStage('stars');
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio playback error:", e));
    }
  };

  return (
    <div className="App relative z-0 min-h-screen bg-black overflow-hidden">
      
      {/* Native HTML5 Audio */}
      <audio ref={audioRef} loop>
        <source src={musicUrl} type="audio/mpeg" />
      </audio>

      <Universe />
      
      {stage === 'initial' && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer z-10"
          onClick={handleStart}
        >
          <h1 
            className="text-7xl md:text-9xl font-bold text-white animate-pulse tracking-widest" 
            style={{ textShadow: '0 0 20px rgba(255,255,255,0.6), 0 0 40px rgba(255,255,255,0.4), 0 0 60px rgba(100,200,255,0.5)' }}
          >
            Yona
          </h1>
          <p className="mt-8 text-slate-300 text-sm md:text-base tracking-[0.3em] uppercase opacity-80">
            click the stars to begin.
          </p>
        </div>
      )}

      {(stage === 'stars' || stage === 'descent') && (
        <InteractiveStars onPortalClick={() => setStage('descent')} />
      )}

      {stage === 'descent' && (
        <Descent onComplete={() => setStage('next')} />
      )}

      {stage === 'next' && <OceanScene onAscend={() => setStage('surface')} />}

      {stage === 'surface' && (
        <Letter 
          targetDate={new Date('2026-07-27T00:00:00')} 
        />
      )}
    </div>
  );
}

export default App;
