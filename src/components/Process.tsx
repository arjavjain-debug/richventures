"use client";

import { motion } from "framer-motion";
import Reveal, { StaggerWrap, fadeUp } from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Introductory Consultation",
    description: "Let's meet to discuss your current situation, your current challenges, and how we can help. When you walk away from this meeting, you should have received a few \"free\" strategies on how you can improve your business on your own (or have us help!).",
  },
  {
    number: "02",
    title: "Consulting Proposal",
    description: "We'll map out a proposal on how we can help you achieve your goals; whether it be a short-term consulting engagement or a long-term partnership. You should have a clear understanding of pricing, services, and goals.",
  },
  {
    number: "03",
    title: "Let's Partner!",
    description: "We're excited to get started to help you focus on your business expansion and growth — we'll bring your vision to life!",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-purple-bg border-t border-purple/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-purple" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple">Steps to Partnering</span>
          </div>
        </Reveal>

        <StaggerWrap className="grid lg:grid-cols-3 gap-8 mt-8">
          {steps.map((step) => (
            <motion.div key={step.number} variants={fadeUp} className="relative group">
              <div className="font-[family-name:var(--font-serif)] text-6xl text-purple/15 mb-4 select-none">
                {step.number}
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-xl text-navy mb-3">
                {step.title}
              </h3>
              <p className="text-[14px] text-muted leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </StaggerWrap>
      </div>
    </section>
  );
}
