"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * A picture with a soft grey placeholder that shows until it has loaded.
 * Use this instead of next/image. Pictures load only when they are near the
 * screen, unless `priority` is set.
 */
export default function Photo({ className = "", alt, onLoad, onError, ...props }: ImageProps) {
  const [waiting, setWaiting] = useState(true);

  return (
    <Image
      {...props}
      alt={alt}
      className={waiting ? `photo-waiting ${className}` : className}
      onLoad={(event) => {
        setWaiting(false);
        onLoad?.(event);
      }}
      onError={(event) => {
        setWaiting(false);
        onError?.(event);
      }}
    />
  );
}
