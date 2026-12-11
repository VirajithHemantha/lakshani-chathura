import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { motion } from 'motion/react';
import { SectionHeading } from './Ornaments';

interface CountdownProps {
  targetDate: Date;
}

export const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTimeLeft({
        days: Math.max(0, differenceInDays(targetDate, now)),
        hours: Math.max(0, differenceInHours(targetDate, now) % 24),
        minutes: Math.max(0, differenceInMinutes(targetDate, now) % 60),
        seconds: Math.max(0, differenceInSeconds(targetDate, now) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section aria-label="Countdown" id="countdown" className="relative py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeading eyebrow="Counting the days" title="Until We Say I Do" className="mb-10 sm:mb-12" />

        <motion.div
          className="grid grid-cols-4 border-y border-[#A68846]/40 py-6 sm:py-8 bg-[#FBF8F3]/60 backdrop-blur-[2px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {items.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col items-center gap-2 ${i > 0 ? 'border-l border-[#A68846]/30' : ''}`}
            >
              <span
                className="font-cormorant font-medium text-4xl sm:text-6xl leading-none text-[#1A1A1A]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-cinzel uppercase text-[0.6rem] sm:text-xs tracking-[0.25em] text-[#8C6A2F]">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
