import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
  appLogo?: string;
}

export default function Footer({ onOpenContact, appLogo }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div>
            {appLogo ? (
              <img src={appLogo} alt="ABC Film" className="h-16 md:h-20 object-contain mb-4" />
            ) : (
              <h3 className="logo-text text-3xl mb-4">
                ABC<span className="text-accent-orange">Film</span>
              </h3>
            )}
            <p className="text-gray-300 text-sm leading-relaxed">
              Mais de 25 anos de experiência em películas arquitetônicas, decorativas e de segurança. 
              Qualidade e satisfação garantidas.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-bold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('sobre')}
                  className="text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('servicos')}
                  className="text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('galeria')}
                  className="text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  Galeria
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('blog')}
                  className="text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contato</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+5511978868473"
                  className="flex items-start text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                  <span>(11) 97886-8473</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+551149916259"
                  className="flex items-start text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                  <span>(11) 4991-6259</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:abcfilm@peliculadecontrolesolar.com.br"
                  className="flex items-start text-gray-300 hover:text-accent-orange transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                  <span>abcfilm@peliculadecontrolesolar.com.br</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Localização */}
          <div>
            <h4 className="font-bold text-lg mb-4">Localização</h4>
            <div className="flex items-start text-gray-300 text-sm mb-4">
              <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
              <div>
                <p>Av. Pres. Kennedy, 2802</p>
                <p>Bairro: Santa Paula</p>
                <p>São Caetano do Sul - SP</p>
                <p>CEP: 09572-200</p>
              </div>
            </div>
            <div className="flex space-x-4 mt-4">
              <a
                href="#"
                className="text-gray-300 hover:text-accent-orange transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-accent-orange transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} ABC Film. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
