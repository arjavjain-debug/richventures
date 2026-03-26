"use client";

import { motion } from "framer-motion";
import Reveal, { StaggerWrap, fadeUp } from "./Reveal";

const projects = [
  { name: "Hang", type: "SaaS", color: "#936DFF" },
  { name: "AutoSuite", type: "SaaS", color: "#3CD097" },
  { name: "Ove Touch N Go", type: "xTech", color: "#7B52FF" },
  { name: "Phantom Phood", type: "xTech", color: "#E29F6F" },
  { name: "PeopleLens", type: "SaaS", color: "#F5B731" },
  { name: "Bezel", type: "xTech", color: "#3CD097" },
  { name: "Clayful", type: "xTech", color: "#936DFF" },
  { name: "HomeRoom", type: "xTech", color: "#E29F6F" },
];

export default function Portfolio() {
  return (
    <section id="work" className="py-24 bg-white border-t border-gray-200">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-purple" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple">Our Portfolio</span>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-navy">
              the amazing founders
              <br />
              we support
            </h2>
            <p className="text-[14px] text-muted mt-3 italic">
              alongside top VCs like a16z, YC, Tiger, and Paradigm
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="font-[family-name:var(--font-serif)] text-7xl lg:text-8xl text-purple/10 select-none">
              2025<span className="text-purple text-2xl align-super">&#9679;</span>
            </span>
          </Reveal>
        </div>

        {/* Project grid */}
        <StaggerWrap className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((p) => (
            <motion.div
              key={p.name}
              variants={fadeUp}
              className="group rounded-2xl border border-gray-200 p-6 bg-purple-bg/30 transition-all duration-300 hover:bg-white hover:shadow-lg hover:shadow-purple/10 hover:-translate-y-1 cursor-pointer"
            >
              <div
                className="h-14 w-14 rounded-xl mb-5 flex items-center justify-center text-white text-lg font-bold font-[family-name:var(--font-serif)]"
                style={{ backgroundColor: p.color }}
              >
                {p.name.charAt(0)}
              </div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-purple mb-2">{p.type}</div>
              <h3 className="font-[family-name:var(--font-serif)] text-xl text-navy">{p.name}</h3>
            </motion.div>
          ))}
        </StaggerWrap>

        {/* Bottom navigation dots */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <div className="h-2 w-8 rounded-full bg-purple" />
          <div className="h-2 w-2 rounded-full bg-purple/20" />
          <div className="h-2 w-2 rounded-full bg-purple/20" />
        </div>
      </div>
    </section>
  );
}
