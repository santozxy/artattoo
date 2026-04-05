import { WhatsappButton } from "../../../components/ui/whatsapp-button";
import { AIShowcase } from "./components/landing/ai-showcase";
import { CTA } from "./components/landing/cta";
import { FAQ } from "./components/landing/faq";
import { Features } from "./components/landing/features";
import { Footer } from "./components/landing/footer";
import { Hero } from "./components/landing/hero";
import { HowItWorks } from "./components/landing/how-it-works";
import { Navbar } from "./components/landing/navbar";
import { Pricing } from "./components/landing/pricing";
import { Stats } from "./components/landing/stats";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <AIShowcase />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsappButton
        phone="5586998480162"
        message={"Olá 👋, gostaria de falar com um especialista sobre o Artattoo."}
      />
    </main>
  );
}
