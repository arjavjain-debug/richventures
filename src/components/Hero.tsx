"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-24 pb-0 bg-purple-bg">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Top row */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-end pb-10">
          {/* Left — headline */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[13px] text-muted mb-6"
            >
              150+ projects delivered
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.08] tracking-tight text-navy"
            >
              go-to-market{" "}
              <span className="text-purple italic">made easy.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-serif)] text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] text-navy mt-2"
            >
              <span className="text-purple">consulting.</span>{" "}
              <span className="text-green">strategy.</span>{" "}
              <span className="text-gold">investments.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full bg-navy text-white pl-6 pr-2 py-2 text-[14px] font-medium transition-all duration-300 hover:bg-navy-mid cursor-pointer"
              >
                Learn About Services
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green text-navy transition-transform duration-300 group-hover:rotate-45">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 text-navy px-5 py-2 text-[14px] font-medium transition-all duration-200 hover:border-purple hover:text-purple cursor-pointer"
              >
                Explore Our Portfolio
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8 text-[14px] text-muted leading-relaxed max-w-md"
            >
              Rich Ventures is a San Francisco based boutique consulting and investment firm
              that focuses on business operations and go-to-market strategy for startups,
              solopreneurs, and small businesses.
            </motion.p>
          </div>

          {/* Right — hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-purple/15 via-green/10 to-orange/10"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="font-[family-name:var(--font-serif)] text-8xl text-purple/20">RV</div>
                <div className="text-[13px] text-muted mt-2 tracking-widest uppercase">Since 2009</div>
              </div>
            </div>
            <div className="absolute top-6 right-6 h-16 w-16 rounded-2xl bg-green/80 flex items-center justify-center">
              <svg className="h-6 w-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="absolute bottom-6 left-6 h-12 w-12 rounded-xl bg-purple/20 flex items-center justify-center">
              <div className="h-6 w-6 rounded-full bg-purple/40" />
            </div>
          </motion.div>
        </div>

        {/* Stats bento row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 border-t border-purple/10"
        >
          {[
            { value: "693", label: "Brand launches & strategies in global markets", accent: true },
            { value: "15+", label: "Years of strategic consulting experience" },
            { value: "$20M+", label: "Revenue scaled across portfolio companies" },
            { value: "100+", label: "Brands trusted with go-to-market execution" },
          ].map((stat, i) => (
            <div
              key={stat.value}
              className={`py-8 pr-8 ${i > 0 ? "border-l border-purple/10 pl-8" : ""}`}
            >
              <div className="flex items-start gap-3">
                <span className={`font-[family-name:var(--font-serif)] text-[clamp(2rem,3vw,3.5rem)] leading-none ${stat.accent ? "text-purple" : "text-navy"}`}>
                  {stat.value}
                </span>
                {stat.accent && (
                  <div className="mt-1 h-8 w-8 rounded-lg bg-gold/20 flex items-center justify-center shrink-0">
                    <svg className="h-4 w-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                )}
              </div>
              <p className="mt-3 text-[12px] text-muted leading-relaxed max-w-[180px]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
