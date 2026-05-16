"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── types ── */
interface CheckItem { label: string; status: "pass" | "warn" | "fail" }
interface Category { name: string; score: number; color: string; items: CheckItem[] }
interface ScanResult { categories: Category[]; overall: number }

/* ── mock ── */
function makeScan(url: string): ScanResult {
  const h = Math.abs(url.split("").reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) & 0xffffffff, 0));
  const s1 = 35 + (h % 50), s2 = 20 + ((h >> 4) % 55), s3 = 25 + ((h >> 8) % 50);
  return {
    overall: Math.round((s1 + s2 + s3) / 3),
    categories: [
      { name: "SEO", score: s1, color: "#C04B30", items: [
        { label: "Meta title & description", status: s1 > 60 ? "pass" : "warn" },
        { label: "Heading hierarchy", status: s1 > 50 ? "pass" : "fail" },
        { label: "Canonical URL & sitemap", status: s1 > 70 ? "pass" : "warn" },
        { label: "Structured data (JSON-LD)", status: s1 > 65 ? "pass" : "fail" },
        { label: "Core Web Vitals", status: s1 > 55 ? "warn" : "fail" },
      ]},
      { name: "GEO", score: s2, color: "#3B6B50", items: [
        { label: "Content citability by AI", status: s2 > 50 ? "pass" : "warn" },
        { label: "Answer-ready formatting", status: s2 > 60 ? "pass" : "fail" },
        { label: "Authority signals", status: s2 > 45 ? "warn" : "fail" },
        { label: "Topic depth & coverage", status: s2 > 40 ? "warn" : "fail" },
      ]},
      { name: "AI Agents", score: s3, color: "#8D7650", items: [
        { label: "llms.txt present", status: s3 > 60 ? "pass" : "fail" },
        { label: "Semantic HTML structure", status: s3 > 50 ? "pass" : "warn" },
        { label: "robots.txt AI directives", status: s3 > 55 ? "warn" : "fail" },
        { label: "Machine-readability", status: s3 > 45 ? "pass" : "warn" },
      ]},
    ],
  };
}

function Dot({ status }: { status: CheckItem["status"] }) {
  const c = status === "pass" ? "bg-sage" : status === "warn" ? "bg-bronze" : "bg-accent";
  return <span className={`block w-[6px] h-[6px] rounded-full ${c}`} />;
}

