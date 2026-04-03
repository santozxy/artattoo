import { Navbar } from "./components/landing/navbar";
import { Hero } from "./components/landing/hero";
import { Stats } from "./components/landing/stats";
import { Features } from "./components/landing/features";
import { AIShowcase } from "./components/landing/ai-showcase";
import { HowItWorks } from "./components/landing/how-it-works";
import { Pricing } from "./components/landing/pricing";
import { FAQ } from "./components/landing/faq";
import { CTA } from "./components/landing/cta";
import { Footer } from "./components/landing/footer";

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
      {/* <Testimonials /> */}
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
