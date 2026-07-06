import { IndustryProvider } from "@/components/IndustryContext";
import { FloatingWhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <IndustryProvider>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Problems />
        <Services />
        <HowItWorks />
        <Pricing />
        <About />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </IndustryProvider>
  );
}
