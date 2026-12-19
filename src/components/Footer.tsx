import React from 'react';
import { Divider } from './Ornaments';
import { BRIDE_NAME, GROOM_NAME } from '../wedding';
import { useCoupleOrder } from '../guest';

export const Footer: React.FC = () => {
  const [first] = useCoupleOrder();
  const names = first === 'groom' ? [GROOM_NAME, BRIDE_NAME] : [BRIDE_NAME, GROOM_NAME];

  return (
    <footer aria-label="Footer" className="relative py-20 sm:py-28 px-8 sm:px-6 text-center bg-transparent">
      <div className="relative mx-auto max-w-lg">
        <Divider className="mb-6" />

        <h2 className="font-script text-gold-foil text-[2.1rem] sm:text-[2.6rem] leading-[1.2] tracking-normal">
          With Love, Until Then
        </h2>
        <p className="mt-3 font-cormorant italic text-2xl sm:text-3xl text-[#1A1A1A]">{names[0]} &amp; {names[1]}</p>
        <p className="mt-2 font-cinzel tracking-[0.35em] text-sm text-[#555]">21 · 01 · 2027</p>

        <Divider className="mt-8" />

        <p className="mt-10 font-cormorant text-base text-[#555]">
          Want a beautiful wedding website like this? Create yours with{' '}
          <a
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#8C6A2F] underline underline-offset-4 decoration-[#A68846]/50 hover:text-[#1A1A1A] transition-colors"
            href="https://wa.me/94707819074"
          >
            invitemint
          </a>
        </p>
      </div>
    </footer>
  );
};
