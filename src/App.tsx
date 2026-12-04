import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VarietiesSection } from './components/VarietiesSection';
import { StorySection } from './components/StorySection';
import { GallerySection } from './components/GallerySection';
import { VisitOrderSection } from './components/VisitOrderSection';
import { Footer } from './components/Footer';
import { BRAND_INFO } from './data/momonicData';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#14110F]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <VarietiesSection />
        <StorySection />
        <GallerySection />
        <VisitOrderSection />
      </main>
      <Footer />

      {/* Floating WhatsApp Quick Order Button */}
      <a
        href={BRAND_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Momonic on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-3 shadow-lg shadow-black/20 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-bold">WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
