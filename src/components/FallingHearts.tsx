import { useMemo } from "react";

type HeartConfig = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

const FallingHearts: React.FC = () => {
  const hearts = useMemo<HeartConfig[]>(() => {
    const total = 24;
    return Array.from({ length: total }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: 12 + Math.random() * 18,
      duration: 6 + Math.random() * 6,
      delay: Math.random() * 6,
      opacity: 0.5 + Math.random() * 0.5,
    }));
  }, []);

  return (
    <div className="hearts" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
            
          }}
        />
      ))}
    </div>
  );
};

export default FallingHearts;
