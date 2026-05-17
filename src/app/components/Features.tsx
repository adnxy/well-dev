"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Technical Articles",
    body: "In-depth engineering content developers actually read — architecture deep-dives, performance guides, and migration walkthroughs that build authority.",
  },
  {
    title: "SEO & GEO",
    body: "Content structured to rank on Google and get cited by ChatGPT, Gemini, and Claude. Optimized for search and generative engines simultaneously.",
  },
  {
    title: "AI-Ready Content",
    body: "llms.txt, JSON-LD, semantic markup, and architecture that makes your product discoverable by AI agents, assistants, and coding tools.",
  },
];

export default function Features() {
  return (
    <section id="services" className="py-32 sm:py-40 px-6 bg-tint/40">
      <div className="max-w-[800px] mx-auto">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[10px] text-accent tracking-[0.3em] uppercase font-medium mb-3">
            Services
          </p>
          <h2 className="font-display text-[2.25rem] sm:text-[2.75rem] text-fg tracking-[-0.02em] leading-[1.1] mb-4">
            Three layers of <span className="italic">visibility</span>
          </h2>
          <p className="text-[14.5px] text-muted leading-[1.8] max-w-[380px] mx-auto">
            Google. ChatGPT. Claude. Perplexity. Your next customer will find you
            through one of these. We open every door.
          </p>
        </motion.div>

        {/* list */}
        <div className="border-t border-border">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group border-b border-border py-9 sm:py-10 grid sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
            >
              <div className="sm:col-span-1">
                <span className="text-[10px] font-mono text-subtle/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="sm:col-span-4">
                <h3 className="font-display text-[20px] text-fg tracking-tight group-hover:text-accent transition-colors duration-300">
                  {s.title}
                </h3>
              </div>
              <div className="sm:col-span-7">
                <p className="text-[13.5px] text-muted leading-[1.75]">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* cta */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-12 text-center"
        >
          <a
            href="#analyze"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.06em] uppercase text-accent hover:text-fg transition-colors"
          >
            Run a free analysis
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10M10 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
