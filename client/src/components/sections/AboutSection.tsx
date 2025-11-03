import { CheckCircle2, Target, Users, Award } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-primary-dark">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <AnimatedSection animation="fade-right">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
                alt="Equipe ABC Film"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -right-8 bg-primary-dark rounded-2xl p-6 shadow-xl max-w-xs border border-accent-orange/30">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent-orange/10 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-accent-orange" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent-orange">99%</p>
                  <p className="text-sm text-gray-300">Clientes Satisfeitos</p>
                </div>
              </div>
            </div>
          </div>
          </AnimatedSection>

          {/* Right - Content */}
          <AnimatedSection animation="fade-left" delay={200}>
          <div className="space-y-6">
            <div>
              <span className="section-subtitle text-accent-orange">Sobre Nós</span>
              <h2 className="section-title text-white mt-4">
                Pioneiros em Películas de Alta Performance
              </h2>
            </div>

            <p className="text-lg text-gray-300 leading-relaxed">
              A <strong>ABC Film</strong> é a empresa pioneira que atua na área de aplicação de Window Film 
              (película de controle solar, película de segurança, película arquitetônica e película decorativa), 
              com experiência há mais de <strong>25 anos no mercado</strong>, sempre trabalhando com películas 
              de qualidade e alta performance.
            </p>

            <p className="text-gray-300 leading-relaxed">
              Aplicamos películas na construção civil e arquiteturas juntos com arquitetos, decoradores, 
              engenheiros e vidraceiros ou direto com o proprietário do ambiente (casas, apartamentos, 
              escritórios, fachadas, lojas, envidraçamento de sacadas e vitrines) ou onde se deseja a 
              instalação do serviço descrito.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Técnicos Capacitados</h4>
                  <p className="text-sm text-gray-300">Profissionais treinados e certificados</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Garantia de Fábrica</h4>
                  <p className="text-sm text-gray-300">Produtos com garantia e qualidade superior</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Atendimento Personalizado</h4>
                  <p className="text-sm text-gray-300">Soluções sob medida para cada projeto</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-accent-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-accent-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Excelente Estrutura</h4>
                  <p className="text-sm text-gray-300">Equipamentos modernos e estoque completo</p>
                </div>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-primary-dark/50 to-accent-orange/10 rounded-2xl p-6 mt-8 border border-accent-orange/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-orange rounded-full flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">Nosso Compromisso</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Prezar pela satisfação total de nossos consumidores e pela qualidade de nossos produtos, 
                    contando com profissionais qualificados em todos os setores e variado estoque para toda 
                    linha Automotiva, Comercial, Segurança e Decorativa.
                  </p>
                </div>
              </div>
            </div>
          </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
