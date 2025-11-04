import { useState } from 'react';
import { Play, X } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

export default function VideosSection() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const videos = [
    {
      id: 1,
      title: 'Aplicação de Película Arquitetônica',
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      description: 'Veja como aplicamos películas de controle solar em edifícios comerciais'
    },
    {
      id: 2,
      title: 'Película de Segurança - Proteção Total',
      thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      description: 'Proteção contra quebras e assaltos com nossas películas de segurança'
    },
    {
      id: 3,
      title: 'Transformação de Escritório',
      thumbnail: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      description: 'Antes e depois de um escritório com película decorativa'
    },
    {
      id: 4,
      title: 'Economia de Energia - Resultados Reais',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      description: 'Veja a redução de até 80% no calor com nossas películas'
    },
    {
      id: 5,
      title: 'Instalação em Residência',
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      description: 'Processo completo de instalação em residência'
    },
    {
      id: 6,
      title: 'Película Decorativa - Criatividade',
      thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      description: 'Designs criativos com películas decorativas'
    }
  ];

  return (
    <section id="videos" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <AnimatedSection animation="fade-up">
            <span className="section-subtitle text-accent-orange">Galeria de Vídeos</span>
            <h2 className="section-title text-white mt-4 mb-6">
              Veja Nossos Trabalhos em Ação
            </h2>
            <p className="text-lg text-gray-300">
              Confira vídeos de aplicações, transformações e resultados dos nossos projetos
            </p>
          </AnimatedSection>
        </div>

        {/* Videos Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <AnimatedSection key={video.id} animation="scale" delay={index * 100}>
              <div
                onClick={() => setSelectedVideo(video.embedUrl)}
                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="aspect-video overflow-hidden bg-black">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 bg-accent-orange rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>

                {/* Video Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                  <h3 className="text-white font-bold text-sm mb-1 line-clamp-2">{video.title}</h3>
                  <p className="text-gray-300 text-xs line-clamp-1">{video.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent-orange transition-colors z-10"
              aria-label="Fechar vídeo"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Video Container */}
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="100%"
                src={selectedVideo}
                title="Vídeo ABC Film"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
