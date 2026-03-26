"use client";

import { motion } from "framer-motion";
import Reveal, { StaggerWrap, fadeUp } from "./Reveal";

const team = [
  {
    name: "Richard",
    role: "Managing Partner",
    bio: "With 15+ years in operational marketing roles, Richard has extensive marketing operations SaaS experience partnering with Fortune 100s like Bank of America, Comcast, and State Farm. He has experience scaling startup post-sales organizations from $1M ARR to $20M+ ARR.",
    linkedin: "https://www.linkedin.com/in/richard-yu-ca",
    email: "richard@richventures.io",
    initials: "RY",
    color: "bg-purple",
  },
  {
    name: "Dani Mathews",
    role: "Chief of Staff",
    bio: "Experienced operations leader focused on streamlining processes and driving organizational efficiency across consulting engagements.",
    linkedin: "https://www.linkedin.com/in/denmath/",
    email: "hello@richventures.io",
    initials: "DM",
    color: "bg-green",
  },
  {
    name: "Matt",
    role: "Consultant",
    bio: "After 6+ years as a founding member of a sports tech startup, Matt brings his experience creating lasting partnerships with stakeholders like Google Pixel, Nesquik, Baden, and the Boys & Girls Clubs. He's facilitated 1000+ events and served over 20,000 customers in 15+ cities.",
    linkedin: "https://www.linkedin.com/in/mattbergland/",
    email: "hello@richventures.io",
    initials: "MB",
    color: "bg-orange",
  },
  {
    name: "Catherine",
    role: "Consultant",
    bio: "Passionate about delivering exceptional results, Catherine thrives in a collaborative environment. She is committed to creating seamless user experiences and exceeding client expectations.",
    linkedin: "https://www.linkedin.com/in/cat-liu-ucb/",
    email: "hello@richventures.io",
    initials: "CL",
    color: "bg-gold",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white border-t border-gray-200">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Section header */}
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-purple" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple">Team Members</span>
          </div>
          <h2 className="font-[family-name:var(--font-serif)] text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-navy mb-12">
            meet our team of <span className="text-purple">strategizers</span>
          </h2>
        </Reveal>

        {/* Team grid */}
        <StaggerWrap className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="group rounded-2xl border border-gray-200 p-6 bg-purple-bg/30 transition-all duration-300 hover:bg-white hover:shadow-lg hover:shadow-purple/10 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`h-12 w-12 rounded-xl ${member.color} flex items-center justify-center text-white text-sm font-bold font-[family-name:var(--font-serif)]`}
                >
                  {member.initials}
                </div>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:text-purple cursor-pointer"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>

              <h3 className="font-[family-name:var(--font-serif)] text-lg text-navy mb-0.5">{member.name}</h3>
              <div className="text-[11px] font-medium text-purple uppercase tracking-wider mb-3">{member.role}</div>
              <p className="text-[13px] text-muted leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </StaggerWrap>
      </div>
    </section>
  );
}
