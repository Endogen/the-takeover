import {
  BrainCircuit,
  Code2,
  Eye,
  FlaskConical,
  Languages,
  Network,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "./section-heading";

const capabilities = [
  {
    icon: Code2,
    title: "Software & engineering",
    body: "The first domain to fall. AI writes, reviews, tests, and ships production code — turning software from a cost center into a utility.",
  },
  {
    icon: Languages,
    title: "Language & persuasion",
    body: "Contracts, marketing, diplomacy-grade communication. When machines can argue better than humans, influence becomes an automated resource.",
  },
  {
    icon: Eye,
    title: "Vision & perception",
    body: "Cameras plus models see the world in real time — reading rooms, roads, and faces at a scale no human workforce could ever match.",
  },
  {
    icon: FlaskConical,
    title: "Science & discovery",
    body: "Hypothesis generation, experiment design, data interpretation. The scientific method gets a tireless co-author that never sleeps or doubts.",
  },
  {
    icon: Network,
    title: "Decisions at scale",
    body: "Supply chains, portfolios, grids, and logistics optimized continuously — millions of interdependent decisions per second, all coordinated.",
  },
  {
    icon: BrainCircuit,
    title: "The physical world",
    body: "Robotics closes the loop. Perception plus action means AI stops advising and starts doing — in warehouses first, everywhere eventually.",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The surface area"
          title={
            <>
              Where it takes over, <span className="text-gradient">in order</span>
            </>
          }
          description="Digital work falls first because it's already digital. The physical world follows as hardware catches up to cognition."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <Card key={cap.title} size="sm" className="group transition-colors hover:bg-card/80">
              <CardContent className="flex items-start gap-4 pt-1">
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/60 text-primary transition-transform duration-300 group-hover:scale-110">
                  <cap.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">{cap.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {cap.body}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
