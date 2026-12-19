import React, { useState } from 'react';
import { submitToGoogleSheet } from '../googleSheets';
import { useCoupleOrder, useGuestDisplayName } from '../guest';
import { SectionHeading } from './Ornaments';

const CONTACTS = {
  bride: { name: 'Lakshani', tel: '+94770672075', label: '077 067 2075' },
  groom: { name: 'Chathura', tel: '+94715833900', label: '071 583 3900' },
};

export const RSVPForm: React.FC = () => {
  const [first, second] = useCoupleOrder().map((side) => CONTACTS[side]);
  const initialName = useGuestDisplayName();

  const [name, setName] = useState(initialName);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRSVP = async (status: 'Accepts' | 'Declines') => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('rsvp', { 
        name, 
        status, 
        submittedAt: new Date().toISOString() 
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Failed to submit RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="rsvp" aria-label="RSVP" className="py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="mx-auto max-w-xl text-center text-[#1A1A1A]">
        <SectionHeading eyebrow="RSVP" title="Kindly Respond" className="mb-8" />

        <p className="font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">
          {first.name} – <a href={`tel:${first.tel}`} className="whitespace-nowrap underline decoration-[#A68846]/50">{first.label}</a>
          <span className="mx-2 text-[#A68846]">|</span>
          {second.name} – <a href={`tel:${second.tel}`} className="whitespace-nowrap underline decoration-[#A68846]/50">{second.label}</a>
        </p>

        <div className="mt-10 sm:mt-12">
          {submitted ? (
            <div className="mx-auto max-w-sm px-6 py-8 border border-[#A68846]/50 bg-[#FBF8F3]/85 outline outline-1 outline-offset-[6px] outline-[#A68846]/25">
              <p className="font-script text-gold-foil text-[2.1rem] leading-[1.2]">Thank you</p>
              <p className="mt-2 font-cormorant italic text-lg text-[#3A3A3A]">Your response has been recorded.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6 items-center w-full max-w-xs mx-auto">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="w-full bg-transparent border-b border-[#A68846] text-center text-[#1A1A1A] pb-2 font-cormorant italic text-xl focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[#1A1A1A]/40"
                disabled={isSubmitting}
              />
              {error && <p className="-mt-3 font-cormorant italic text-base text-[#9B2C2C]">{error}</p>}
              <div className="flex flex-col items-center gap-3 w-full mt-2">
                <button
                  type="button"
                  onClick={() => handleRSVP('Accepts')}
                  disabled={isSubmitting}
                  className="w-full py-4 font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#1A1A1A] text-[#F3E7C9] border border-[#1A1A1A] hover:bg-[#A68846] hover:border-[#A68846] hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? 'Submitting…' : 'Joyfully Accepts'}
                </button>
                <button
                  type="button"
                  onClick={() => handleRSVP('Declines')}
                  disabled={isSubmitting}
                  className="w-full py-4 font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#FBF8F3]/70 text-[#1A1A1A] border border-[#A68846] hover:bg-[#FBF8F3] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? 'Submitting…' : 'Regretfully Declines'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
