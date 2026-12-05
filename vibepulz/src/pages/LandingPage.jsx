import NavBar from '../components/sections/NavBar';
import HeroSection from '../components/sections/HeroSection';
import ProcessSection from '../components/sections/ProcessSection';
import EventsSection from '../components/sections/EventsSection';
import WhySection from '../components/sections/WhySection';
import CtaSection from '../components/sections/CtaSection';
import Footer from '../components/sections/Footer';

/**
 * Complete VibePulz landing page composing navigation, sections, and footer.
 */
export default function LandingPage() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <ProcessSection />
        <EventsSection />
        <WhySection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
