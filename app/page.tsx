"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "./components/button";
import { Spinner } from "./components/spinner";
import SplitText from "./components/SplitText";
import StartingAnimation from "./components/startingAnimation";
import ParallaxBackground from "./components/ParallaxBackground";
import WhatIsAscensionBody from "./components/WhatIsAscensionBody";
import "./components/landing.css";

type EmailStatus = "idle" | "checking" | "valid" | "invalid";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<EmailStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);
  const checkId = useRef(0);

  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  async function validate(value: string): Promise<boolean> {
    const id = ++checkId.current;
    setStatus("checking");
    setError(null);
    const res = await fetch("/api/validate-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: value }),
    });
    const data = (await res.json()) as
      | { valid: true }
      | { valid: false; reason: string };
    if (id !== checkId.current) return data.valid;
    if (data.valid) {
      setStatus("valid");
      setError(null);
      return true;
    }
    setStatus("invalid");
    setError(data.reason);
    return false;
  }

  return (
    <main className="landing-page min-h-screen">
      <ParallaxBackground />
      <Button
        asChild
        className="cta-secondary-button"
        variant="ctaSecondary"
        size="ctaSecondary"
      >
        <a href="/login">login →</a>
      </Button>

      <Image
        className="landing-page__logo"
        src="/heroLogo.avif"
        alt="Ascension"
        width={1048}
        height={313}
        unoptimized
      />

      <h1 className="landing-page__headline">
        {animationDone && (
          <>
            <SplitText
              text="make projects ✦ "
              tag="span"
              className="landing-page__headline-part"
              splitType="chars"
              ease="power3.out"
              delay={30}
              duration={0.5}
              textAlign="center"
              overflowVisible
            />
            {" "}
            <SplitText
              text="get prizes."
              tag="span"
              className="landing-page__headline-part-italic"
              splitType="chars"
              ease="power3.out"
              delay={30}
              duration={0.5}
              textAlign="center"
              overflowVisible
              startDelay={0.48}
            />
          </>
        )}
      </h1>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (submitting) return;
          setSubmitting(true);
          try {
            const ok = status === "valid" ? true : await validate(email);
            if (!ok) {
              toast.error(error ?? "Please enter a valid email.");
              return;
            }
            const res = await fetch("/api/rsvp", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            const data = (await res.json()) as {
              success: boolean;
              error?: string;
            };
            if (data.success) {
              toast.success("RSVP email sent");
              setEmail("");
              setStatus("idle");
            } else {
              toast.error(data.error ?? "Something went wrong. Try again.");
            }
          } finally {
            setSubmitting(false);
          }
        }}
      >
        <div
          className="cta-email"
          role="group"
          aria-label="Email call to action"
        >
          <div className="cta-email__field-wrap">
            <input
              className="cta-email__input"
              type="email"
              name="email"
              placeholder="Enter your email"
              aria-label="Email"
              aria-invalid={status === "invalid"}
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") {
                  setStatus("idle");
                  setError(null);
                }
              }}
              onBlur={(e) => {
                const value = e.target.value.trim();
                if (!value) return;
                void validate(value);
              }}
            />
            <div className="cta-email__noise" aria-hidden="true" />
          </div>
          <Image
            className="cta-email__ornament cta-email__ornament--left"
            src="/inputScrollTexture.svg"
            alt=""
            aria-hidden="true"
            width={86}
            height={40}
            unoptimized
          />
          <Image
            className="cta-email__ornament cta-email__ornament--right"
            src="/inputScrollTexture.svg"
            alt=""
            aria-hidden="true"
            width={86}
            height={40}
            unoptimized
          />
        </div>

        {error ? (
          <p className="cta-email__error" role="alert" aria-live="polite">
            {error}
          </p>
        ) : null}

        <div className="cta-button-anchor">
          <Button
            className="cta-button"
            variant="cta"
            type="submit"
            disabled={submitting || status === "checking"}
          >
            {submitting ? <Spinner /> : "Await your Ascension →"}
          </Button>
        </div>
      </form>

<div className="content-card">
        <Image
          className="content-card__texture"
          src="/universalTexture.svg"
          alt=""
          aria-hidden="true"
          fill
          unoptimized
        />
        <div className="content-card__inner">
          <Image
            className="content-card__inner-texture"
            src="/universalTexture.svg"
            alt=""
            aria-hidden="true"
            fill
            unoptimized
          />
        </div>
      </div>

      <div className="content-card-purple">
        <Image
          className="content-card-purple__texture"
          src="/universalTexture.svg"
          alt=""
          aria-hidden="true"
          fill
          unoptimized
        />
      </div>

      <div className="content-card-cream">
        <SplitText
          tag="h2"
          className="content-card-cream__title"
          splitType="chars"
          ease="power3.out"
          delay={30}
          duration={0.5}
          textAlign="left"
          overflowVisible
        >
          <span className="content-card-cream__title-italic">What</span>
          <span className="content-card-cream__title-normal">is Ascension?</span>
        </SplitText>
        <WhatIsAscensionBody />
        <Image
          className="content-card-cream__texture"
          src="/universalTexture.svg"
          alt=""
          aria-hidden="true"
          fill
          unoptimized
        />
      </div>

      <SplitText
        tag="h2"
        className="how-does-it-work-title"
        splitType="chars"
        ease="power3.out"
        delay={30}
        duration={0.5}
        textAlign="center"
        overflowVisible
      >
        <span className="how-does-it-work-title-normal">How does this </span>
        <span className="how-does-it-work-title-italic">work?</span>
      </SplitText>

      <div className="landing-page__color-overlay" aria-hidden="true" />
      <div className="landing-page__noise-overlay" aria-hidden="true" />

      <StartingAnimation onRevealHeadline={() => setAnimationDone(true)} />
    </main>
  );
}
