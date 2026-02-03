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
    setPos({
      top: Math.random() * 200,
      left: Math.random() * 200,
    });
  };

  return (
    <div className="buttons">
      <button className="yes" onClick={onYes}>
        Yes 💖
      </button>

      <button
        className="no"
        onMouseEnter={moveNo}
        style={{ top: pos.top, left: pos.left }}
      >
        No 💔
      </button>
    </div>
  );
};

export default LoveButtons;
