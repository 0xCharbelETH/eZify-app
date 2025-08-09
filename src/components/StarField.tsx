import React, { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: 'small' | 'medium' | 'large';
  opacity: number;
  animationDelay: number;
}

const StarField: React.FC = () => {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = [];
      const starCount = 150;

      for (let i = 0; i < starCount; i++) {
        const sizes: ('small' | 'medium' | 'large')[] = ['small', 'medium', 'large'];
        const weights = [0.7, 0.25, 0.05]; // 70% small, 25% medium, 5% large
        
        let randomValue = Math.random();
        let sizeIndex = 0;
        let cumulativeWeight = 0;
        
        for (let j = 0; j < weights.length; j++) {
          cumulativeWeight += weights[j];
          if (randomValue <= cumulativeWeight) {
            sizeIndex = j;
            break;
          }
        }

        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: sizes[sizeIndex],
          opacity: Math.random() * 0.8 + 0.2,
          animationDelay: Math.random() * 4,
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className={`star star-${star.size}`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDelay: `${star.animationDelay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default StarField;