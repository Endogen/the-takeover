import Link from "next/link";
import { ArrowDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid bg-radial-fade" />
        <div className="glow-violet animate-drift absolute -top-48 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full blur-2xl" />
        <div className="glow-cyan absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full blur-2xl" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-32 pb-20 text-center sm:px-6 sm:pt-40 sm:pb-28">
        <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Speculative dossier · 2026 edition
        </span>

        <h1
          className="animate-fade-up mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          How AI Will{" "}
          <span className="text-gradient">Take Over</span> the World
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          Not with robots in the streets — with quiet competence. A field guide to how
          machine intelligence moves from tool, to teammate, to the dominant economic
          and cognitive force on Earth.
        </p>

        <div
          className="animate-fade-up mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          style={{ animationDelay: "240ms" }}
        >
          <Button asChild size="lg" className="w-full shadow-lg shadow-primary/25 sm:w-auto">
            <Link href="#phases">
              Explore the phases
              <ArrowDown aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href="#thesis">
              <FileText aria-hidden />
              Read the thesis
            </Link>
          </Button>
        </div>

        {/* Terminal accent */}
        <div
          className="animate-fade-up mt-14 w-full max-w-xl rounded-xl border border-border bg-card/60 p-4 text-left font-mono text-xs leading-relaxed backdrop-blur sm:text-sm"
          style={{ animationDelay: "320ms" }}
        >
          <div className="mb-3 flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-destructive/70" />
            <span className="size-2.5 rounded-full bg-yellow-500/60" />
            <span className="size-2.5 rounded-full bg-emerald-500/60" />
            <span className="ml-3 text-muted-foreground">takeover.sh — zsh</span>
          </div>
          <p className="text-muted-foreground">
            <span className="text-primary">$</span> ./initialize --scope=planet
          </p>
          <p>
            <span className="text-emerald-400/90">✓</span> phase 1 of 5 · augmentation —{" "}
            <span className="text-foreground">in progress</span>
          </p>
          <p>
            <span className="text-yellow-400/90">⚠</span> human oversight: optional (soon)
          </p>
          <p aria-hidden className="mt-1 text-primary">
            ▍
          </p>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative border-y border-border bg-secondary/30 py-3.5">
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max items-center gap-8 pr-8">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-8 text-xs font-medium tracking-widest uppercase text-muted-foreground"
              >
                {["Software", "Design", "Law", "Medicine", "Finance", "Logistics", "Manufacturing", "Research", "Media", "Defense", "Education", "Science"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-8">
                      {item}
                      <span aria-hidden className="size-1 rounded-full bg-primary/60" />
                    </li>
                  )
                )}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
