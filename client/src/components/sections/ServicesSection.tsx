import { Building2, Palette, Shield, Sparkles, Sun, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';

interface ServicesSectionProps {
  onOpenContact: () => void;
}

export default function ServicesSection({ onOpenContact }: ServicesSectionProps) {
  const services = [
    {
      icon: Building2,
      title: 'Películas Arquitetônicas',
      description: 'Controle solar e térmico para ambientes comerciais e residenciais. Reduza até 80% do calor e economize energia.',
      features: [
        'Linha Profissional Refletiva',
        'Linha Alta-Performance',
        'Linha Nano Cerâmica (10 anos garantia)',
        'Bloqueio de 99% dos raios UV'
      ],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Películas Decorativas',
      description: 'Transforme seus espaços com design e privacidade. Ideal para divisórias, portas e janelas de vidro.',
      features: [
        'Variedade de desenhos e cores',
        'Privacidade sem bloquear luz',
        'Fácil remoção sem danos',
        'Smart Film (opaca/transparente)'
      ],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Películas de Segurança',
      description: 'Proteção contra quebras, assaltos e acidentes. Mantém estilhaços presos e aumenta a segurança do vidro.',
      features: [
        'Reduz 95% dos raios UV',
        'Proteção contra vandalismo',
        'Reduz poluição sonora em 30%',
        'Várias espessuras disponíveis'
      ],
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const benefits = [
    {
      icon: Sun,
      title: 'Economia de Energia',
      description: 'Reduza até 80% do calor e diminua gastos com ar-condicionado'
    },
    {
      icon: Shield,
      title: 'Proteção UV',
      description: 'Bloqueie 99% dos raios UV e proteja móveis e pessoas'
    },
    {
      icon: Lock,
      title: 'Segurança',
      description: 'Aumente a segurança contra quebras e tentativas de invasão'
    },
    {
      icon: Sparkles,
      title: 'Conforto Térmico',
      description: 'Mantenha temperatura agradável sem perder luminosidade'
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-subtitle text-accent-orange">Nossos Serviços</span>
          <h2 className="section-title text-primary-dark mt-4 mb-6">
            Soluções Completas em Películas
          </h2>
          <p className="text-lg text-gray-600">
            Oferecemos as melhores soluções em películas para proteção, economia e design. 
            Produtos de qualidade superior com garantia de fábrica.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
            <div
              key={index}
              className="service-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="card-title text-primary-dark mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className="w-5 h-5 bg-accent-orange/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-accent-orange rounded-full"></div>
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={onOpenContact}
                variant="outline"
                className="w-full border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white"
              >
                Solicitar Orçamento
              </Button>
            </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-primary-dark rounded-3xl p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Por Que Escolher Nossas Películas?
            </h3>
            <p className="text-gray-300 text-lg">
              Benefícios comprovados que fazem a diferença no seu dia a dia
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-accent-orange" />
                </div>
                <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                <p className="text-gray-300 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={onOpenContact}
              size="lg"
              className="btn-primary text-lg px-10 py-6"
            >
              Fale com um Especialista
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
