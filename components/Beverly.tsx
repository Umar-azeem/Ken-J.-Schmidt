"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link"; // Fixed import path
import { Button } from "./ui/button";

export default function Beverly() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // Only run if the video exists in the DOM and hasn't errored
    const video = videoRef.current;
    if (!video || videoError) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => setVideoError(true));
    }

    const handleCanPlay = () => setIsVideoLoaded(true);
    const handleError = () => setVideoError(true);

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("error", handleError);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("error", handleError);
    };
  }, [videoError]);

  return (
    <main className="relative w-full min-h-screen overflow-hidden">
      {/* ── BACKGROUND (video on desktop, image on mobile) ── */}

      {/* Mobile: static image */}
      <div className="md:hidden absolute inset-0 z-0">
        <Image
          src="/img/wpr.webp"
          alt="Los Angeles skyline"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Desktop: background video */}
      <div className="hidden md:block absolute inset-0 z-0">
        {videoError ? (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url("/img/wpr.webp")' }}
          >
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
                isVideoLoaded ? "opacity-100" : "opacity-0"
              }`}
              autoPlay
              loop
              muted
              playsInline
              poster="/img/wpr.webp" // Fixed poster path (should be an image, not .mp4)
            >
              <source src="/img/sec.mp4" type="video/mp4" />
            </video>
            {!isVideoLoaded && (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("/img/wpr.webp")' }}
              />
            )}
          </>
        )}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      </div>

      {/* ── MOBILE LAYOUT ── */}
      <div className="md:hidden relative z-10 flex flex-col min-h-screen">
        {/* Top: image fixed height */}
        <div className="relative w-full h-[220px]">
          <Image
            src="/img/wpr.webp"
            alt="Los Angeles skyline"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Bottom: white bg, centered content */}
        <div className="flex-1 bg-white px-6 py-10 text-center flex flex-col items-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-700 mb-4">
            Serving the Greater Chicago, Illinois, Wisconsin and many other eligible states
          </p>

          <h2 className="text-[#236193] text-3xl font-bold tracking-wide uppercase leading-tight mb-6">
            Service Area: Illinois, Wisconsin and many other eligible states
          </h2>

          <p className="text-slate-600 text-sm leading-relaxed mb-4 max-w-sm">
            Every home has a story, and your mortgage should support the one
            you're creating. ken j, we don't just offer loans. We offer
            guidance, built around your goals, your timeline and your life.
            every stage of homeownership. Complex and high-value transactions,
            our team helps borrowers find the right financing fit.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed mb-4 max-w-sm">
            Learn more about our .
          </p>

          <p className="text-slate-600 text-sm mb-8 max-w-sm">
            Learn more about working with a{" "}
            <span className="underline font-semibold cursor-pointer text-slate-800">
              Illinois Banker
            </span>
            .
          </p>

          {/* Fixed nested button/link error using asChild */}
          <Button
            asChild
            className="border-1 border-x-4 bg-transparent border-black hover:bg-[#1a4a70] text-black hover:text-white hover: px-10 py-7 text-lg rounded-none"
          >
            <Link href="/mortgage" className="text-black hover:text-white">
              LEARN MORE
            </Link>
          </Button>
        </div>
      </div>

      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden md:flex relative z-10 min-h-screen items-center justify-end">
        <div className="w-full max-w-[460px] mr-0 lg:mr-16 xl:mr-24 bg-[#1e3f5c]/85 backdrop-blur-sm p-10 lg:p-12">
          <h2 className="text-white text-xl lg:text-2xl font-bold tracking-wider uppercase leading-tight mb-4">
            MORTGAGE SOLUTIONS
            <br />
            FOR EVERY BORROWER
          </h2>

          <p className="text-[#5bb8f5] text-lg lg:text-xl font-bold tracking-wider uppercase mb-6">
            Your home. Your story.
          </p>

          <p className="text-slate-200 text-sm leading-relaxed mb-4">
            Every home has a story, and your mortgage should support the one
            you're creating. we don't just offer loans. We offer guidance, built
            around your goals, your timeline and your life.{" "}
            <strong className="text-white">every stage of homeownership</strong>
            .
          </p>

          <p className="text-slate-200 text-sm mb-8">Learn more about our .</p>

          <Link href="/mortgage">
            <button className="border border-white text-white text-xs font-bold tracking-widest uppercase px-10 py-4 hover:bg-white hover:text-[#1e3f5c] transition-colors w-full">
              mortgage programs
            </button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes slowZoom {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.05);
          }
        }
        video {
          animation: slowZoom 20s ease-in-out infinite alternate;
        }
      `}</style>
    </main>
  );
}
