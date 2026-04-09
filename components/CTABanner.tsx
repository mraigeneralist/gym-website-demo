"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function CTABanner() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-accent">
        {/* Animated gradient overlay */}
        <motion.div
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(45deg, transparent 30%, rgba(0,0,0,0.1) 50%, transparent 70%)",
            backgroundSize: "200% 200%",
          }}
        />
        {/* Diagonal lines */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 11px)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-8"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-dark"
          >
            READY TO TRANSFORM?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-dark/70 font-body text-lg max-w-xl mx-auto"
          >
            Start your journey today. Get a free 7-day trial pass and experience
            what makes JERAFIT different.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 px-6 py-4 rounded-full bg-dark/10 border border-dark/20 text-dark placeholder-dark/50 font-body text-sm focus:outline-none focus:border-dark/40 focus:bg-dark/15 transition-all"
            />
            <button className="w-full sm:w-auto bg-dark text-accent font-bold px-8 py-4 rounded-full text-sm uppercase tracking-wider hover:bg-dark-muted transition-all duration-200 hover:scale-105 whitespace-nowrap">
              Get Free Trial
            </button>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="text-dark/50 text-xs font-body"
          >
            No credit card required. Cancel anytime.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
