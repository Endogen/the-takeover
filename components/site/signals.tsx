import { SectionHeading } from "./section-heading";

const stats = [
  {
    value: "$15T",
    label: "Global labor market",
    note: "The addressable cost base that automation is quietly underbidding.",
  },
  {
    value: "~90%",
    label: "New code by agents",
    note: "Projected share of new code written by AI in top firms by the early 2030s.",
  },
  {
    value: "10×",
    label: "Compute per year",
    note: "The recent pace at which frontier compute has grown — and it's still accelerating.",
  },
  {
    value: "24/7",
    label: "No breaks, no strikes",
    note: "The first workforce that never sleeps, negotiates, or asks for a raise.",
  },
];

export function Signals() {
  return (
    <section id="signals" className="relative border-y border-border bg-secondary/20 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="glow-cyan absolute top-[-6rem] right-[10%] h-[24rem] w-[36rem] rounded-full blur-2xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Signals"
          title={
            <>
              The numbers are <span className="text-gradient">already moving</span>
            </>
          }
          description="Estimates and projections from industry reports — direction over precision."
        />

        <dl className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background/95 p-6 transition-colors hover:bg-card/80 sm:p-7">
              <dd className="text-gradient font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-3 text-sm font-medium">{stat.label}</dt>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{stat.note}</p>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-center font-mono text-[11px] tracking-wide text-muted-foreground/70">
          * Figures are illustrative projections, not measurements. The future is a forecast, not a fact.
        </p>
      </div>
    </section>
  );
}
