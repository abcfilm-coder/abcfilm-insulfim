import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BlogSection() {
  const articles = [
    {
      id: 1,
      title: '5 Benefícios das Películas de Controle Solar',
      excerpt: 'Descubra como as películas podem reduzir custos com energia e aumentar o conforto do seu ambiente.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      date: '15 Out 2024',
      category: 'Dicas'
    },
    {
      id: 2,
      title: 'Como Escolher a Película Ideal para Seu Projeto',
      excerpt: 'Guia completo para escolher entre películas arquitetônicas, decorativas e de segurança.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
      date: '10 Out 2024',
      category: 'Guias'
    },
    {
      id: 3,
      title: 'Película Nano Cerâmica: Tecnologia e Proteção',
      excerpt: 'Conheça a tecnologia por trás das películas Nano Cerâmicas e seus benefícios para a saúde.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      date: '05 Out 2024',
      category: 'Tecnologia'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-subtitle text-accent-orange">Blog</span>
          <h2 className="section-title text-primary-dark mt-4 mb-6">
            Conteúdos e Novidades
          </h2>
          <p className="text-lg text-gray-600">
            Fique por dentro das últimas novidades, dicas e informações sobre películas.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map(article => (
            <article
              key={article.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-semibold text-accent-orange bg-accent-orange/10 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {article.date}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-primary-dark mb-3 group-hover:text-accent-orange transition-colors">
                  {article.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {article.excerpt}
                </p>

                <button className="flex items-center text-accent-orange font-semibold hover:gap-2 transition-all">
                  Ler mais
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white"
          >
            Ver Todos os Artigos
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
