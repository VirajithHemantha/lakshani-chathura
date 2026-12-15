import React from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin } from 'lucide-react';

const venues = [
  {
    title: 'Holy Matrimony',
    time: '4.00 PM',
    place: "St. Anthony's Shrine",
    area: 'Dalupotha, Negombo',
    nameStyle: { fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '2rem' } as React.CSSProperties,
    image: '/venue-church.jpg',
    map: 'https://maps.app.goo.gl/9pmMLNr4yzpfcmWm9',
  },
  {
    title: 'Reception',
    time: '6.30 PM Onwards',
    place: 'MAZE',
    area: 'Wennappuwa',
    nameStyle: { fontFamily: "'Cormorant Garamond', serif", letterSpacing: '0.15em', fontSize: '2.2rem' } as React.CSSProperties,
    image: '/venue-maze.jpg',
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

              <p className="mt-8 text-[#1A1A1A] leading-tight" style={v.nameStyle}>{v.place}</p>

              <img
                src={v.image}
                alt={`${v.place}, ${v.area}`}
                loading="lazy"
                className="mt-4 w-full h-auto rounded-sm shadow-md"
              />

              <p className="mt-4 italic text-[1.3rem] text-[#444]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.area}</p>

              <p className="mt-6 text-[1.15rem]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.time}</p>
              <span className="mt-5 h-px w-32 bg-[#A68846]/40" />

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
