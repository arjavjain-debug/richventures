"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote: "The RV team helped us refine our email campaigns, resulting in a huge increase in our restaurant revenue. They introduced our restaurant on platforms like Toast, UberEats, and DoorDash greatly increasing the reach of our restaurant.",
    name: "Patrick Lu",
    role: "Owner & Operator",
    initials: "PL",
    stat: "+3x",
    statLabel: "Increase in Revenue",
  },
  {
    quote: "RV was fantastic in helping us with content creation, calendar management, and email marketing. We love working with them. If you need a marketing team, they are the ones to go with. I look forward to continuing our partnership.",
    name: "Eddie Phanichkul",
    role: "Vice President",
    initials: "EP",
    stat: "100%",
    statLabel: "Dependable",
  },
  {
    quote: "Working with RV has made focusing on running and building my business easier. I trust them with all my marketing needs, meet once a week (if that), and it all gets done (and we're growing organically 2x!). The team is really amazing.",
    name: "Nabeel Ahmed",
    role: "Co-Founder & CEO",
    initials: "NA",
    stat: "+2x",
    statLabel: "MoM Organic Growth",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-purple-bg border-t border-purple/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Section header */}
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-purple" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple">Client Testimonials</span>
          </div>
          <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-navy mb-3">
            don&apos;t just take our word for it
          </h2>
          <p className="text-[14px] text-muted max-w-lg mb-12">
            The best way to showcase our commitment is through the experiences and stories of those who have partnered with us.
          </p>
        </Reveal>

        {/* Testimonial cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={0.1 + i * 0.08}>
              <div className="rounded-2xl border border-purple/10 bg-white p-8 h-full flex flex-col">
                <p className="text-[14px] text-body leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-full bg-purple flex items-center justify-center text-[11px] font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-navy">{t.name}</div>
                    <div className="text-[11px] text-muted">{t.role}</div>
                  </div>
                </div>
                <div className="pt-4 border-t border-purple/10">
                  <div className="font-[family-name:var(--font-serif)] text-2xl text-purple">{t.stat}</div>
                  <div className="text-[12px] text-muted mt-1">{t.statLabel}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
