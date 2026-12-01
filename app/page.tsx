import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Thesis } from "@/components/site/thesis";
import { Phases } from "@/components/site/phases";
import { Capabilities } from "@/components/site/capabilities";
import { Signals } from "@/components/site/signals";
import { Faq } from "@/components/site/faq";
import { Closing } from "@/components/site/closing";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Thesis />
        <Phases />
        <Capabilities />
        <Signals />
        <Faq />
        <Closing />
      </main>
    </>
  );
}