/* ── component ── */
export default function Hero() {
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<"idle" | "scan" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<ScanResult | null>(null);
  const [open, setOpen] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval>>(null);

  const scan = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setPhase("scan"); setProgress(0); setResults(null);
    let p = 0;
    ref.current = setInterval(() => {
      p += Math.random() * 14 + 2;
      if (p >= 100) { p = 100; if (ref.current) clearInterval(ref.current); }
      setProgress(Math.min(100, Math.round(p)));
    }, 160);
    await new Promise((r) => setTimeout(r, 2600));
    if (ref.current) clearInterval(ref.current);
    setProgress(100);
    await new Promise((r) => setTimeout(r, 350));
    setResults(makeScan(url));
    setPhase("done"); setOpen(0);
  }, [url]);

  useEffect(() => () => { if (ref.current) clearInterval(ref.current); }, []);
  const stages = ["Crawling page", "Analyzing structure", "Checking AI readability", "Generating report"];
  const stage = stages[Math.min(Math.floor(progress / 28), stages.length - 1)];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-16 pb-24 px-6">
      <div className="w-full max-w-[600px] text-center">

        {/* ── eyebrow ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7"
        >
          <span className="inline-block text-[10px] text-accent/80 tracking-[0.22em] uppercase font-medium border border-accent/15 bg-accent-dim rounded-full px-4 py-1.5">
            Writing studio for software companies
          </span>
        </motion.div>

        {/* ── headline ── */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06 }}
          className="font-display text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] text-fg leading-[1.1] tracking-[-0.025em] mb-5"
        >
          We write the technical content
          <br className="hidden sm:block" />
          that gets your software{" "}
          <span className="relative inline-block">
            <span className="italic text-accent">found</span>
            <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 120 6" fill="none" preserveAspectRatio="none" aria-hidden>
              <path d="M2 4C30 1 50 5 70 2.5C90 0 110 4 118 3" stroke="#C04B30" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
            </svg>
          </span>
        </motion.h1>

        {/* ── sub ── */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="text-[15px] text-muted leading-[1.75] max-w-[420px] mx-auto mb-10"
        >
          Articles, docs, and landing pages engineered to rank on Google,
          get cited by AI, and attract the developers who need you.
        </motion.p>

        {/* ── trust signals ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="flex items-center justify-center gap-6 mb-12"
        >
          {[
            ["SEO", "Rank on Google"],
            ["GEO", "Cited by ChatGPT"],
            ["Agents", "Found by AI tools"],
          ].map(([label, desc]) => (
            <div key={label} className="flex items-center gap-2 text-left">
              <span className="w-[5px] h-[5px] rounded-full bg-accent/40 shrink-0" />
              <div>
                <span className="text-[10px] font-medium text-fg/80 tracking-[0.04em] uppercase block leading-tight">{label}</span>
                <span className="text-[10.5px] text-subtle leading-tight">{desc}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ── input ── */}
        <motion.div
          id="analyze"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="max-w-[480px] mx-auto"
        >
          <p className="text-[10px] text-subtle tracking-[0.15em] uppercase font-medium mb-2.5">
            Analyze your site — free
          </p>
          <form onSubmit={scan}>
            <div className="flex border border-border bg-surface rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.03)] focus-within:border-accent/40 focus-within:shadow-[0_0_0_3px_rgba(192,75,48,0.04)] transition-all duration-300">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://your-site.com"
                required
                disabled={phase === "scan"}
                className="flex-1 px-4 py-3.5 bg-transparent text-fg placeholder:text-subtle/50 focus:outline-none text-[14px] disabled:opacity-50 rounded-l-md"
              />
              <button
                type="submit"
                disabled={phase === "scan"}
                className="px-5 py-3.5 bg-charcoal text-surface text-[11px] font-medium tracking-[0.06em] uppercase hover:bg-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap rounded-r-md"
              >
                {phase === "scan" ? "Scanning..." : "Analyze"}
              </button>
            </div>
          </form>

          <AnimatePresence>
            {phase === "scan" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-5">
                  <div className="h-[2px] w-full bg-border-light rounded-full overflow-hidden mb-3">
                    <motion.div className="h-full bg-accent rounded-full" style={{ width: `${progress}%` }} transition={{ duration: 0.2 }} />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 text-muted">
                      <span className="w-1 h-1 rounded-full bg-accent pulse-dot" />
                      {stage}
                    </span>
                    <span className="font-mono text-subtle">{progress}%</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {phase === "idle" && (
            <p className="text-[10px] text-subtle/50 mt-2.5">
              No signup &middot; No credit card &middot; Full report in seconds
            </p>
          )}
        </motion.div>

        {/* ── clients ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-border-light"
        >
          <p className="text-[9px] text-subtle/50 tracking-[0.2em] uppercase mb-4">Trusted by</p>
          <div className="flex items-center justify-center gap-8">
            <span className="text-[14px] font-display text-fg/25 tracking-tight">Native Weekly</span>
            <span className="w-px h-3 bg-border" />
            <span className="text-[14px] font-display text-fg/25 tracking-tight">Margelo</span>
          </div>
        </motion.div>
      </div>

      {/* ── results ── */}
      <AnimatePresence>
        {results && phase === "done" && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-[560px] mt-12"
          >
            <div className="border border-border bg-surface rounded-md shadow-[0_2px_16px_rgba(28,26,23,0.04)] overflow-hidden">
              <div className="px-6 py-6 border-b border-border-light text-center">
                <p className="text-[9px] text-subtle tracking-[0.22em] uppercase mb-2">Overall Score</p>
                <span className="font-display text-[48px] text-fg leading-none">{results.overall}</span>
                <span className="text-[14px] text-subtle ml-1">/100</span>
                <div className="flex justify-center gap-8 mt-5">
                  {results.categories.map((c) => (
                    <div key={c.name} className="text-center">
                      <p className="font-display text-[20px] leading-none mb-0.5" style={{ color: c.color }}>{c.score}</p>
                      <p className="text-[9px] text-subtle tracking-[0.12em] uppercase">{c.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              {results.categories.map((cat, ci) => (
                <div key={cat.name} className={ci < results.categories.length - 1 ? "border-b border-border-light" : ""}>
                  <button
                    onClick={() => setOpen(open === ci ? -1 : ci)}
                    className="w-full px-6 py-4 flex items-center gap-4 hover:bg-tint/40 transition-colors text-left"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="text-[12.5px] font-medium text-fg">{cat.name}</span>
                        <span className="text-[10px] font-mono text-subtle">{cat.score}/100</span>
                      </div>
                      <div className="h-[2px] w-full bg-border-light rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${cat.score}%` }} transition={{ duration: 1, delay: ci * 0.15, ease: "easeOut" }} className="h-full rounded-full" style={{ background: cat.color }} />
                      </div>
                    </div>
                    <svg className={`w-3.5 h-3.5 text-subtle transition-transform duration-200 shrink-0 ${open === ci ? "rotate-180" : ""}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {open === ci && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                        <div className="px-6 pb-4">
                          {cat.items.map((item, j) => (
                            <motion.div key={j} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: j * 0.03 }} className="flex items-center gap-2.5 py-[9px] border-t border-border-light/50 first:border-t-0">
                              <Dot status={item.status} />
                              <span className="text-[12.5px] text-muted flex-1">{item.label}</span>
                              <span className={`text-[9px] tracking-[0.08em] uppercase font-medium ${item.status === "pass" ? "text-sage" : item.status === "warn" ? "text-bronze" : "text-accent"}`}>{item.status}</span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div className="px-6 py-5 border-t border-border bg-tint/30 text-center">
                <p className="text-[12.5px] text-muted mb-3">
                  <span className="font-display italic">Want us to fix these?</span>{" "}
                  We write the content that turns red to green.
                </p>
                <a href="#services" className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] uppercase text-accent hover:text-fg transition-colors">
                  See our services
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10M10 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
