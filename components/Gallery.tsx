"use client";

import { motion } from "framer-motion";
import { galleryItems } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function Gallery() {
  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <div className="text-center space-y-4">
            <motion.p
              variants={fadeUp}
              className="text-accent text-sm uppercase tracking-[0.3em] font-body font-medium"
            >
              Our Space
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-5xl sm:text-7xl tracking-tight"
            >
              THE FLOOR IS YOURS
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="max-w-2xl mx-auto text-gray-400 font-body"
            >
              10,000 sq ft of premium training space designed to inspire your
              best performance.
            </motion.p>
          </div>

          {/* Masonry Grid */}
          <motion.div
            variants={staggerContainer}
            className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className={`group relative ${item.aspect} bg-gradient-to-br ${item.gradient} rounded-xl overflow-hidden border border-white/5 hover:border-accent/20 transition-all duration-300 break-inside-avoid`}
              >
                {/* Subtle texture pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
                      backgroundSize: "20px 20px",
                    }}
                  />
                </div>

                {/* Gym icon/number indicator */}
                <div className="absolute top-4 left-4 font-display text-4xl text-white/10">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Hover overlay with label */}
                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="font-display text-2xl tracking-wider text-white">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
