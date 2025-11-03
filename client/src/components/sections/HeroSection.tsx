import { ArrowRight, Shield, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary-dark to-primary-dark -z-10"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent-orange/10 rounded-full blur-3xl -z-5"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-dark/5 rounded-full blur-3xl -z-5"></div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 fade-in-left">
            <div className="inline-block">
              <span className="section-subtitle bg-accent-orange/10 text-accent-orange px-4 py-2 rounded-full">
                Mais de 25 anos de experiência
              </span>
            </div>

            <h1 className="hero-title text-primary-dark leading-tight">
              Transforme Seus Ambientes com{' '}
              <span className="gradient-text">Películas de Alta Performance</span>
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
              Especialistas em películas arquitetônicas, decorativas e de segurança. 
              Proteja, economize e valorize seus espaços com soluções inovadoras e garantia de fábrica.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onOpenContact}
                size="lg"
                className="btn-primary text-lg px-8 py-6"
              >
                Solicitar Orçamento Grátis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={() => {
                  const element = document.getElementById('servicos');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 border-accent-orange text-accent-orange hover:bg-accent-orange/10"
              >
                Conhecer Serviços
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-accent-orange/10 rounded-full mx-auto mb-2">
                  <Award className="w-6 h-6 text-accent-orange" />
                </div>
                <div className="text-3xl font-bold text-white">+154</div>
                <div className="text-sm text-gray-300">Projetos</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-accent-orange/10 rounded-full mx-auto mb-2">
                  <Users className="w-6 h-6 text-accent-orange" />
                </div>
                <div className="text-3xl font-bold text-white">99%</div>
                <div className="text-sm text-gray-300">Satisfação</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-accent-orange/10 rounded-full mx-auto mb-2">
                  <Shield className="w-6 h-6 text-accent-orange" />
                </div>
                <div className="text-3xl font-bold text-white">25+</div>
                <div className="text-sm text-gray-300">Anos</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative fade-in-right">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                alt="Escritório moderno com películas"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/50 to-transparent"></div>
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-primary-dark/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-accent-orange/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300 mb-1">Economia de Energia</p>
                    <p className="text-3xl font-bold text-accent-orange">Até 80%</p>
                  </div>
                  <div className="w-16 h-16 bg-accent-orange/10 rounded-full flex items-center justify-center">
                    <Shield className="w-8 h-8 text-accent-orange" />
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Badge */}
            <div className="absolute -top-6 -right-6 bg-accent-orange text-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-xl rotate-12 hover:rotate-0 transition-transform">
              <span className="text-3xl font-bold">25+</span>
              <span className="text-xs">Anos de</span>
              <span className="text-xs font-bold">Experiência</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
