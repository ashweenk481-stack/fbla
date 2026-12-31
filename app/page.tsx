import { About } from "@/components/about";
import { Benefits } from "@/components/benefits";
import { Events } from "@/components/events";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Join } from "@/components/join";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Events />
        <Benefits />
        <Join />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
