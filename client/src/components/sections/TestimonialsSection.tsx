import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: 'Carlos Eduardo Silva',
      role: 'Proprietário de Escritório',
      location: 'São Caetano do Sul - SP',
      rating: 5,
      text: 'A ABC Film transformou nosso escritório! A redução do calor foi impressionante e conseguimos economizar mais de 40% na conta de energia. A equipe foi super profissional e o trabalho ficou impecável. Recomendo muito!',
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      name: 'Mariana Costa',
      role: 'Arquiteta',
      location: 'Santo André - SP',
      rating: 5,
      text: 'Trabalho com a ABC Film há anos e sempre indico para meus clientes. A qualidade das películas é excepcional e o atendimento é diferenciado. Eles entendem as necessidades de cada projeto e entregam soluções perfeitas.',
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      name: 'Roberto Mendes',
      role: 'Gerente de Facilities',
      location: 'São Paulo - SP',
      rating: 5,
      text: 'Aplicamos películas de segurança em todas as vitrines da nossa loja. Além da proteção contra vandalismo, o ambiente ficou mais confortável para os clientes. Investimento que valeu muito a pena!',
      image: 'https://i.pravatar.cc/150?img=33'
    },
    {
      name: 'Ana Paula Rodrigues',
      role: 'Proprietária Residencial',
      location: 'São Bernardo do Campo - SP',
      rating: 5,
      text: 'Instalei a película Nano Cerâmica na minha casa e a diferença foi notável! O calor diminuiu muito, os móveis pararam de desbotar e ainda tenho toda a luminosidade natural. Estou muito satisfeita!',
      image: 'https://i.pravatar.cc/150?img=45'
    },
    {
      name: 'Fernando Santos',
      role: 'Síndico de Condomínio',
      location: 'Diadema - SP',
      rating: 5,
      text: 'Contratamos a ABC Film para aplicar películas em todo o condomínio. O resultado superou as expectativas! Profissionais pontuais, trabalho limpo e organizado. A garantia de 10 anos também foi um diferencial importante.',
      image: 'https://i.pravatar.cc/150?img=68'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const handleManualNavigation = (action: () => void) => {
    setIsAutoPlaying(false);
    action();
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section id="depoimentos" className="py-20 bg-primary-dark text-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent-orange/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-orange/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-subtitle text-accent-orange">Depoimentos</span>
          <h2 className="section-title text-white mt-4 mb-6">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista
          </p>
        </div>

        {/* Carousel */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Main Testimonial Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20 min-h-[400px] flex flex-col justify-between">
              {/* Quote Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-accent-orange/20 rounded-full flex items-center justify-center">
                  <Quote className="w-8 h-8 text-accent-orange" />
                </div>
              </div>

              {/* Testimonial Text */}
              <div className="flex-1 mb-8">
                <p className="text-xl md:text-2xl leading-relaxed text-white/90 italic">
                  "{testimonials[currentIndex].text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full border-2 border-accent-orange"
                />
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-300">
                    {testimonials[currentIndex].role}
                  </p>
                  <p className="text-sm text-gray-400">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-orange text-accent-orange" />
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
              <Button
                onClick={() => handleManualNavigation(prevSlide)}
                size="icon"
                className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                onClick={() => handleManualNavigation(nextSlide)}
                size="icon"
                className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleManualNavigation(() => goToSlide(index))}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-12 h-3 bg-accent-orange'
                    : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="text-center mt-6 text-gray-400">
            <span className="text-white font-bold">{currentIndex + 1}</span> / {testimonials.length}
          </div>
        </div>
      </div>
    </section>
  );
}
