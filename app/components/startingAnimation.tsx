"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";

const HERO_TOP = 145;
const LOGO_W = 1048;
const LOGO_H = 313;
const START_Y_OFFSET = -900;
const ABOVE_REST_Y_OFFSET = -120;
const START_SCALE = 0.7;
const SLOW_FAST_SLOW = "power3.inOut";

interface StartingAnimationProps {
  onComplete?: () => void;
  onRevealHeadline?: () => void;
}

export default function StartingAnimation({
  onComplete,
  onRevealHeadline,
}: StartingAnimationProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const blueRef = useRef<HTMLDivElement>(null);
  const bgWipeRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const wrapper = wrapperRef.current;
    const blue = blueRef.current;
    const bgWipe = bgWipeRef.current;

    if (!overlay || !wrapper || !blue || !bgWipe) return;

    const root = document.documentElement;
    const body = document.body;
    const previousScrollRestoration = window.history.scrollRestoration;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverscrollBehavior = root.style.overscrollBehavior;
    const previousBodyOverscrollBehavior = body.style.overscrollBehavior;

    const unlockScroll = () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      root.style.overscrollBehavior = previousRootOverscrollBehavior;
      body.style.overscrollBehavior = previousBodyOverscrollBehavior;
      window.history.scrollRestoration = previousScrollRestoration;
    };

    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    gsap.set(wrapper, {
      xPercent: -50,
      y: START_Y_OFFSET,
      scale: START_SCALE,
      transformOrigin: "50% 50%",
    });

    gsap.set(blue, { clipPath: "inset(0 0 0 0%)" });

    gsap.set(bgWipe, {
      scaleX: 1,
      transformOrigin: "100% 50%",
    });

    const tl = gsap.timeline({
      onComplete: () => {
        unlockScroll();
        setHidden(true);
        onComplete?.();
      },
    });

    tl.to(wrapper, {
      y: ABOVE_REST_Y_OFFSET,
      duration: 2.4,
      ease: SLOW_FAST_SLOW,
    })
      .addLabel("grow", "+=0.2")
      .to(
        wrapper,
        {
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: SLOW_FAST_SLOW,
        },
        "grow",
      )
      .to(
        blue,
        {
          clipPath: "inset(0 0 0 100%)",
          duration: 1.4,
          ease: SLOW_FAST_SLOW,
        },
        "grow",
      )
      .to(
        bgWipe,
        {
          scaleX: 0,
          duration: 1.4,
          ease: SLOW_FAST_SLOW,
        },
        "grow",
      )
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0,
          ease: "power2.inOut",
        },
        "+=0.25",
      )
      .call(() => {
        onRevealHeadline?.();
      }, undefined, "grow+=0.5");

    return () => {
      tl.kill();
      unlockScroll();
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      <div
        ref={bgWipeRef}
        className="absolute inset-0"
        style={{ backgroundColor: "#F8F5E9" }}
      />
      <div
        ref={wrapperRef}
        className="absolute left-1/2"
        style={{
          top: `${HERO_TOP}px`,
          width: `${LOGO_W}px`,
          height: `${LOGO_H}px`,
          aspectRatio: "298 / 89",
        }}
      >
        <Image
          src="/heroLogo.png"
          alt=""
          aria-hidden
          width={LOGO_W}
          height={LOGO_H}
          draggable={false}
          className="block select-none"
          style={{
            width: `${LOGO_W}px`,
            height: `${LOGO_H}px`,
            aspectRatio: "298 / 89",
          }}
          unoptimized
        />
        <div
          ref={blueRef}
          className="absolute inset-0"
          style={{
            backgroundColor: "#303A9F",
            WebkitMaskImage: "url('/heroLogo.png')",
            maskImage: "url('/heroLogo.png')",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
      </div>
    </div>
  );
}
