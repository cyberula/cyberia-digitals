"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultPlaybackRate = 0.5;
    video.playbackRate = 0.5;
    video.play().catch(() => {
      // Autoplay blocked in this environment — the dark overlay still shows.
    });
  }, []);

  return (
    <div className="absolute inset-0 hidden overflow-hidden md:block" aria-hidden="true">
      <div className="absolute inset-0 z-[1] bg-black/70" />
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        onLoadedMetadata={(e) => {
          e.currentTarget.defaultPlaybackRate = 0.5;
          e.currentTarget.playbackRate = 0.5;
        }}
        className="h-full w-full object-cover opacity-60"
      >
        <source src="/assets/1341898313.webm" type="video/webm" />
      </video>
    </div>
  );
}
