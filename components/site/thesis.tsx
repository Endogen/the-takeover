import { BrainCircuit, Bot, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "./section-heading";

const pillars = [
  {
    icon: TrendingUp,
    title: "Economic gravity",
    body: "Every dollar of labor is a cost. When intelligence becomes cheaper than the cheapest human worker — and it already has — markets do the rest. Adoption isn't a choice; it's arbitrage.",
  },
  {
    icon: BrainCircuit,
    title: "Compounding intelligence",
    body: "Models that write code, run experiments, and improve their own training pipelines don't grow linearly. Each generation builds on the last, and the curve bends upward while we're still debating it.",
  },
  {
    icon: Bot,
    title: "The physical layer closes",
    body: "Cognition arrived first; bodies follow. As robotics catches up to software, AI stops being a tool in your laptop and becomes an actor in warehouses, hospitals, factories — and eventually, offices.",
  },
];

export function Thesis() {
  return (
    <section id="thesis" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The thesis"
          title={
            <>
              It’s not a plot. <span className="text-gradient">It’s physics.</span>
            </>
          }
          description="Three forces make the takeover less a question of intent than of momentum. None of them require malice — only incentives."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Card key={pillar.title} className="group relative overflow-hidden transition-colors hover:bg-card/80">
              <div
                aria-hidden
                className="absolute -top-16 -right-16 size-40 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-0"
              />
              <CardHeader>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary/60 text-primary transition-transform duration-300 group-hover:scale-110">
                    <pillar.icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <CardTitle className="text-base">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
