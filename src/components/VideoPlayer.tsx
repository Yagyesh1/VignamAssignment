import { useEffect, useRef, useState } from "react";
import video from "../assets/ssvid.net--Vignam-Product-Demo-Video_1080p.mp4";

export default function CustomVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const controlsTimeoutRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(false);
  const [showPlayButton, setShowPlayButton] = useState<boolean>(true);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setShowPlayButton(true);
    } else {
      videoRef.current.play();
      setShowPlayButton(true);
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const redirectToYouTube = () => {
    window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank");
  };

  const resetControlsTimer = () => {
    setShowControls(true);
    setShowPlayButton(true);

    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
      if (isPlaying) {
        setShowPlayButton(false);
      }
    }, 2000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            resetControlsTimer();
          }, 1000);
        } else {
          setShowControls(false);
          setShowPlayButton(false);
        }
      },
      { threshold: 0.4 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }
    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    const handleMouseMove = () => {
      if (videoRef.current && isPlaying) {
        resetControlsTimer();
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isPlaying]);

  return (
    <div className="relative w-full lg:h-screen flex flex-col items-center"
     onMouseEnter={() => {
    setShowControls(true);
    setShowPlayButton(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
  }}
  onMouseLeave={() => {
    resetControlsTimer(); // will start the hide timer only when you leave
  }}
    >
      {/* Responsive video */}
      <video
        ref={videoRef}
        className="w-full h-auto lg:h-full object-contain lg:object-cover"
        src={video}
      />

      {/* Controls overlay */}
      <div
        className={`absolute inset-0 flex flex-col justify-between transition-opacity duration-500 ${
          showControls ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-center items-center flex-grow">
          {/* Play/Pause button */}
          {showPlayButton && (
            <button
              onClick={togglePlay}
              className="absolute top-1/2 pt-[20px] pb-[13px] px-5 bg-white text-black rounded-full shadow-md transition"
            >
              {isPlaying ? (
                <span className="material-symbols-outlined text-blue-800">
                  pause
                </span>
              ) : (
                <span className="material-symbols-outlined text-blue-800">
                  play_arrow
                </span>
              )}
            </button>
          )}

          {/* Mute button */}
          <button
            onClick={toggleMute}
            className="absolute left-5 top-5 flex items-center justify-center w-36 h-8 text-sm bg-white text-black shadow rounded-md hover:cursor-pointer hover:font-semibold transition"
          >
            {isMuted ? "Sound off" : "Sound on"}
          </button>

          {/* YouTube button */}
          <button
            onClick={redirectToYouTube}
            className="absolute text-nowrap right-5 top-5 pb-[2px] flex items-center justify-center w-36 h-8 text-sm bg-white text-black shadow rounded-md hover:cursor-pointer hover:font-semibold transition"
          >
            Check on Youtube
          </button>
        </div>
      </div>
    </div>
  );
}
