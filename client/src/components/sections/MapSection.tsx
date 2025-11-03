import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

export default function MapSection() {
  return (
    <section id="localizacao" className="py-20 bg-primary-dark">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="fade-up">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-subtitle text-accent-orange">Localização</span>
          <h2 className="section-title text-white mt-4 mb-6">
            Visite Nossa Loja
          </h2>
          <p className="text-lg text-gray-300">
            Venha conhecer nossa estrutura e conversar com nossos especialistas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px]">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0897029434386!2d-46.55164!3d-23.619722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce4a6e6e6e6e6d%3A0x6e6e6e6e6e6e6e6e!2sAv.%20Pres.%20Kennedy%2C%202802%20-%20Santa%20Paula%2C%20S%C3%A3o%20Caetano%20do%20Sul%20-%20SP%2C%2009572-200!5e0!3m2!1spt-BR!2sbr!4v1234567890"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-accent-orange/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent-orange" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Endereço</h3>
                  <p className="text-gray-300">
                    Av. Pres. Kennedy, 2802<br />
                    Santa Paula<br />
                    São Caetano do Sul - SP<br />
                    CEP: 09572-200
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-accent-orange/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent-orange" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Telefone</h3>
                  <p className="text-gray-300">
                    <a href="tel:+5511978868473" className="hover:text-accent-orange transition-colors">
                      (11) 97886-8473
                    </a>
                    <br />
                    <a href="tel:+551149916259" className="hover:text-accent-orange transition-colors">
                      (11) 4991-6259
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-accent-orange/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent-orange" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">E-mail</h3>
                  <p className="text-gray-300">
                    <a href="mailto:abcfilm@peliculadecontrolesolar.com.br" className="hover:text-accent-orange transition-colors">
                      abcfilm@peliculadecontrolesolar.com.br
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-accent-orange/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-orange/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent-orange" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Horário de Funcionamento</h3>
                  <p className="text-gray-300">
                    Segunda a Sexta: 8h às 18h<br />
                    Sábado: 8h às 13h<br />
                    Domingo: Fechado
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
