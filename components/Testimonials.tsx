"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function TestimonialCard({
  name,
  rating,
  quote,
  duration,
}: {
  name: string;
  rating: number;
  quote: string;
  duration: string;
}) {
  return (
    <div className="flex-shrink-0 w-[340px] bg-dark-card border border-white/5 rounded-xl p-6 space-y-4 hover:border-accent/10 transition-colors duration-300">
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
      <p className="text-gray-300 text-sm font-body leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <p className="text-white font-medium font-body text-sm">{name}</p>
        <p className="text-gray-500 text-xs font-body">{duration}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="py-24 sm:py-32 bg-dark-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-12"
        >
          <div className="text-center space-y-4">
            <motion.p
              variants={fadeUp}
              className="text-accent text-sm uppercase tracking-[0.3em] font-body font-medium"
            >
              Testimonials
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-5xl sm:text-7xl tracking-tight"
            >
              REAL RESULTS
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="max-w-2xl mx-auto text-gray-400 font-body"
            >
              Don&apos;t take our word for it. Hear from the people who live it
              every day.
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Marquee Row 1 */}
      <div className="mt-12 space-y-6">
        <div className="flex gap-6 marquee-track animate-marquee">
          {doubled.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} {...t} />
          ))}
        </div>

        {/* Marquee Row 2 - reverse direction */}
        <div className="flex gap-6 marquee-track animate-marquee-reverse">
          {[...doubled].reverse().map((t, i) => (
            <TestimonialCard key={`row2-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
