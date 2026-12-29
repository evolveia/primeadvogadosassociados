import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import AboutSection from './components/AboutSection';
import PracticeAreas from './components/PracticeAreas';
import PracticeAreaModal from './components/PracticeAreaModal';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VirtualAssistant from './components/VirtualAssistant';
import type { PracticeArea } from './data/office';

export default function App() {
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleRequestService = (areaTitle: string) => {
    setSelectedArea(null);
    setPreselectedService(areaTitle);
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      {mapsQuotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header />

      <main>
        <HeroCarousel />
        <AboutSection />
        <PracticeAreas onSelectArea={setSelectedArea} />
        <TeamSection />
        <ContactSection
          preselectedService={preselectedService}
          mapsQuotaExceeded={mapsQuotaExceeded}
        />
      </main>

      <Footer />

      <PracticeAreaModal
        area={selectedArea}
        onClose={() => setSelectedArea(null)}
        onRequestService={handleRequestService}
      />

      <VirtualAssistant />
    </div>
  );
}
