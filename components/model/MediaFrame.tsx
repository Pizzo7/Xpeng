"use client";

import Photo from "@/components/ui/Photo";
import { useEffect, useRef, useState } from "react";
import { useFilmsAllowed, usePrefersReducedMotion } from "@/lib/motion";
import { imageUrl, videoUrl } from "@/lib/media";
import type { Media } from "@/lib/types";

interface MediaFrameProps {
  id: string;
  media: Media;
  alt?: string;
  sizes: string;
  priority?: boolean;
  /** Classes for the picture and film, e.g. object position or a slow zoom */
  className?: string;
  /** Where the pause button sits */
  controlClassName?: string;
}

/**
 * Fills its parent with a picture. If the item has a film, the film loads only
 * after the page has loaded and it is near the screen, fades in over the picture, and pauses when it
 * leaves. Visitors can pause it, and "reduce motion" keeps the picture.
 */
export function MediaFrame({
  id,
  media,
  alt = "",
  sizes,
  priority = false,
  className = "",
  controlClassName = "bottom-4 right-4",
}: MediaFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const allowed = useFilmsAllowed();
  const reduced = usePrefersReducedMotion();
  const load = near && allowed && !reduced;
  const stopped = paused || reduced;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const loader = new IntersectionObserver(
      ([entry]) => entry?.isIntersecting && setNear(true),
      { rootMargin: "400px 0px" },
    );
    const player = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    );
    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !load) return;
    // Browsers may refuse to autoplay (e.g. low power mode): the picture stays.
    if (visible && !stopped) video.play().catch(() => undefined);
    else video.pause();
  }, [load, visible, stopped]);

  return (
    <>
      <Photo
        src={imageUrl(media.image, id)}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${className}`}
      />
      {media.video ? (
        <>
          <video
            ref={videoRef}
            src={load ? videoUrl(media.video, id) : undefined}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            tabIndex={-1}
            onPlaying={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
          />
          {ready ? (
            <button
              type="button"
              aria-label={paused ? "Play film" : "Pause film"}
              onClick={() => setPaused((value) => !value)}
              className={`absolute z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${controlClassName}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d={paused ? "M8 5v14l11-7z" : "M7 5h4v14H7zM13 5h4v14h-4z"} />
              </svg>
            </button>
          ) : null}
        </>
      ) : null}
    </>
  );
}
