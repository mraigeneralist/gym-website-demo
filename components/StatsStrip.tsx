"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/lib/useCountUp";
import { stats } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/animations";

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, ref] = useCountUp(value, 2000);

  return (
    <div ref={ref} className="text-center px-4 py-6">
      <div className="font-display text-5xl sm:text-6xl text-accent">
        {count}
        <span className="text-3xl sm:text-4xl">{suffix}</span>
      </div>
      <div className="text-xs text-gray-500 uppercase tracking-[0.2em] mt-2 font-body">
        {label}
      </div>
    </div>
  );
}

export default function StatsStrip() {
  return (
    <section className="relative bg-dark-muted border-y border-white/5">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <StatItem {...stat} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
