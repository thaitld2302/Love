import LoveButtons from "./LoveButtons";

interface ValentineCardProps {
  onYes: () => void;
}

const ValentineCard: React.FC<ValentineCardProps> = ({ onYes }) => {
  return (
    <div className="relative bg-gradient-to-br from-white to-pink-50 backdrop-blur-md p-12 mx-auto rounded-3xl text-center shadow-[0_20px_60px_rgba(255,77,109,0.3)] max-w-[540px] w-[92vw] overflow-visible animate-[card-float_6s_ease-in-out_infinite] border border-pink-100">
      <div className="absolute inset-0 bg-gradient-radial from-white/70 via-transparent to-transparent opacity-70 pointer-events-none rounded-3xl" />
      <h2 className="relative z-10 m-0 mb-6 text-[clamp(24px,3.5vw,32px)] text-pink-900 font-bold leading-tight">💘 Cho tui làm quen pạn nha hjhjhj 💘</h2>
      <LoveButtons onYes={onYes} />
      <div className="relative z-10 mt-6 text-sm text-pink-700 tracking-wide font-medium">Chọn "Yes" mới có thưởng 💌</div>
        <div className="relative z-10 mt-6 text-sm text-pink-700 tracking-wide font-medium">Nhớ bật nhạc trước nhé :3 </div>

    </div>
  );
};

export default ValentineCard;