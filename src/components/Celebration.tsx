import React from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin } from 'lucide-react';

const venues = [
  {
    title: 'Holy Matrimony',
    time: '4.00 PM',
    place: "St. Anthony's Shrine",
    area: 'Dalupotha',
    image: '/WhatsApp Image 2026-12-07 at 09.41.20 (3).jpeg',
    map: 'https://maps.app.goo.gl/9pmMLNr4yzpfcmWm9',
  },
  {
    title: 'Reception',
    time: '6.30 PM Onwards',
    place: 'Maze – Glass House Venue',
    area: 'Colombo Main Road, Wennappuwa',
    image: '/WhatsApp Image 2026-12-07 at 09.41.20.jpeg',
    map: 'https://maps.app.goo.gl/frW2ESnMTDDmKwY66',
  },
];

const HeartDivider = () => (
  <div className="flex items-center justify-center gap-3" aria-hidden="true">
    <span className="h-px w-14 bg-[#A68846]/50" />
    <Heart className="w-4 h-4 text-[#A68846] fill-[#A68846]" />
    <span className="h-px w-14 bg-[#A68846]/50" />
  </div>
);

export const Celebration: React.FC = () => {
  return (
    <section aria-label="Celebration details" id="celebration" className="relative py-16 sm:py-24 px-6 bg-transparent">
      <div className="mx-auto max-w-md flex flex-col gap-16">
        {venues.map((v) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="relative rounded-t-full border border-[#A68846]/40 p-2"
          >
            {/* Inner arch line */}
            <div className="rounded-t-full border border-[#A68846]/30 bg-[#FBF8F3]/55 backdrop-blur-[1px] px-6 pt-20 pb-10 flex flex-col items-center text-center text-[#1A1A1A]">
              <h3 className="uppercase tracking-[0.12em] text-[1.7rem] leading-tight text-[#8C6A2F]" style={{ fontFamily: "Cinzel, serif" }}>
                {v.title}
              </h3>
              <div className="mt-4"><HeartDivider /></div>

              <img
                src={v.image}
                alt={`${v.place}, ${v.area}`}
                loading="lazy"
                className="mt-8 w-full max-w-[300px] aspect-[4/3] object-cover"
                style={{
                  WebkitMaskImage: 'radial-gradient(ellipse 72% 72% at center, #000 58%, transparent 100%)',
                  maskImage: 'radial-gradient(ellipse 72% 72% at center, #000 58%, transparent 100%)',
                }}
              />

              <p className="mt-6 text-[1.15rem]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.time}</p>
              <span className="mt-5 h-px w-32 bg-[#A68846]/40" />

              <MapPin className="mt-5 w-6 h-6 text-[#A68846]" strokeWidth={1.5} />
              <p className="mt-3 font-bold text-[1.35rem]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.place}</p>
              <p className="mt-2 text-[1.1rem] text-[#555]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.area}</p>

              <a
                href={v.map}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 px-10 py-3.5 rounded-full border border-[#A68846] text-[#8C6A2F] text-[0.8rem] font-bold uppercase tracking-[0.2em] bg-[#FBF8F3]/80 hover:bg-[#A68846] hover:text-white transition-colors duration-300"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                <MapPin className="w-4 h-4" strokeWidth={1.6} />
                View Location
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
