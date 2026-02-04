import { useEffect, useRef, useState } from "react";
import Confetti from "../components/Confetti";
import FallingHearts from "../components/FallingHearts";
import ValentineCard from "../components/ValentineCard";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const Home: React.FC = () => {
  const [accepted, setAccepted] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [musicOn, setMusicOn] = useState<boolean>(false);
  const playerRef = useRef<any>(null);

  const handleYes = (): void => {
    setAccepted(true);
    setShowConfetti(true);
    window.setTimeout(() => setShowConfetti(false), 3500);
  };

  const toggleMusic = (): void => {
    if (!playerRef.current) return;

    if (musicOn) {
      playerRef.current.pauseVideo();
      setMusicOn(false);
    } else {
      playerRef.current.playVideo();
      setMusicOn(true);
    }
  };

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("youtube-player", {
        height: "0",
        width: "0",
        videoId: "42wfEs7oIP8",
        events: {
          onStateChange: onPlayerStateChange,
        },
      });
    };

    return () => {
      if (tag.parentNode) {
        tag.parentNode.removeChild(tag);
      }
    };
  }, []);

  const onPlayerStateChange = (event: any): void => {
    if (event.data === window.YT.PlayerState.PLAYING) {
      setMusicOn(true);
    } else if (event.data === window.YT.PlayerState.PAUSED) {
      setMusicOn(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center relative overflow-hidden px-6 py-6 bg-gradient-to-br from-pink-400 via-pink-300 to-pink-200 animate-[gradient-shift_12s_ease_infinite]" style={{ backgroundSize: '200% 200%' }}>
      <FallingHearts />
      {showConfetti && <Confetti />}
      <button 
        className="fixed top-6 right-6 z-50 px-6 py-3 rounded-full font-semibold text-lg bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-pink-600"
        onClick={toggleMusic}
      >
        {musicOn ? "🔊 Tắt nhạc" : "🎵 Bật nhạc"}
      </button>
      <div id="youtube-player"></div>
      {accepted ? (
        <h1 className="text-4xl md:text-6xl font-bold text-pink-800 text-center animate-pulse">💖 Thái yêu Phi nhắmmm :33, mai gawjpppppp  💖</h1>
      ) : (
        <ValentineCard onYes={handleYes} />
      )}
    </div>
  );
};

export default Home;
