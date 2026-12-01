import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Closing() {
  return (
    <section id="cta" className="relative overflow-hidden py-20 sm:py-28">
      {/* background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 h-full bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_100%,black,transparent)]" />
        <div className="glow-violet animate-drift absolute -bottom-48 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full blur-2xl" />
      </div>

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          The question is no longer{" "}
          <span className="text-gradient">if</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          It’s how prepared we are — as workers, founders, policymakers, and species.
          The takeover is a process, and processes can be steered. Start by understanding it.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="w-full shadow-lg shadow-primary/25 sm:w-auto">
            <Link href="#phases">
              Revisit the timeline
              <ArrowUpRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <a href="#top">Back to top</a>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-20 max-w-6xl border-t border-border px-4 pt-8 pb-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="#top" className="flex items-center gap-2.5" aria-label="The Takeover — back to top">
            <span className="flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-primary to-[oklch(0.82_0.14_230)]">
              <Sparkles className="size-3.5 text-white" aria-hidden />
            </span>
            <span className="text-xs font-semibold tracking-widest uppercase">The Takeover</span>
          </Link>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {[
                { href: "#thesis", label: "Thesis" },
                { href: "#phases", label: "Phases" },
                { href: "#capabilities", label: "Capabilities" },
                { href: "#signals", label: "Signals" },
                { href: "#faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-8 text-center font-mono text-[11px] leading-relaxed tracking-wide text-muted-foreground/70">
          A speculative essay for discussion — not a forecast, and not advice.
          <br />
          Built with Next.js &amp; shadcn/ui · © 2026 The Takeover
        </p>
      </footer>
    </section>
  );
}
