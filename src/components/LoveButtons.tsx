import { useState } from "react";

interface LoveButtonsProps {
  onYes: () => void;
}

interface Position {
  top: number;
  left: number;
}

const LoveButtons: React.FC<LoveButtonsProps> = ({ onYes }) => {
  const [pos, setPos] = useState<Position>({ top: 0, left: 0 });

  const moveNo = (): void => {
    const randomTop = Math.random() * 300 - 150; // -150 to 150
    const randomLeft = Math.random() * 400 - 200; // -200 to 200
    setPos({
      top: randomTop,
      left: randomLeft,
    });
  };

  return (
    <div className="relative h-[140px] flex justify-center items-center gap-6 z-10">
      <button 
        className="px-10 py-4 text-xl font-bold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 hover:from-pink-600 hover:to-rose-600 active:scale-95"
        onClick={onYes}
      >
        Yes 💖
      </button>

      <button
        className="absolute px-10 py-4 text-xl font-bold text-white bg-gradient-to-r from-gray-600 to-gray-700 rounded-full shadow-lg transition-all duration-200 ease-out cursor-pointer"
        onMouseEnter={moveNo}
        onClick={moveNo}
        style={{ 
          top: `${pos.top}px`, 
          left: `${pos.left}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        No 💔
      </button>
    </div>
  );
};

export default LoveButtons;
