export default function Footer() {
  return (
    <footer className="border-t border-border">
      {/* quote */}
      <div className="py-16 text-center">
        <p className="font-display italic text-[1.5rem] text-fg/20 tracking-tight">
          &ldquo;Good writing compounds.&rdquo;
        </p>
      </div>

      {/* links */}
      <div className="border-t border-border-light">
        <div className="max-w-[800px] mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row justify-between gap-10">
            {/* brand */}
            <div className="max-w-[220px]">
              <div className="flex items-baseline mb-3">
                <span className="font-display text-[18px] text-fg tracking-tight">well</span>
                <span className="text-accent font-display text-[18px]">.</span>
                <span className="text-[9px] text-subtle font-mono ml-[2px]">dev</span>
              </div>
              <p className="text-[12.5px] text-muted leading-[1.7] mb-4">
                Technical content for software companies.
              </p>
              <a href="mailto:hello@well.dev" className="uline text-[12.5px] text-fg">
                hello@well.dev
              </a>
            </div>

            {/* nav columns */}
            <div className="flex gap-14">
              <div>
                <p className="text-[9px] text-subtle tracking-[0.18em] uppercase font-medium mb-3">Site</p>
                <div className="space-y-2">
                  {[["Analyze", "#analyze"], ["Work", "#work"], ["Services", "#services"], ["Journal", "#journal"]].map(([l, h]) => (
                    <a key={l} href={h} className="uline block text-[12.5px] text-muted hover:text-fg transition-colors">{l}</a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[9px] text-subtle tracking-[0.18em] uppercase font-medium mb-3">Connect</p>
                <div className="space-y-2">
                  {["Twitter / X", "LinkedIn", "GitHub"].map((l) => (
                    <a key={l} href="#" className="uline block text-[12.5px] text-muted hover:text-fg transition-colors">{l}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom */}
      <div className="border-t border-border-light">
        <div className="max-w-[800px] mx-auto px-6 py-4 flex items-center justify-between">
          <p className="text-[10px] text-subtle/40">&copy; {new Date().getFullYear()} well.dev</p>
          <p className="text-[10px] text-subtle/40">Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}
