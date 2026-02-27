import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    tag: 'Esports',
    date: '19/2/2026',
    title: 'Americas Cup - Guía',
    description: '¡Más información sobre el torneo de 5 días con plazas para el bootcamp en juego!',
    image: '/news-1.jpg',
  },
  {
    id: 2,
    tag: 'Esports',
    date: '18/2/2026',
    title: 'Playoffs y final de LCS Lock-In 2026 - Guía',
    description: '¿Quién obtendrá la primera victoria de la temporada 2026 y representará a NA en el FST?',
    image: '/news-2.jpg',
  },
  {
    id: 3,
    tag: 'Esports',
    date: '13/2/2026',
    title: 'LRN y LRN 2026 Split 1 - Guía',
    description: 'Todo lo que necesitas saber sobre el split 1 de la LRN y la LRS.',
    image: '/news-3.jpg',
  },
];

export default function News() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="news"
      className="py-20 bg-[#010a13]"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
        {/* Section Title */}
        <h2
          className={`text-2xl sm:text-3xl font-bold text-[#c8aa6e] uppercase tracking-wider mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Noticias Destacadas
        </h2>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <article
              key={item.id}
              className={`group cursor-pointer transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="relative overflow-hidden border border-[#1e2328] group-hover:border-[#c8aa6e] transition-colors duration-300">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010a13] to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-6 bg-[#0a1428]">
                  {/* Meta */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold text-[#0ac8b9] uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <span className="text-xs text-[#5b5a56]">{item.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#f0e6d2] mb-2 group-hover:text-[#c8aa6e] transition-colors duration-200 line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#a09b8c] line-clamp-2 mb-4">
                    {item.description}
                  </p>

                  {/* Read More */}
                  <div className="flex items-center gap-2 text-[#c8aa6e] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span>Leer más</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
