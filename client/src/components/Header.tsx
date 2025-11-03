import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onOpenContact: () => void;
}

export default function Header({ onOpenContact }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="logo-text text-2xl md:text-3xl text-primary-dark">
              ABC<span className="text-accent-orange">Film</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-foreground hover:text-accent-orange transition-colors font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-foreground hover:text-accent-orange transition-colors font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-foreground hover:text-accent-orange transition-colors font-medium"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('galeria')}
              className="text-foreground hover:text-accent-orange transition-colors font-medium"
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection('blog')}
              className="text-foreground hover:text-accent-orange transition-colors font-medium"
            >
              Blog
            </button>
            <Button
              onClick={onOpenContact}
              className="bg-accent-orange hover:bg-accent-orange/90 text-white"
            >
              <Phone className="w-4 h-4 mr-2" />
              Solicitar Orçamento
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-accent-orange transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left text-foreground hover:text-accent-orange transition-colors font-medium py-2"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="text-left text-foreground hover:text-accent-orange transition-colors font-medium py-2"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="text-left text-foreground hover:text-accent-orange transition-colors font-medium py-2"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('galeria')}
                className="text-left text-foreground hover:text-accent-orange transition-colors font-medium py-2"
              >
                Galeria
              </button>
              <button
                onClick={() => scrollToSection('blog')}
                className="text-left text-foreground hover:text-accent-orange transition-colors font-medium py-2"
              >
                Blog
              </button>
              <Button
                onClick={onOpenContact}
                className="bg-accent-orange hover:bg-accent-orange/90 text-white w-full"
              >
                <Phone className="w-4 h-4 mr-2" />
                Solicitar Orçamento
              </Button>
            </div>
          </nav>
        )}
      </div>

      {/* Top bar with contact info */}
      <div className="hidden lg:block bg-primary-dark text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-end space-x-6 text-sm">
            <a href="tel:+551197886847 3" className="flex items-center hover:text-accent-orange transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              (11) 97886-8473
            </a>
            <a href="mailto:abcfilm@peliculadecontrolesolar.com.br" className="flex items-center hover:text-accent-orange transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              abcfilm@peliculadecontrolesolar.com.br
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
