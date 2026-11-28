"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { SkeletonImage } from "@/components/media/SkeletonImage";
import { Button } from "@/components/ui/Button";
import { easeOut, staggerItem, useIsSmallScreen } from "@/lib/motion";

/**
 * Brand hero — full-bleed media with staggered enter + soft scroll fade.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const small = useIsSmallScreen();
  const enableScrollFade = !small;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.55],
    enableScrollFade ? [1, 0] : [1, 1],
  );
  const copyY = useTransform(
    scrollYProgress,
    [0, 0.55],
    enableScrollFade ? [0, 48] : [0, 0],
  );

  return (
    <section ref={sectionRef} className="relative flex min-h-[100svh] items-start">
      <div className="absolute inset-0">
        <SkeletonImage
          src="/images/pic_20260519165228_02157.jpg.jpeg"
          alt="XPENG GX beside a reflecting pool"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 w-full pb-16 pt-16 sm:pt-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-xl"
            style={{ opacity: copyOpacity, y: copyY }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12, delayChildren: 0.1 },
                },
              }}
            >
              <motion.h1
                variants={staggerItem}
                className="font-display text-4xl leading-[1.12] text-balance text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] sm:text-5xl md:text-6xl"
              >
                Where next?
              </motion.h1>
              <motion.p
                variants={staggerItem}
                className="mt-3 max-w-sm text-sm leading-snug text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] sm:text-base"
              >
                Quiet power. Long range.
                <span className="mt-1 block">
                  Electric cars, ready for Ghana’s roads.
                </span>
              </motion.p>

              <motion.div
                variants={staggerItem}
                className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5"
                transition={{ duration: 0.55, ease: easeOut }}
              >
                <Button href="/models" variant="gold" size="md" className="!text-black">
                  Explore Models
                </Button>
                <Link
                  href="/about"
                  className="text-base font-medium text-white underline-offset-4 [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] transition hover:underline"
                >
                  About Us
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}