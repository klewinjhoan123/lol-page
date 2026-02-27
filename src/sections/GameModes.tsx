import { useEffect, useRef, useState } from 'react';

const gameModes = [
  {
    id: 'summoners-rift',
    name: 'GRIETA DEL INVOCADOR',
    description: 'El modo de juego más popular. Despeja tu carril, sumérgete en batallas épicas en equipo de 5v5 y destruye el nexo enemigo antes de que destruyan el tuyo.',
  },
  {
    id: 'aram',
    name: 'ARAM',
    description: 'All Random All Mid. Una batalla caótica 5v5 en un solo carril con campeones aleatorios.',
  },
  {
    id: 'tft',
    name: 'TEAMFIGHT TACTICS',
    description: 'Un juego de estrategia por turnos donde compites contra otros jugadores construyendo un equipo de campeones.',
  },
];

export default function GameModes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeMode, setActiveMode] = useState('summoners-rift');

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

  const currentMode = gameModes.find((mode) => mode.id === activeMode);

  return (
    <section
      ref={sectionRef}
      id="game"
      className="py-24 bg-[#010a13]"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            {/* Subtitle */}
            <p className="text-sm font-bold text-[#5b5a56] uppercase tracking-widest mb-2">
              Múltiples maneras de
            </p>

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl font-bold text-[#f0e6d2] uppercase tracking-wider mb-8">
              Jugar
            </h2>

            {/* CTA Button */}
            <a
              href="#play"
              className="btn-primary inline-block mb-10"
            >
              Juega ahora
            </a>

            {/* Game Mode Tabs */}
            <div className="flex flex-wrap gap-4 mb-8">
              {gameModes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeMode === mode.id
                      ? 'bg-[#c8aa6e] text-[#010a13]'
                      : 'bg-transparent border border-[#1e2328] text-[#a09b8c] hover:border-[#c8aa6e] hover:text-[#c8aa6e]'
                  }`}
                >
                  {mode.name}
                </button>
              ))}
            </div>

            {/* Mode Description */}
            <div className="min-h-[120px]">
              <h3 className="text-lg font-bold text-[#c8aa6e] uppercase tracking-wider mb-3">
                {currentMode?.name}
              </h3>
              <p className="text-[#a09b8c] text-sm leading-relaxed">
                {currentMode?.description}
              </p>
            </div>
          </div>

          {/* Right Content - Map Image */}
          <div
            className={`relative transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="relative">
              {/* Decorative Circle Frame */}
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 rounded-full border-2 border-[#1e2328]" />
                <div className="absolute inset-4 rounded-full border border-[#c8aa6e]/30" />
                
                {/* Map Image */}
                <div className="absolute inset-8 rounded-full overflow-hidden">
                  <img
                    src="/summoners-rift.png"
                    alt="Summoner's Rift"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#c8aa6e]/50" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#c8aa6e]/50" />
            </div>

            {/* Mode Label */}
            <div className="text-center mt-6">
              <p className="text-xs font-bold text-[#5b5a56] uppercase tracking-wider">
                El modo de juego más popular
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
