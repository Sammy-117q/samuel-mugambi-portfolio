import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Expertise from '@/components/Expertise';
import Capabilities from '@/components/Capabilities';
import Profile from '@/components/Profile';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-bone-200">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-bone-50 focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <Work />
        <Expertise />
        <Capabilities />
        <Profile />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
