import { useMemo } from "react";

type ConfettiPiece = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  hue: number;
  rotation: number;
};

const Confetti: React.FC = () => {
  const pieces = useMemo<ConfettiPiece[]>(() => {
    const total = 80;
    return Array.from({ length: total }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: 6 + Math.random() * 8,
      duration: 3 + Math.random() * 3,
      delay: Math.random() * 0.8,
      hue: Math.floor(Math.random() * 360),
      rotation: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[100]" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="absolute rounded-sm animate-[fall_linear_forwards]"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: `${piece.size * 1.6}px`,
            animationDuration: `${piece.duration}s`,
            animationDelay: `${piece.delay}s`,
            backgroundColor: `hsl(${piece.hue} 80% 70%)`,
            transform: `rotate(${piece.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
