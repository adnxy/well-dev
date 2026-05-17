"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-2xl border-b border-border/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[800px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-baseline">
          <span className="font-display text-[20px] text-fg tracking-tight">well</span>
          <span className="text-accent font-display text-[20px]">.</span>
          <span className="text-[9px] text-subtle font-mono ml-[2px]">dev</span>
        </a>

        <div className="hidden sm:flex items-center gap-7">
          {[["Work", "#work"], ["Services", "#services"], ["Journal", "#journal"]].map(([label, href]) => (
            <a key={label} href={href} className="uline text-[12.5px] text-muted hover:text-fg transition-colors">
              {label}
            </a>
          ))}
          <a
            href="#analyze"
            className="text-[11px] font-medium tracking-[0.08em] uppercase px-4 py-[7px] bg-charcoal text-surface hover:bg-accent transition-colors duration-300 rounded-sm"
          >
            Analyze
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
