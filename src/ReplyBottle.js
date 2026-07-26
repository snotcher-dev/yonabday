import React, { useState, useEffect } from 'react';

const ReplyBottle = () => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  // Fade in the prompt slightly after the component mounts
  useEffect(() => {
    const timer = setTimeout(() => setShowPrompt(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;
    setIsSending(true);

    // After animation finishes, show final text
    setTimeout(() => {
      setIsSent(true);
    }, 2000);
  };

  if (!showPrompt) return null;

  return (
    <div className="w-full flex flex-col items-center mt-12 animate-fadeInSlow">
      {!isSending && !isSent && (
        <div className="flex flex-col items-center w-full max-w-md space-y-4">
          <p className="text-cyan-200/60 font-light italic text-lg mb-2">
            Want to leave a reply in the bottle?
          </p>
          <div className="relative w-full">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 200))}
              placeholder="Your message..."
              className="w-full h-32 bg-cyan-900/10 border border-cyan-400/20 rounded-xl p-4 text-cyan-50 font-serif placeholder:text-cyan-200/30 focus:outline-none focus:border-cyan-400/50 backdrop-blur-md resize-none transition-all shadow-[0_0_15px_rgba(34,211,238,0.05)]"
            />
            <span className="absolute bottom-4 right-4 text-xs text-cyan-200/40">
              {message.length}/200
            </span>
          </div>
          <p className="text-cyan-200/50 text-xs italic tracking-wider mt-2 mb-4 text-center">
            (You might want to screenshot this before sending it deep into the ocean)
          </p>
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="px-6 py-2 rounded-full border border-cyan-400/30 bg-cyan-900/20 text-cyan-100 uppercase tracking-widest text-sm hover:bg-cyan-800/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      )}

      {isSending && !isSent && (
        <div className="relative w-full h-32 flex items-center justify-center">
          {/* Bottle Sinking */}
          <div className="absolute text-3xl opacity-80" style={{ animation: 'sinkBottle 2s forwards' }}>
            🍾
          </div>
          
          {/* Bubbles Rising */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <div 
                key={i}
                className="absolute border border-cyan-200/40 rounded-full"
                style={{
                  width: Math.random() * 8 + 4 + 'px',
                  height: Math.random() * 8 + 4 + 'px',
                  left: `${45 + Math.random() * 10}%`,
                  bottom: '20%',
                  animation: `riseBubble ${Math.random() * 1 + 1}s ease-in forwards ${Math.random() * 0.5}s`,
                  opacity: 0,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {isSent && (
        <p className="text-cyan-200/50 font-light italic text-lg tracking-wider animate-fadeIn text-center max-w-md">
          Sent into the deep. Some things don't need a reply to matter.
        </p>
      )}

      <style>{`
        @keyframes fadeInSlow {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInSlow {
          animation: fadeInSlow 2s ease-in-out forwards;
        }
        @keyframes sinkBottle {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; filter: blur(0px); }
          100% { transform: translateY(100px) rotate(15deg); opacity: 0; filter: blur(2px); }
        }
        @keyframes riseBubble {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 0.8; }
          100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default ReplyBottle;
