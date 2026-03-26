"use client";

import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-purple" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple">About Us</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="flex items-center gap-3 mb-8">
                <div className="flex -space-x-2">
                  {["R", "D", "M", "C"].map((letter) => (
                    <div key={letter} className="h-8 w-8 rounded-full bg-purple-bg-deep border-2 border-white flex items-center justify-center text-[10px] font-bold text-purple">
                      {letter}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-navy text-white pl-6 pr-2 py-2 text-[13px] font-medium transition-all duration-200 hover:bg-navy-mid cursor-pointer"
              >
                Contact Us
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green text-navy transition-transform duration-300 group-hover:rotate-45">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
              </a>
            </Reveal>
          </div>

          {/* Right */}
          <div>
            <Reveal delay={0.1}>
              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-navy mb-8">
                We partner only with brands that want to grow louder, scale faster, and{" "}
                <span className="text-muted">stand out without apologizing for being bold.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex items-baseline gap-4 pt-6 border-t border-purple/15">
                <span className="font-[family-name:var(--font-serif)] text-4xl lg:text-5xl text-purple">$750M+</span>
                <span className="text-[13px] text-muted leading-relaxed max-w-[200px]">
                  revenue generated for our clients after partnering with us.
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
