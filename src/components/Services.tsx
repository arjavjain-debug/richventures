"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal, { StaggerWrap, fadeUp } from "./Reveal";

const cards = [
  {
    title: "Consulting",
    description: "Regardless of the challenges that arise in your go-to-market strategy, our extensive experience enables us to develop and execute effective solutions. We have successfully guided companies of all sizes.",
    color: "bg-purple",
  },
  {
    title: "Marketing Subscription",
    description: "Our all-access subscription covers everything from social media and newsletters to TV ads, billboards, and direct mail for $999/month annually. No hourly rates, just transparent pricing.",
    color: "bg-green",
  },
  {
    title: "Investing",
    description: "We specialize in developing and executing targeted strategies to connect you with relevant investors. We've partnered with top VCs like a16z, YC, Tiger, Paradigm, and more!",
    color: "bg-orange",
  },
];

const accordion = [
  { id: "01", title: "Consulting", content: "Regardless of the challenges that arise in your go-to-market strategy, our extensive experience enables us to develop and execute effective solutions. We have successfully guided companies of all sizes - from startups with 1-2 employees to established organizations, ensuring you're fully supported at every step." },
  { id: "02", title: "Marketing Subscription", content: "Most business owners didn't start their companies to handle marketing strategies — and you shouldn't have to. Leave it to us - our all-access subscription covers everything from social media and newsletters to TV ads, billboards, and direct mail for $999/month annually. No hourly rates, just transparent pricing." },
  { id: "03", title: "Investing", content: "We specialize in developing, planning, and executing targeted strategies to connect you with relevant investors and leverage our network. Rich Ventures has an investment arm dedicated to investing in early-stage startups to drive strategic growth; we've partnered with top VCs like a16z, YC, Tiger, Paradigm, and more!" },
];

export default function Services() {
  const [openId, setOpenId] = useState<string | null>("02");

  return (
    <section id="services" className="bg-white">
      {/* Section header */}
      <div className="pt-20 pb-6 border-t border-gray-200">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-purple" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple">Strategic Services</span>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-navy mb-4">
              we get hired to fix{" "}
              <span className="text-purple">go-to-market</span> challenges
            </h2>
          </Reveal>
        </div>
      </div>

      {/* Cards */}
      <div className="pb-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <StaggerWrap className="grid md:grid-cols-3 gap-6">
            {cards.map((card) => (
              <motion.div key={card.title} variants={fadeUp} className="group">
                <div className={`h-2 w-10 rounded-full ${card.color} mb-6 transition-all duration-300 group-hover:w-16`} />
                <h3 className="font-[family-name:var(--font-serif)] text-xl text-navy mb-3">{card.title}</h3>
                <p className="text-[14px] text-muted leading-relaxed mb-5">{card.description}</p>
                <a href="#contact" className="inline-flex items-center gap-2 text-[13px] font-semibold text-purple cursor-pointer group/link">
                  Learn more
                  <svg className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </motion.div>
            ))}
          </StaggerWrap>
        </div>
      </div>

      {/* Accordion */}
      <div className="py-24 border-t border-gray-200">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left text */}
            <Reveal>
              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-navy">
                At our agency, we don&apos;t do templates.{" "}
                <span className="font-[family-name:var(--font-sans)] font-normal text-muted">
                  Every project starts from zero and ends with impact.
                </span>
              </h2>
            </Reveal>

            {/* Right accordion */}
            <div className="border-t border-gray-200">
              {accordion.map((item) => (
                <div key={item.id} className="border-b border-gray-200">
                  <button
                    onClick={() => setOpenId(openId === item.id ? null : item.id)}
                    className="w-full flex items-center justify-between py-5 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-6">
                      <span className={`text-[12px] font-medium tabular-nums ${openId === item.id ? "text-purple" : "text-gray-400"}`}>{item.id}</span>
                      <span className={`text-[15px] font-medium transition-colors duration-200 ${
                        openId === item.id ? "text-navy" : "text-muted group-hover:text-navy"
                      }`}>
                        {item.title}
                      </span>
                    </div>
                    <motion.svg
                      animate={{ rotate: openId === item.id ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`h-4 w-4 shrink-0 ${openId === item.id ? "text-purple" : "text-gray-400"}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </motion.svg>
                  </button>

                  <AnimatePresence initial={false}>
                    {openId === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-[42px]">
                          <p className="text-[14px] text-muted leading-relaxed max-w-md mb-4">
                            {item.content}
                          </p>
                          <a href="#contact" className="inline-flex items-center gap-2 text-[13px] font-semibold text-purple cursor-pointer">
                            Learn more
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                            </svg>
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
