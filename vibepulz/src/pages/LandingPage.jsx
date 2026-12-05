import NavBar from '../components/sections/NavBar';
import HeroSection from '../components/sections/HeroSection';
import ProcessSection from '../components/sections/ProcessSection';
import EventsSection from '../components/sections/EventsSection';

/**
 * VibePulz landing page composing the navigation bar, hero, process, and events sections.
 */
export default function LandingPage() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <ProcessSection />
        <EventsSection />
      </main>
    </>
  );
}
