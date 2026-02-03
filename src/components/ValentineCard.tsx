import LoveButtons from "./LoveButtons";

interface ValentineCardProps {
  onYes: () => void;
}

const ValentineCard: React.FC<ValentineCardProps> = ({ onYes }) => {
  return (
    <div className="card">
      <h2>💘 Cho tui làm quen pạn nha hjhjhj 💘</h2>
      <LoveButtons onYes={onYes} />
      <div className="tiny-text">Chọn "Yes" để mở khóa bí mật 💌</div>
    </div>
  );
};

export default ValentineCard;