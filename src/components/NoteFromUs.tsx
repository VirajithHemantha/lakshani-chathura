import React from 'react';
import { motion } from 'motion/react';
import { useCoupleOrder, useGuestDisplayName } from '../guest';
import { Divider } from './Ornaments';
import { CoupleName } from './CoupleName';

const PARENTS = {
  bride: <>Mr. Lakshman &amp; Mrs. Nelum</>,
  groom: <>The Late Mr. Peiris &amp; <span className="whitespace-nowrap">Mrs. Mallika</span></>,
};

export const NoteFromUs: React.FC = () => {
  const [first, second] = useCoupleOrder();
  const guestName = useGuestDisplayName();

  return (
    <section
      aria-label="Wedding invitation"
      id="note"
      className="relative py-20 sm:py-28 px-8 sm:px-6 flex justify-center bg-transparent"
    >
      <motion.div
        className="relative w-full max-w-xl flex flex-col items-center text-center text-[#1A1A1A]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        <p className="font-cormorant italic text-[#3A3A3A] text-lg sm:text-xl leading-snug max-w-md">
          “So they are no longer two, but one flesh. Therefore what God has joined together, let no man separate.”
        </p>
        <p className="mt-2 mb-8 font-cinzel tracking-[0.25em] text-xs text-[#8C6A2F]">MATTHEW 19:6</p>

        <p className="font-cormorant italic text-[#3A3A3A] text-xl sm:text-2xl leading-snug">
          With the blessings of our families
        </p>

        <Divider className="my-6" />

        <p className="font-cinzel uppercase tracking-[0.14em] text-[0.95rem] sm:text-lg leading-[1.9]">
          {PARENTS[first]}
          <span className="block font-cormorant italic normal-case tracking-normal text-lg sm:text-xl text-[#555]">
            together with
          </span>
          {PARENTS[second]}
        </p>

        <p className="mt-7 font-cormorant text-lg sm:text-xl leading-relaxed text-[#2A2A2A]">
          request the honour of the presence of
        </p>
        <p className="mt-2 font-cormorant italic font-medium text-[#8C6A2F] text-2xl sm:text-3xl leading-tight">
          {guestName || 'You'}
        </p>
        <p className="mt-2 font-cormorant text-lg sm:text-xl leading-relaxed text-[#2A2A2A]">
          at the marriage of their children
        </p>

        <p className="mt-6 font-names text-gold-foil text-4xl sm:text-5xl leading-[1.25]"><CoupleName side={first} /></p>
        <p className="font-cormorant italic text-3xl sm:text-4xl leading-none">&amp;</p>
        <p className="font-names text-gold-foil text-4xl sm:text-5xl leading-[1.25]"><CoupleName side={second} /></p>

        <Divider className="my-7" />

        <p className="font-cinzel tracking-[0.25em] text-base sm:text-lg">THURSDAY · 21 · 01 · 2027</p>
        <p className="mt-2 font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">St. Anthony's Shrine, Dalupotha</p>

        <p className="mt-7 font-cormorant text-lg sm:text-xl leading-relaxed text-[#555] max-w-md">
          Join us as we celebrate love, laughter and the beginning of a beautiful journey together
        </p>
      </motion.div>
    </section>
  );
};
