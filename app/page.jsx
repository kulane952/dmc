import Footer from '@/components/site/Footer';
import Header from '@/components/site/Header';
import { About, CtaBand } from '@/components/sections/About';
import ChatBanner from '@/components/sections/ChatBanner';
import DashboardPreview from '@/components/sections/DashboardPreview';
import Faq from '@/components/sections/Faq';
import Hero from '@/components/sections/Hero';
import Pricing from '@/components/sections/Pricing';
import Services from '@/components/sections/Services';
import Steps from '@/components/sections/Steps';
import UseCases from '@/components/sections/UseCases';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <ChatBanner />
        <UseCases />
        <DashboardPreview />
        <Steps />
        <Pricing />
        <Faq />
        <About />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
