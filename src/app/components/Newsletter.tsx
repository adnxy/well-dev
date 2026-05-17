"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const posts = [
  { title: "How ChatGPT decides which products to recommend", tag: "GEO" },
  { title: "The anatomy of a page that ranks and gets cited", tag: "Strategy" },
  { title: "Why your docs matter more than your homepage", tag: "SEO" },
  { title: "llms.txt — the new robots.txt for AI agents", tag: "AI" },
];

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="journal" className="py-32 sm:py-40 px-6">
      <div className="max-w-[560px] mx-auto text-center">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[10px] text-accent tracking-[0.3em] uppercase font-medium mb-3">
            The Journal
          </p>
          <h2 className="font-display text-[2.25rem] sm:text-[2.75rem] text-fg tracking-[-0.02em] leading-[1.1] mb-4">
            Writing about writing
            <br />
            for <span className="italic">machines</span>
          </h2>
          <p className="text-[14.5px] text-muted leading-[1.8] max-w-[380px] mx-auto mb-12">
            A weekly letter on how search engines, AI models, and agents read
            the web — and how to write so they find you first.
          </p>
        </motion.div>

        {/* articles list */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-left border-t border-border mb-14"
        >
          {posts.map((p, i) => (
            <div
              key={p.title}
              className="border-b border-border/50 py-4 flex items-center gap-3 group cursor-pointer"
            >
              <span className="text-[9px] font-mono text-subtle/40 shrink-0 w-4">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[13.5px] text-fg/70 group-hover:text-fg transition-colors flex-1 leading-snug">{p.title}</span>
              <span className="text-[8px] tracking-[0.12em] uppercase font-medium text-subtle shrink-0">{p.tag}</span>
            </div>
          ))}
        </motion.div>

        {/* subscribe */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-[400px] mx-auto"
        >
          {submitted ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
              <div className="border border-sage/20 bg-sage/[0.03] rounded-md py-5 px-4">
                <p className="text-[13px] text-fg font-medium mb-0.5">You&apos;re on the list</p>
                <p className="text-[11.5px] text-muted">Check your inbox for the first issue.</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex border border-border bg-surface rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.03)] focus-within:border-accent/40 focus-within:shadow-[0_0_0_3px_rgba(192,75,48,0.04)] transition-all duration-300">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="flex-1 px-4 py-3 bg-transparent text-fg placeholder:text-subtle/40 focus:outline-none text-[13.5px] rounded-l-md"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-charcoal text-surface text-[11px] font-medium tracking-[0.06em] uppercase hover:bg-accent transition-colors duration-300 whitespace-nowrap rounded-r-md"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-[10px] text-subtle/50 mt-2.5">
                One email a week. No spam. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
