"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Gem, Gift, Send } from "lucide-react";
import confetti from "canvas-confetti";

gsap.registerPlugin(ScrollTrigger);

// Pill: 109×38, rx=19 (fully rounded ends). Perimeter ≈ 261.4 px
const PILL_PATH = "M 19,0 L 90,0 A 19,19,0,0,1,90,38 L 19,38 A 19,19,0,0,1,19,0 Z";
const PILL_LENGTH = 262;

const ICON_HOVER = { scale: 1.35, rotate: 15 } as const;
const ICON_HOVER_TRANSITION = { type: "spring" as const, stiffness: 420, damping: 14 };

export default function WhatIsAscensionBody() {
  const containerRef = useRef<HTMLDivElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const prizesRectRef = useRef<HTMLSpanElement>(null);
  const prizesWrapperRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const path = circlePathRef.current;
      const rect = prizesRectRef.current;
      if (!path || !rect) return;

      gsap.set(path, {
        strokeDasharray: PILL_LENGTH,
        strokeDashoffset: PILL_LENGTH,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.3,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.fromTo(
        rect,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power2.inOut",
          delay: 0.4,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  function handlePrizesHover() {
    const el = prizesWrapperRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    confetti({
      particleCount: 70,
      spread: 80,
      origin: {
        x: (r.left + r.width / 2) / window.innerWidth,
        y: (r.top + r.height / 2) / window.innerHeight,
      },
      colors: ["#0a3474", "#374d77", "#f8eccb", "#d1eaee", "#e4dfe9", "#fff"],
      startVelocity: 28,
      gravity: 0.85,
      scalar: 0.9,
      ticks: 130,
    });
  }

  return (
    <div ref={containerRef} className="what-is-body">
      <p className="what-is-body__p">
        Ascension is a program where you build{" "}
        <span className="creative-wrapper">
          <svg
            className="creative-pill"
            viewBox="0 0 109 38"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={circlePathRef}
              d={PILL_PATH}
              stroke="#0A3474"
              strokeWidth="1"
            />
          </svg>
          creative
        </span>{" "}
        projects, games, tools, websites, anything, that look as good as they
        work (yes we&apos;re an art program). We give you{" "}
        <span
          ref={prizesWrapperRef}
          className="prizes-wrapper"
          data-cursor="logo"
          onMouseEnter={handlePrizesHover}
        >
          <span
            ref={prizesRectRef}
            className="prizes-rect"
            aria-hidden="true"
            style={{ transformOrigin: "left center" }}
          />
          <span className="prizes-text">prizes</span>
        </span>{" "}
        for shipping, and the top builders earn a free trip to our flagship
        in-person hackathon.
      </p>
      <p className="what-is-body__p">
        Qualify by logging hours on real projects. Every hour earns you gems{" "}
        <motion.span
          className="what-is-inline-icon"
          initial={{ opacity: 0, scale: 0.4, rotate: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          whileHover={ICON_HOVER}
          viewport={{ once: true, margin: "-80px" }}
          transition={ICON_HOVER_TRANSITION}
        >
          <Gem size={21} strokeWidth={1.75} />
        </motion.span>{" "}
        which you can trade them for shop prizes{" "}
        <motion.span
          className="what-is-inline-icon"
          initial={{ opacity: 0, scale: 0.4, rotate: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          whileHover={ICON_HOVER}
          viewport={{ once: true, margin: "-80px" }}
          transition={ICON_HOVER_TRANSITION}
        >
          <Gift size={21} strokeWidth={1.75} />
        </motion.span>
        , a drawing tablet, or a plane ticket{" "}
        <motion.span
          className="what-is-inline-icon"
          initial={{ opacity: 0, scale: 0.4, rotate: -15 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          whileHover={ICON_HOVER}
          viewport={{ once: true, margin: "-80px" }}
          transition={ICON_HOVER_TRANSITION}
        >
          <Send size={21} strokeWidth={1.75} />
        </motion.span>{" "}
        to the event.
      </p>
    </div>
  );
}
