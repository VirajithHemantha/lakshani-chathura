import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCoupleOrder } from '../guest';
import { CoupleName } from './CoupleName';

const VIDEO_SRC = '/hero-intro.mp4';
const FIRST_FRAME_SRC = '/hero-first-frame.jpg';
const LAST_FRAME_SRC = '/hero-last-frame.jpg';
// Safety net after tapping: if the video stalls, still reveal the names.
const FALLBACK_MS = 9000;

interface HeroContentProps {
  /** Called on the first tap — used to start the background music. */
  onStart?: () => void;
}

export const HeroContent: React.FC<HeroContentProps> = ({ onStart }) => {
  const [first, second] = useCoupleOrder();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [videoDone, setVideoDone] = useState(false);
  // True once the video has painted real frames, so the closed-door still can go.
  const [videoMoving, setVideoMoving] = useState(false);
  // True only if the video could not play through; it then fades to the last frame.
  const [videoFailed, setVideoFailed] = useState(false);

  const skipVideo = () => {
    setVideoFailed(true);
    setVideoDone(true);
  };

  // Keep the page locked on the intro until the doors have opened.
  // Always open at the top (the browser would otherwise restore the old scroll
  // position on reload and leave the guest stuck below the locked intro).
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (videoDone) {
      document.body.style.overflow = '';
      root.style.overflow = '';
      return;
    }
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      root.style.overflow = '';
    };
  }, [videoDone]);

  useEffect(() => {
    if (!started || videoDone) return;
    const t = window.setTimeout(skipVideo, FALLBACK_MS);
    return () => window.clearTimeout(t);
  }, [started, videoDone]);

  const handleTap = () => {
    if (started) return;
    setStarted(true);
    onStart?.();
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play().catch(skipVideo);
    } else {
      skipVideo();
    }
  };

  return (
    <section
      aria-label="Hero — Lakshani and Chathura"
      className={`relative h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#F7F2EC] ${started ? '' : 'cursor-pointer'}`}
      onClick={handleTap}
    >
      {/* Soft lace backdrop visible on wide screens around the portrait frame */}
      <img
        src="/rose-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-60 blur-[2px] scale-105"
      />

      {/* Portrait stage: full-bleed on phones, centred 9:16 card on larger screens */}
      <div className="relative w-full h-full md:w-auto md:aspect-[9/16] md:shadow-[0_30px_80px_rgba(80,60,30,0.25)] [container-type:size]">
        {/* Open-door still: always loaded at the bottom, seen only if the video fails */}
        <img
          src={LAST_FRAME_SRC}
          alt="Ivory pearl-flower frame"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        {/* Closed-door still: only until the video is moving, so it can never show again at the end */}
        {!videoMoving && !videoDone && (
          <img
            src={FIRST_FRAME_SRC}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
        )}

        {/* The finished video stays in place, resting on its own final frame */}
        <AnimatePresence>
          {!videoFailed && (
            <motion.video
              key="hero-video"
              ref={videoRef}
              src={VIDEO_SRC}
              poster={FIRST_FRAME_SRC}
              className="absolute inset-0 w-full h-full object-cover"
              muted
              playsInline
              preload="auto"
              onEnded={() => setVideoDone(true)}
              onTimeUpdate={(e) => {
                if (e.currentTarget.currentTime > 0) setVideoMoving(true);
              }}
              onError={skipVideo}
              exit={{ opacity: 0, transition: { duration: 0.8 } }}
            />
          )}
        </AnimatePresence>

        {/* Tap hint — shown until the intro is started */}
        <AnimatePresence>
          {!started && (
            <motion.div
              key="tap-hint"
              className="absolute inset-x-0 bottom-[9cqh] z-10 flex flex-col items-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              <motion.span
                className="font-cinzel uppercase tracking-[0.4em] text-[clamp(0.65rem,3cqw,0.85rem)] text-[#1A1A1A] bg-[#FBF8F3]/80 px-5 py-2 border border-[#A68846]/50"
                animate={{ opacity: [1, 0.45, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Tap to open
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Names — revealed only after the video has finished */}
        <AnimatePresence>
          {videoDone && (
            <motion.div
              key="names"
              className="absolute inset-0 z-10 flex items-center justify-center px-[14%] text-center"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35, delayChildren: 0.4 } } }}
            >
              <h1 className="flex flex-col items-center">
                <motion.span
                  variants={fade}
                  className="font-cinzel text-[#1A1A1A] uppercase tracking-[0.45em] text-[clamp(0.55rem,2.5cqw,0.8rem)] mb-[3cqh]"
                >
                  The Wedding Of
                </motion.span>

                <motion.span
                  variants={fade}
                  className="font-names text-gold-foil leading-[1.15] tracking-[0.04em] text-[clamp(2rem,11cqw,4.2rem)]"
                >
                  <CoupleName side={first} />
                </motion.span>

                <motion.span
                  variants={fade}
                  className="flex items-center gap-3 my-[1cqh]"
                  aria-label="and"
                >
                  <span className="h-px w-[10cqw] bg-gradient-to-r from-transparent to-[#A68846]" />
                  <span className="font-cormorant italic text-[#1A1A1A] text-[clamp(1.1rem,6cqw,2.2rem)]">&amp;</span>
                  <span className="h-px w-[10cqw] bg-gradient-to-l from-transparent to-[#A68846]" />
                </motion.span>

                <motion.span
                  variants={fade}
                  className="font-names text-gold-foil leading-[1.15] tracking-[0.04em] text-[clamp(2rem,11cqw,4.2rem)]"
                >
                  <CoupleName side={second} />
                </motion.span>

                <motion.span
                  variants={fade}
                  className="mt-[4cqh] font-cinzel text-[#1A1A1A] tracking-[0.4em] text-[clamp(0.7rem,3.2cqw,1rem)]"
                >
                  21 · 01 · 2027
                </motion.span>
                <motion.span
                  variants={fade}
                  className="mt-[1.2cqh] font-cormorant italic text-[#3A3A3A] tracking-[0.12em] text-[clamp(0.8rem,3.6cqw,1.15rem)]"
                >
                  St. Anthony's Shrine, Dalupotha
                </motion.span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll cue */}
        {videoDone && (
          <motion.div
            className="absolute bottom-[3cqh] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
            aria-hidden="true"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
          >
            <div className="w-px h-7" style={{ background: 'linear-gradient(180deg, transparent, rgba(166,136,70,0.7))' }} />
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
              <path d="M1 1L7 7L13 1" stroke="#A68846" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const fade = {
  hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: 'easeOut' as const } },
};
