"use client";

import { motion } from "framer-motion";
import { pricingTiers } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/animations";

function CheckIcon({ included }: { included: boolean }) {
  if (included) {
    return (
      <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 text-gray-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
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
              Membership Plans
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-5xl sm:text-7xl tracking-tight"
            >
              INVEST IN YOURSELF
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="max-w-2xl mx-auto text-gray-400 font-body"
            >
              No hidden fees. No long-term contracts. Just honest pricing for
              an extraordinary experience.
            </motion.p>
          </div>

          {/* Pricing Cards */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center"
          >
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.name}
                variants={fadeUp}
                className={`relative rounded-2xl p-8 ${
                  tier.featured
                    ? "bg-dark-card border-2 border-accent md:scale-105 md:py-12 shadow-lg shadow-accent/5"
                    : "bg-dark-card border border-white/5 hover:border-white/10"
                } transition-all duration-300`}
              >
                {/* Featured badge */}
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-dark text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  {/* Tier name */}
                  <div>
                    <h3 className="font-display text-2xl tracking-wider text-gray-300">
                      {tier.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-body mt-1">
                      {tier.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-6xl text-white">
                      ${tier.price}
                    </span>
                    <span className="text-gray-500 text-sm font-body">
                      /month
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature.text}
                        className={`flex items-center gap-3 text-sm font-body ${
                          feature.included ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        <CheckIcon included={feature.included} />
                        <span className={feature.included ? "" : "line-through"}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className={`w-full py-3.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                      tier.featured
                        ? "bg-accent text-dark hover:bg-accent-dark hover:scale-105"
                        : "border border-white/10 text-white hover:border-accent hover:text-accent"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
