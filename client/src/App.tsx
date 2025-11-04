import React, { useState } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ContactModal from './components/ContactModal';
import { APP_LOGO } from '@/const';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ServicesSection from './components/sections/ServicesSection';
import GallerySection from './components/sections/GallerySection';

import TestimonialsSection from './components/sections/TestimonialsSection';
import FAQSection from './components/sections/FAQSection';
import MapSection from './components/sections/MapSection';
import VideosSection from './components/sections/VideosSection';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Force dark theme
  React.useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  return (
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider>
        <Toaster />
        <div className="min-h-screen flex flex-col">
          <Header onOpenContact={openContactModal} appLogo={APP_LOGO} />
          
          <main className="flex-1">
            <HeroSection onOpenContact={openContactModal} />
            <AboutSection />
            <ServicesSection onOpenContact={openContactModal} />
            <TestimonialsSection />
            <FAQSection />
            <GallerySection onOpenContact={openContactModal} />
            <VideosSection />
            <MapSection />
          </main>

          <Footer onOpenContact={openContactModal} appLogo={APP_LOGO} />
          <WhatsAppButton onClick={openContactModal} />
          <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
        </div>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
