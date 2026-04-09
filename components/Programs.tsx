"use client";

import { motion } from "framer-motion";
import { programs } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function Programs() {
  return (
    <section id="programs" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center space-y-4">
            <motion.p
              variants={fadeUp}
              className="text-accent text-sm uppercase tracking-[0.3em] font-body font-medium"
            >
              Our Programs
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-5xl sm:text-7xl tracking-tight"
            >
              TRAIN YOUR WAY
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="max-w-2xl mx-auto text-gray-400 font-body"
            >
              Six signature programs designed to challenge every fiber of your
              being. Whatever your goal, we have the path to get you there.
            </motion.p>
          </div>

          {/* Program Grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {programs.map((program) => (
              <motion.div
                key={program.name}
                variants={fadeUp}
                className="group relative bg-dark-card border border-white/5 rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-accent/20 transition-all duration-300"
              >
                {/* Card Image Placeholder */}
                <div
                  className={`h-48 bg-gradient-to-br ${program.gradient} flex items-center justify-center relative overflow-hidden`}
                >
                  <span className="text-5xl opacity-60 group-hover:scale-110 transition-transform duration-500">
                    {program.icon}
                  </span>
                  {/* Duration badge */}
                  <span className="absolute top-4 right-4 bg-dark/80 backdrop-blur-sm text-accent text-xs font-bold px-3 py-1 rounded-full border border-accent/20">
                    {program.duration}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-3">
                  <h3 className="font-display text-2xl tracking-wider">
                    {program.name}
                  </h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">
                    {program.description}
                  </p>
                  <div className="pt-2">
                    <button className="text-accent text-sm font-medium uppercase tracking-wider hover:text-accent-dark transition-colors group-hover:translate-x-1 inline-flex items-center gap-2 transition-transform duration-200">
                      Book Now
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
