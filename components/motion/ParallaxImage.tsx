"use client";

import Photo from "@/components/ui/Photo";
import { useCallback, useRef } from "react";
import { useOnScroll } from "@/lib/motion";

/** How far the picture drifts each way, in percent of its height. */
const DRIFT = 8;

/** Image that drifts slowly as the page scrolls. */
export function ParallaxImage({
  src,
  alt = "",
  sizes = "100vw",
  className = "object-cover",
}: {
  src: string;
  alt?: string;
  sizes?: string;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useOnScroll(
    useCallback(() => {
      if (!frameRef.current || !imageRef.current) return;
      const { top, height } = frameRef.current.getBoundingClientRect();
      const progress = (window.innerHeight - top) / (window.innerHeight + height);
      const y = (Math.min(Math.max(progress, 0), 1) * 2 - 1) * DRIFT;
      imageRef.current.style.transform = `translateY(${y.toFixed(2)}%)`;
    }, []),
  );

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden">
      <div ref={imageRef} className="absolute -inset-[10%]" style={{ transform: `translateY(-${DRIFT}%)` }}>
        <Photo src={src} alt={alt} fill sizes={sizes} className={className} />
      </div>
    </div>
  );
}
