import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';

interface GallerySectionProps {
  onOpenContact: () => void;
}

export default function GallerySection({ onOpenContact }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState('todos');

  const filters = [
    { id: 'todos', label: 'Todos' },
    { id: 'arquitetonicas', label: 'Arquitetônicas' },
    { id: 'decorativas', label: 'Decorativas' },
    { id: 'seguranca', label: 'Segurança' }
  ];

  const projects = [
    {
      id: 1,
      category: 'arquitetonicas',
      title: 'Edifício Comercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
      description: 'Película de controle solar em fachada completa'
    },
    {
      id: 2,
      category: 'arquitetonicas',
      title: 'Escritório Moderno',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      description: 'Redução de 70% do calor e economia energética'
    },
    {
      id: 3,
      category: 'decorativas',
      title: 'Divisórias de Vidro',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop',
      description: 'Película decorativa com privacidade'
    },
    {
      id: 4,
      category: 'seguranca',
      title: 'Vitrine de Loja',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
      description: 'Película de segurança anti-vandalismo'
    },
    {
      id: 5,
      category: 'arquitetonicas',
      title: 'Residência de Alto Padrão',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      description: 'Película Nano Cerâmica com 10 anos de garantia'
    },
    {
      id: 6,
      category: 'decorativas',
      title: 'Sala de Reuniões',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop',
      description: 'Smart Film opaca/transparente'
    }
  ];

  const filteredProjects = activeFilter === 'todos'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="galeria" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="section-subtitle text-accent-orange">Galeria</span>
          <h2 className="section-title text-white mt-4 mb-6">
            Serviços Realizados
          </h2>
          <p className="text-lg text-gray-300">
            Confira alguns dos nossos trabalhos e veja a qualidade que entregamos em cada projeto.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-accent-orange text-white shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <AnimatedSection key={project.id} animation="scale" delay={index * 100}>
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-200">{project.description}</p>
                </div>
              </div>
            </div>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-primary-dark/50 to-accent-orange/10 rounded-2xl p-12 border border-white/10">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Quer Ver Seu Projeto Aqui?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Transforme seus ambientes com nossas películas de alta qualidade. 
            Solicite um orçamento gratuito e sem compromisso.
          </p>
          <Button
            onClick={onOpenContact}
            size="lg"
            className="btn-primary text-lg px-10 py-6"
          >
            Solicitar Orçamento Grátis
          </Button>
        </div>
      </div>
    </section>
  );
}
