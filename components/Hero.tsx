"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10"
      >
        {/* Main gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark-muted to-dark" />
        {/* Accent glow */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-accent/10 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[100px]"
        />
        {/* Diagonal line accent */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-accent to-transparent rotate-12 origin-top" />
          <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-accent to-transparent -rotate-12 origin-top" />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-accent text-sm sm:text-base uppercase tracking-[0.3em] font-body font-medium"
          >
            Premium Fitness Experience
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-tight"
          >
            FORGE YOUR
            <br />
            <span className="text-accent">STRONGEST</span>
            <br />
            SELF
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="max-w-xl mx-auto text-gray-400 text-base sm:text-lg font-body leading-relaxed"
          >
            Where ambition meets iron. World-class trainers, cutting-edge
            equipment, and a community that pushes you beyond what you thought
            possible.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#pricing"
              className="bg-accent text-dark font-bold px-8 py-4 rounded-full text-sm uppercase tracking-wider hover:bg-accent-dark transition-all duration-200 hover:scale-105"
            >
              Join Now
            </a>
            <a
              href="#programs"
              className="border border-white/20 text-white font-medium px-8 py-4 rounded-full text-sm uppercase tracking-wider hover:border-accent hover:text-accent transition-all duration-200"
            >
              View Classes
            </a>
          </motion.div>

          {/* Floating Stats */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-8 sm:gap-12 pt-12 sm:pt-20"
          >
            {[
              { number: "2,400+", label: "Active Members" },
              { number: "15+", label: "Expert Trainers" },
              { number: "50+", label: "Weekly Classes" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-center"
              >
                <div className="font-display text-3xl sm:text-4xl text-accent">
                  {stat.number}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-accent rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
