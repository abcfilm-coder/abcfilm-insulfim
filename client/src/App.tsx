import { useState } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ContactModal from './components/ContactModal';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ServicesSection from './components/sections/ServicesSection';
import GallerySection from './components/sections/GallerySection';
import BlogSection from './components/sections/BlogSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import FAQSection from './components/sections/FAQSection';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  return (
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Toaster />
        <div className="min-h-screen flex flex-col">
          <Header onOpenContact={openContactModal} />
          
          <main className="flex-1">
            <HeroSection onOpenContact={openContactModal} />
            <AboutSection />
            <ServicesSection onOpenContact={openContactModal} />
            <GallerySection onOpenContact={openContactModal} />
            <TestimonialsSection />
            <FAQSection />
            <BlogSection />
          </main>

          <Footer onOpenContact={openContactModal} />
          <WhatsAppButton onClick={openContactModal} />
          <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
        </div>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
