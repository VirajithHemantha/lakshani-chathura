import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';
import { FloatingPetals } from './components/FloatingPetals';

import { Countdown } from './components/Countdown';
import { Celebration } from './components/Celebration';
import { NoteFromUs } from './components/NoteFromUs';
import { Timeline } from './components/Timeline';
// Removed Gallery import

import { RSVPForm } from './components/RSVPForm';
import { Footer } from './components/Footer';

import { HeroContent } from './components/HeroContent';
import { CornerFlowers } from './components/CornerFlowers';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminPage } from './components/AdminPage';

function LandingPage() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const weddingDate = new Date('2027-01-21T16:00:00+05:30');

  const startMusic = () => {
    if (audioRef.current && !isMusicPlaying) {
      audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  useEffect(() => {
    const handleInteraction = () => {
      if (audioRef.current && !isMusicPlaying) {
        audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
        setIsMusicPlaying(true);
      }
      // Remove listeners after first successful interaction
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('scroll', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };
  }, [isMusicPlaying]);

  return (
    <div className="relative min-h-screen font-sans selection:bg-[#A68846] selection:text-[#111111] overflow-x-hidden bg-transparent">
      {/* Global background: each half of the border image is pinned to its own side,
          so the flowers are never cropped on phones or stretched on wide screens */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-[#FEFEFE] pointer-events-none">
        {(['left', 'right'] as const).map((side) => (
          <div
            key={side}
            className="absolute inset-y-0"
            style={{
              [side]: 0,
              width: 'min(50%, 29.28vh)', // half of the image's 941:1607 ratio
              backgroundImage: 'url("/Elegant Golden Floral Side Borders.png")',
              backgroundSize: '200% 100%',
              backgroundPosition: `${side} top`,
            }}
          />
        ))}
      </div>

      <FloatingPetals />

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/a-thousand-years.mp3"
        loop
      />

      <main className="relative z-10">
            {/* Music Toggle Button */}
            <button
              onClick={toggleMusic}
              className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[60] w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-md border border-[#A68846]/30 rounded-full flex items-center justify-center text-[#A68846] hover:bg-[#A68846]/20 transition-all active:scale-90 shadow-lg group"
            >
              <div className="absolute inset-0 rounded-full border border-[#A68846]/40 scale-110 group-hover:scale-125 transition-transform" />
              {isMusicPlaying ? <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" /> : <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>

            <HeroContent onStart={startMusic} />

            <NoteFromUs />

            <Timeline />

            <Countdown targetDate={weddingDate} />

            <Celebration />

            <RSVPForm />

            <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/:guestName" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}
