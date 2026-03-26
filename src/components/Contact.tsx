"use client";

import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-navy overflow-hidden">
      {/* Top CTA banner */}
      <div className="py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <Reveal>
              <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] text-white">
                Let&apos;s Get
                <br />
                to <span className="italic text-purple-light">Work</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-[15px] text-white/50 leading-relaxed max-w-md mb-8">
                We&apos;re eager to connect and explore the unique possibilities for
                your business! We try to respond to all inquiries within 1-2 business days.
              </p>
              <a
                href="mailto:hello@richventures.io"
                className="group inline-flex items-center gap-3 rounded-full bg-green text-navy pl-6 pr-2 py-2 text-[14px] font-semibold transition-all duration-200 hover:bg-green/90 cursor-pointer"
              >
                Get in touch
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-green transition-transform duration-300 group-hover:rotate-45">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Form section */}
      <div className="py-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — info */}
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-purple-light" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-purple-light">Contact</span>
              </div>

              <div className="space-y-6 mb-10">
                <a
                  href="mailto:hello@richventures.io"
                  className="group flex items-center gap-4 text-white/50 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple/30 bg-purple/10">
                    <svg className="h-4 w-4 text-purple-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-[15px]">hello@richventures.io</span>
                </a>
                <div className="flex items-center gap-4 text-white/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple/30 bg-purple/10">
                    <svg className="h-4 w-4 text-purple-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-[15px]">San Francisco, CA</span>
                </div>
              </div>

              {/* Testimonial */}
              <div className="rounded-2xl border border-purple/20 bg-purple/5 p-6">
                <p className="text-white/60 text-[14px] leading-relaxed mb-4">
                  &ldquo;Choosing Rich Ventures to partner with gave me significantly more
                  time to focus on other high priority initiatives.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-purple flex items-center justify-center text-[10px] font-bold text-white">
                    AE
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-white">Ali Elyassi</div>
                    <div className="text-[11px] text-white/40">Co-Founder & COO</div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right — Form */}
            <Reveal delay={0.15}>
              <form className="rounded-2xl bg-white/5 border border-white/10 p-8">
                <div className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-[12px] font-medium text-white/60 mb-2">Name</label>
                      <input
                        type="text"
                        id="name"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-[14px] placeholder-white/30 outline-none transition-all duration-200 focus:border-purple focus:ring-1 focus:ring-purple/30"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-[12px] font-medium text-white/60 mb-2">Email</label>
                      <input
                        type="email"
                        id="email"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-[14px] placeholder-white/30 outline-none transition-all duration-200 focus:border-purple focus:ring-1 focus:ring-purple/30"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-[12px] font-medium text-white/60 mb-2">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-[14px] placeholder-white/30 outline-none transition-all duration-200 focus:border-purple focus:ring-1 focus:ring-purple/30"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[12px] font-medium text-white/60 mb-2">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white text-[14px] placeholder-white/30 outline-none transition-all duration-200 focus:border-purple focus:ring-1 focus:ring-purple/30 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full rounded-xl bg-purple px-8 py-4 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-purple-dark flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Send Message
                    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                    </svg>
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
