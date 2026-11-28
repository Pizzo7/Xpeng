"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { playMuted } from "@/lib/autoplay";
import { Button } from "@/components/ui/Button";
import { SkeletonImage } from "@/components/media/SkeletonImage";
import { models } from "@/lib/data";
import { getModelSpinVideo } from "@/lib/modelMedia";
import { durations, easeOut, staggerItem } from "@/lib/motion";

/**
 * Cinematic models hero — featured lineup model with text stagger.
 */
export function ModelsHero() {
  const featured = models.models.find((m) => m.featured) ?? models.models[0];
  const spinVideo = featured ? getModelSpinVideo(featured.id) : undefined;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !spinVideo) return;
    return playMuted(video);
  }, [spinVideo]);
  const still =
    featured?.image ?? "/brand/xpeng_models/XPENG_G9L_Arctic_White_Front.jpg";

  return (
    <section className="relative min-h-[78svh] overflow-hidden bg-black">
      <div className="absolute inset-0">
        {spinVideo ? (
          <video
            ref={videoRef}
            src={spinVideo}
            poster={still}
            className="absolute inset-0 h-full w-full object-contain object-right object-bottom p-4 sm:p-8 md:p-12"
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
            aria-label={`${featured?.fullName ?? "XPENG"} 360 view`}
          />
        ) : (
          <SkeletonImage
            src={still}
            alt={`${featured?.name ?? "XPENG"} lineup visual`}
            fill
            priority
            className="object-contain object-right object-bottom p-6 sm:p-10 md:p-14"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-content flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12, delayChildren: 0.08 },
            },
          }}
          className="max-w-2xl [text-shadow:0_2px_16px_rgba(0,0,0,0.55)]"
        >
          <motion.h1
            variants={staggerItem}
            className="font-display text-4xl leading-[1.12] text-balance text-white sm:text-5xl md:text-6xl"
          >
            {models.headline}
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mt-4 max-w-xl text-base leading-relaxed text-white sm:text-lg"
          >
            {models.subheadline}
          </motion.p>
          <motion.div
            variants={staggerItem}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
            transition={{ duration: durations.normal, ease: easeOut }}
          >
            {featured ? (
              <Button
                href={featured.href}
                variant="gold"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore {featured.name}
              </Button>
            ) : null}
            <Button
              href="/test-drive"
              variant="secondary"
              size="lg"
              className="w-full !border-white/80 !text-white hover:!border-gold hover:!bg-white/10 sm:w-auto"
            >
              Book a Test Drive
            </Button>
          </motion.div>
          {featured ? (
            <motion.p variants={staggerItem} className="mt-6 text-base text-white">
              Featured:{" "}
              <Link
                href={featured.href}
                className="cursor-pointer text-white underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                {featured.fullName}
              </Link>
            </motion.p>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
