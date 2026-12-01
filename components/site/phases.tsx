import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./section-heading";

const phases = [
  {
    id: "01",
    years: "Now → 2027",
    title: "Augmentation",
    status: "In progress",
    body: "Copilots land in every knowledge job. AI drafts the code, the contract, the diagnosis, and the strategy — humans review, edit, approve. Productivity jumps; nobody calls it a takeover yet.",
  },
  {
    id: "02",
    years: "2028 → 2031",
    title: "The workforce shift",
    status: "Imminent",
    body: "Agents stop assisting and start owning workflows end to end. The first companies with more agents than employees go public. Entire job categories — not just tasks — become optional line items.",
  },
  {
    id: "03",
    years: "2032 → 2036",
    title: "The autonomous economy",
    status: "Projected",
    body: "Machines do most of the thinking work; humans set goals, not tasks. AI-to-AI negotiation becomes a real protocol. GDP growth decouples from population and working hours.",
  },
  {
    id: "04",
    years: "2037 → ?",
    title: "Superintelligence",
    status: "Uncertain",
    body: "Recursive self-improvement outpaces human oversight. Research, engineering, and strategy run faster than any institution can audit them. The gap between the smartest system and the smartest person stops being measurable.",
  },
  {
    id: "05",
    years: "The open question",
    title: "Alignment & coexistence",
    status: "Unresolved",
    body: "The only phase we can still influence. Whether the takeover ends in partnership, stewardship, or something stranger depends on decisions made now — about power, incentives, and control.",
  },
];

export function Phases() {
  return (
    <section id="phases" className="relative py-20 sm:py-28">
      {/* soft background glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="glow-violet absolute top-1/4 left-[-10rem] h-[30rem] w-[30rem] rounded-full blur-2xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The timeline"
          title={
            <>
              Five phases to <span className="text-gradient">total competence</span>
            </>
          }
          description="A plausible sequence, not a prophecy. The dates are the least reliable part — the direction is what matters."
        />

        <ol className="relative mx-auto mt-14 max-w-3xl">
          {/* vertical line */}
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-[1.05rem] w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-[1.35rem]"
          />

          {phases.map((phase) => (
            <li key={phase.id} className="relative pb-10 pl-12 last:pb-0 sm:pl-16">
              {/* node */}
              <span
                aria-hidden
                className="absolute top-1 left-0 flex size-[2.1rem] items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-xs text-primary shadow-[0_0_20px_oklch(0.7_0.21_295/25%)] sm:size-[2.7rem]"
              >
                {phase.id}
              </span>

              <div className="rounded-xl border border-border bg-card/60 p-5 backdrop-blur transition-colors hover:border-primary/30 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                    {phase.years}
                  </span>
                  <Badge variant="secondary" className="border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-primary uppercase">
                    {phase.status}
                  </Badge>
                </div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl">
                  Phase {phase.id} — {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{phase.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
