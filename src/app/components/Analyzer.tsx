"use client";

import { motion } from "framer-motion";

const work = [
  {
    client: "Native Weekly",
    url: "nativeweekly.com",
    what: "Newsletter & Technical Content",
    body: "The go-to weekly digest for the React Native ecosystem — reaching thousands of mobile developers with release breakdowns and deep-dives.",
    articles: [
      "React Native 0.76 — The New Architecture is here",
      "Understanding Fabric: the new rendering system",
      "The state of navigation in React Native",
      "Expo SDK 52: what changed and why it matters",
    ],
  },
  {
    client: "Margelo Blog",
    url: "blog.margelo.com",
    what: "Engineering Blog",
    body: "In-depth engineering content for Margelo — the studio behind VisionCamera, Nitro Modules, and react-native-mmkv. Writing that established their authority.",
    articles: [
      "VisionCamera V4: complete rewrite in Swift",
      "Nitro Modules: zero-overhead native modules",
      "Why we replaced AsyncStorage with MMKV",
      "Building a 120 fps Camera app in React Native",
    ],
  },
];

export default function Analyzer() {
  return (
    <section id="work" className="py-32 sm:py-40 px-6">
      <div className="max-w-[800px] mx-auto">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-[10px] text-accent tracking-[0.3em] uppercase font-medium mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-[2.25rem] sm:text-[2.75rem] text-fg tracking-[-0.02em] leading-[1.1]">
            Content that <span className="italic">compounds</span>
          </h2>
        </motion.div>

        {/* cards */}
        <div className="space-y-8">
          {work.map((w, i) => (
            <motion.article
              key={w.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="lift border border-border bg-surface rounded-md overflow-hidden"
            >
              <div className="h-px bg-accent/50" />

              <div className="p-7 sm:p-8">
                {/* top */}
                <div className="flex items-baseline justify-between gap-4 mb-1">
                  <h3 className="font-display text-[22px] text-fg tracking-tight">{w.client}</h3>
                  <span className="text-[9px] text-bronze tracking-[0.12em] uppercase font-medium shrink-0">{w.what}</span>
                </div>
                <p className="text-[11px] text-subtle font-mono mb-4">{w.url}</p>

                <p className="text-[13.5px] text-muted leading-[1.75] mb-6">{w.body}</p>

                {/* articles */}
                <p className="text-[9px] text-bronze tracking-[0.18em] uppercase font-medium mb-2">
                  Articles we wrote
                </p>
                {w.articles.map((a, j) => (
                  <div key={j} className="flex items-baseline gap-3 py-[7px] border-t border-border-light/60 first:border-t-0">
                    <span className="text-[9px] font-mono text-subtle/40 shrink-0">{String(j + 1).padStart(2, "0")}</span>
                    <span className="text-[13px] text-fg/70 leading-snug">{a}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
