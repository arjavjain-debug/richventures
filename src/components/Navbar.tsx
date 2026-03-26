"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-xl border-b border-gray-200" : ""
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex h-16 items-center justify-between">
            <a href="#" className="flex items-center gap-1 cursor-pointer">
              <span className="font-[family-name:var(--font-serif)] text-xl text-navy">
                Rich Ventures
              </span>
              <span className="text-purple text-xl align-super font-[family-name:var(--font-serif)]">&#9679;</span>
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {links.map((l, i) => (
                <a
                  key={l.label}
                  href={l.href}
                  className={`text-[13px] transition-colors duration-200 cursor-pointer ${
                    i === 0 ? "font-semibold text-navy" : "text-muted hover:text-navy"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a
                href="#contact"
                className="hidden lg:inline-flex items-center gap-2 rounded-full bg-purple text-white px-5 py-2 text-[13px] font-medium transition-all duration-200 hover:bg-purple-dark cursor-pointer"
              >
                Contact Now
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden flex flex-col gap-[5px] cursor-pointer p-1"
                aria-label="Menu"
              >
                <motion.span animate={open ? { rotate: 45, y: 7 } : {}} className="block h-[1.5px] w-5 bg-navy origin-center" />
                <motion.span animate={open ? { opacity: 0 } : {}} className="block h-[1.5px] w-5 bg-navy" />
                <motion.span animate={open ? { rotate: -45, y: -7 } : {}} className="block h-[1.5px] w-5 bg-navy origin-center" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-8 lg:hidden"
          >
            <nav className="flex flex-col">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="py-4 border-b border-gray-100 font-[family-name:var(--font-serif)] text-2xl text-navy cursor-pointer"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
