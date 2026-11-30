import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { SocialProof } from '@/components/SocialProof';
import { HowItWorks } from '@/components/HowItWorks';
import { PropertyCarousel } from '@/components/PropertyCarousel';
import { Differentials } from '@/components/Differentials';
import { Testimonials } from '@/components/Testimonials';
import { FinancingSimulator } from '@/components/FinancingSimulator';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <SocialProof />
        <HowItWorks />
        <PropertyCarousel />
        <Differentials />
        <Testimonials />
        <FinancingSimulator />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}