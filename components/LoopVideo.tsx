"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster: string; alt: string };

/**
 * Silent looping clip that only plays while on screen, and stays on its
 * poster for visitors who prefer reduced motion.
 */
export function LoopVideo({ src, poster, alt }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);

    const { top, bottom } = video.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) video.play().catch(() => {});

    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="none"
      className="h-full w-full object-cover"
    />
  );
}
