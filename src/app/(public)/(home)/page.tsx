import { Header } from "./components/landing/header";
import { Hero } from "./components/landing/hero";
import { Features } from "./components/landing/features";
import { HowItWorks } from "./components/landing/how-it-works";
import { Testimonials } from "./components/landing/testimonials";
import { Pricing } from "./components/landing/pricing";
import { CTA } from "./components/landing/cta";
import { Footer } from "./components/landing/footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
