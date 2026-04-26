"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

// All layers share the same 1237×831 canvas — transparent outside their content.
// Speed = pixels shifted upward per 1000px of scroll. Higher = feels closer.
export default function ParallaxBackground() {
  const { scrollY } = useScroll();

  const y2 = useTransform(scrollY, [0, 1000], [0,  -55]); // cloud3  — top-left large cloud
  const y3 = useTransform(scrollY, [0, 1000], [0,  -65]); // cloud2  — top-right wispy
  const y4 = useTransform(scrollY, [0, 1000], [0,  -90]); // cloud4  — small left-center
  const y5 = useTransform(scrollY, [0, 1000], [0, -110]); // cloud5  — right-center
  const y6 = useTransform(scrollY, [0, 1000], [0, -150]); // island2 — small island, left
  const y7 = useTransform(scrollY, [0, 1000], [0, -200]); // island1 — large island, closest

  const layers = [
    { src: "/bg/cloud3.avif",  y: y2 },
    { src: "/bg/cloud2.avif",  y: y3 },
    { src: "/bg/cloud4.avif",  y: y4 },
    { src: "/bg/cloud5.avif",  y: y5 },
    { src: "/bg/island2.avif", y: y6 },
    { src: "/bg/island1.avif", y: y7 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Parallax layers — same canvas size, shifted at different speeds */}
      {layers.map(({ src, y }) => (
        <motion.div
          key={src}
          style={{ y }}
          className="absolute inset-0 pointer-events-none"
        >
          <Image
            src={src}
            alt=""
            aria-hidden
            fill
            className="object-cover"
            unoptimized
          />
        </motion.div>
      ))}
    </div>
  );
}
