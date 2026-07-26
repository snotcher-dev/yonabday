import React, { useMemo } from 'react';

const Universe = () => {
  const stars = useMemo(() => {
    // Generate 150 stars
    return Array.from({ length: 150 }).map((_, i) => {
      const size = Math.random() * 2 + 1; // 1px to 3px
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const animationDelay = Math.random() * 3 + 's';
      const animationDuration = Math.random() * 2 + 2 + 's'; // 2s to 4s
      
      return {
        id: i,
        size,
        left,
        top,
        animationDelay,
        animationDuration,
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-gradient-to-b from-gray-900 via-slate-900 to-black">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: star.animationDelay,
            animationDuration: star.animationDuration,
          }}
        />
      ))}
    </div>
  );
};

export default Universe;
