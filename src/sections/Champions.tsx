import { useEffect, useRef, useState } from 'react';
import { Sword, Shield, Zap, Crosshair, Heart, Skull } from 'lucide-react';

const roles = [
  { name: 'ASESINOS', icon: Skull },
  { name: 'LUCHADORES', icon: Sword },
  { name: 'MAGOS', icon: Zap },
  { name: 'TIRADORES', icon: Crosshair },
  { name: 'SOPORTES', icon: Heart },
  { name: 'TANQUES', icon: Shield },
];

export default function Champions() {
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
      id="champions"
      className="py-20 bg-gradient-to-b from-[#f5f5f5] to-[#e8e8e8]"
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
              Elige tu
            </p>

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl font-bold text-[#010a13] uppercase tracking-wider mb-6">
              Campeón
            </h2>

            {/* Description */}
            <p className="text-[#1e2328] text-base leading-relaxed mb-8 max-w-md">
              Ya sea que prefieras lanzarte directo a la batalla, apoyar a tus compañeros de equipo, o algo intermedio, hay un lugar para ti en la Grieta.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#champions"
                className="bg-[#c8aa6e] text-[#010a13] px-6 py-3 font-bold uppercase text-sm tracking-wider transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
              >
                Descubrir más campeones
              </a>
              <a
                href="#play"
                className="bg-[#0ac8b9] text-[#010a13] px-6 py-3 font-bold uppercase text-sm tracking-wider transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
              >
                Juega ahora
              </a>
            </div>

            {/* Role Icons */}
            <div className="flex flex-wrap gap-6">
              {roles.map((role, index) => {
                const Icon = role.icon;
                return (
                  <div
                    key={role.name}
                    className={`flex flex-col items-center gap-2 group cursor-pointer transition-all duration-400 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${400 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 flex items-center justify-center border-2 border-[#1e2328] group-hover:border-[#c8aa6e] group-hover:bg-[#c8aa6e] transition-all duration-200">
                      <Icon className="w-5 h-5 text-[#1e2328] group-hover:text-[#010a13] transition-colors duration-200" />
                    </div>
                    <span className="text-xs font-bold text-[#5b5a56] group-hover:text-[#010a13] transition-colors duration-200">
                      {role.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Content - Character Image */}
          <div
            className={`relative transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Circular Frame */}
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Decorative Circle */}
              <div className="absolute inset-0 rounded-full border-2 border-[#c8aa6e]/30" />
              <div className="absolute inset-4 rounded-full border border-[#c8aa6e]/20" />
              
              {/* Character Image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/akali.png"
                  alt="Akali - La Asesina Furtiva"
                  className="w-[120%] h-[120%] object-contain object-center"
                />
              </div>
            </div>

            {/* Character Name */}
            <div className="text-center mt-4">
              <p className="text-xl font-bold text-[#010a13] uppercase tracking-wider">
                Akali
              </p>
              <p className="text-sm text-[#5b5a56]">La Asesina Furtiva</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
