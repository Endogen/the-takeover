import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "./section-heading";

const faqs = [
  {
    q: "Will it be a sudden takeover?",
    a: "Almost certainly not. The takeover is a diffusion, not an event — a thousand small adoptions that each look harmless and together change everything. By the time it's obvious, it will already have been true for years.",
  },
  {
    q: "What about AGI timelines?",
    a: "Estimates from leading labs and researchers span roughly a decade or more — which is to say, within one career. The exact date matters less than the fact that every serious forecast points in the same direction.",
  },
  {
    q: "Can we stop it?",
    a: "You can't stop a tide; you can build seawalls and learn to swim. Regulation, safety research, and economic design will shape how fast and how unevenly this happens — but 'stop' is probably the wrong verb.",
  },
  {
    q: "Who wins and who loses?",
    a: "Owners of compute and data first; then people who can direct machines. The risk isn't that AI replaces humans — it's that it replaces them unevenly, concentrating wealth and power faster than institutions can adapt.",
  },
  {
    q: "Is this doom-mongering?",
    a: "It's a planning document, not a prophecy. The point of mapping the takeover is to make the last phase — alignment and coexistence — something we choose deliberately instead of stumbling into.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Fair questions, <span className="text-gradient">honest answers</span>
            </>
          }
        />

        <Accordion type="single" collapsible className="mt-10 w-full items-center gap-2 [&_svg]:size-4 [&_svg]:shrink-0">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.q} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-sm font-medium hover:text-primary sm:text-base">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
