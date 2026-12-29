"use client";

import { useEffect, useRef } from "react";

// A short silent clip of Charlie that loops. People who've asked their device
// for less motion see the still frame instead.
export default function ProfileVideo({ className }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reduce.matches) {
        el.pause();
        el.currentTime = 1.5;
      } else {
        el.play().catch(() => {});
      }
    };
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={video}
      className={className}
      width={600}
      height={800}
      poster="/charlie-poster.jpg"
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Charlie Allen throwing petals on a flight of steps"
    >
      <source src="/charlie.mp4" type="video/mp4" />
    </video>
  );
}
