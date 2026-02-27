import { useEffect, useRef, useState } from 'react';

export default function Style() {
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
      className="relative py-24 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/style-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#010a13]/90 via-[#010a13]/70 to-transparent" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Character */}
          <div
            className={`relative transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-[#c8aa6e]/30 transform rotate-3" />
              <div className="absolute -inset-4 border border-[#0ac8b9]/20 transform -rotate-2" />
              
              {/* Character Image */}
              <img
                src="/champion-style.png"
                alt="Champion with style"
                className="relative z-10 w-full max-w-md mx-auto"
              />
            </div>
          </div>

          {/* Right Content - Text */}
          <div
            className={`transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Subtitle */}
            <p className="text-sm font-bold text-[#0ac8b9] uppercase tracking-widest mb-2">
              Domina con
            </p>

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl font-bold text-[#f0e6d2] uppercase tracking-wider mb-6">
              Estilo
            </h2>

            {/* Description */}
            <p className="text-[#a09b8c] text-base leading-relaxed mb-8 max-w-md">
              Cambia la apariencia de tus campeones favoritos con aspectos y personaliza tu estilo.
            </p>

            {/* CTA Button */}
            <a
              href="#play"
              className="btn-primary inline-block"
            >
              Juega ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
