import { Maximize, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Policy } from "../data/policies";

type RolloutPlayerProps = {
  rollout: Policy["rollout"];
};

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "00:00";
  return `00:${Math.floor(seconds).toString().padStart(2, "0")}`;
};

export function RolloutPlayer({ rollout }: RolloutPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(7);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion && videoRef.current) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, []);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      await video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const restart = async () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    await video.play();
    setPlaying(true);
  };

  const fullscreen = async () => {
    await videoRef.current?.requestFullscreen();
  };

  const seek = (value: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = value * duration;
    setProgress(value);
  };

  return (
    <figure className="rollout-player" aria-label={rollout.ariaLabel}>
      <div className="rollout-player__frame">
        <video
          ref={videoRef}
          className="rollout-player__video"
          poster={rollout.poster}
          muted
          loop
          autoPlay
          playsInline
          onClick={togglePlayback}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onTimeUpdate={(event) =>
            setProgress(event.currentTarget.currentTime / event.currentTarget.duration || 0)
          }
        >
          <source src={rollout.webm} type="video/webm" />
          <source src={rollout.mp4} type="video/mp4" />
          Your browser does not support embedded video.
        </video>

        <div className="rollout-hud rollout-hud--top" aria-hidden="true">
          <span><i /> POLICY ACTIVE</span>
          <span>CAM / 01</span>
        </div>
        <div className="rollout-reticle" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="rollout-hud rollout-hud--bottom" aria-hidden="true">
          <span>{rollout.hudLabel}</span>
          <span>STATE POLICY</span>
        </div>
        <button
          className="rollout-player__center-control"
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause rollout" : "Play rollout"}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      </div>

      <div className="rollout-controls">
        <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
        <button type="button" onClick={restart} aria-label="Restart">
          <RotateCcw aria-hidden="true" />
        </button>
        <span className="rollout-controls__time">
          {formatTime(progress * duration)} / {formatTime(duration)}
        </span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.001"
          value={progress}
          onChange={(event) => seek(Number(event.target.value))}
          aria-label="Rollout progress"
          style={{ "--progress": `${progress * 100}%` } as React.CSSProperties}
        />
        <button type="button" onClick={fullscreen} aria-label="Fullscreen">
          <Maximize aria-hidden="true" />
        </button>
      </div>

      <figcaption>
        <span><i /> Representative rollout · real-time</span>
        <a href={rollout.sourceUrl} target="_blank" rel="noreferrer">Runner source ↗</a>
      </figcaption>
    </figure>
  );
}
