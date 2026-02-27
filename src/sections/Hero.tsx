import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Entrance animations
    const logo = logoRef.current;
    const tagline = taglineRef.current;
    const cta = ctaRef.current;

    if (logo) {
      logo.style.opacity = '0';
      logo.style.transform = 'scale(0.9)';
      setTimeout(() => {
        logo.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        logo.style.opacity = '1';
        logo.style.transform = 'scale(1)';
      }, 200);
    }

    if (tagline) {
      tagline.style.opacity = '0';
      tagline.style.transform = 'translateY(30px)';
      setTimeout(() => {
        tagline.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        tagline.style.opacity = '1';
        tagline.style.transform = 'translateY(0)';
      }, 400);
    }

    if (cta) {
      cta.style.opacity = '0';
      cta.style.transform = 'translateY(30px)';
      setTimeout(() => {
        cta.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        cta.style.opacity = '1';
        cta.style.transform = 'translateY(0)';
      }, 600);
    }

    // Parallax effect on scroll
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        const bg = heroRef.current.querySelector('.hero-bg') as HTMLElement;
        if (bg) {
          bg.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="hero-bg absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#010a13]/60 via-transparent to-[#010a13]" />
      
      {/* Animated Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#c8aa6e]/30 rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-[#0ac8b9]/40 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-[#c8aa6e]/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-[#0ac8b9]/30 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-16">
        {/* Logo */}
        <img
          ref={logoRef}
          src="/lol-logo.png"
          alt="League of Legends"
          className="w-full max-w-md mx-auto mb-8"
        />

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-[#f0e6d2] text-sm sm:text-base md:text-lg uppercase tracking-widest mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          League of Legends: un MOBA 5v5 en el que dos equipos se enfrentan para destruir el nexo enemigo
        </p>

        {/* CTA Button */}
        <a
          ref={ctaRef}
          href="#play"
          className="btn-primary inline-block animate-pulse-glow"
        >
          Juega gratis
        </a>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#010a13] to-transparent" />
    </section>
  );
}
