import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';

const navItems = [
  { label: 'Información del juego', href: '#game' },
  { label: 'Campeones', href: '#champions' },
  {
    label: 'Noticias',
    href: '#news',
    dropdown: ['Todos', 'Actualizaciones de juego', 'Esports', 'Desarrolladores', 'Historia', 'Medios', 'Comunidad', 'Riot Games']
  },
  { label: 'Notas de Versión', href: '#patch' },
  {
    label: 'Descubre',
    href: '#discover',
    dropdown: ['Hall of Legends', 'Protectores de LoL', 'Riot Mobile']
  },
  { label: 'Esports', href: '#esports' },
  { label: 'Universo', href: '#universe' },
  { label: 'Soporte', href: '#support' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#010a13]/95 backdrop-blur-md border-b border-[#1e2328]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#c8aa6e] flex items-center justify-center">
                <span className="text-[#010a13] font-bold text-xs">RG</span>
              </div>
              <div className="w-px h-6 bg-[#1e2328] hidden sm:block" />
              <img
                src="/lol-logo.png"
                alt="League of Legends"
                className="h-8 w-auto hidden sm:block"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#f0e6d2] hover:text-[#0ac8b9] transition-colors duration-200 uppercase tracking-wider"
                >
                  {item.label}
                  {item.dropdown && <ChevronDown className="w-3 h-3" />}
                </a>
                
                {/* Dropdown */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-[#0a1428] border border-[#1e2328] shadow-xl animate-fade-in">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem}
                        href="#"
                        className="block px-4 py-3 text-sm text-[#f0e6d2] hover:text-[#0ac8b9] hover:bg-[#1e2328] transition-colors duration-200"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 text-[#f0e6d2] hover:text-[#0ac8b9] transition-colors duration-200">
              <Globe className="w-4 h-4" />
              <span className="text-sm">ES-MX</span>
            </button>
            
            <a
              href="#play"
              className="btn-primary hidden sm:block"
            >
              Jugar ahora
            </a>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-[#f0e6d2] p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#010a13]/98 border-t border-[#1e2328] animate-fade-in">
            <div className="py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <a
                    href={item.href}
                    className="block px-4 py-3 text-[#f0e6d2] hover:text-[#0ac8b9] hover:bg-[#0a1428] transition-colors duration-200 uppercase text-sm font-medium"
                    onClick={() => !item.dropdown && setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                  {item.dropdown && (
                    <div className="pl-4">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem}
                          href="#"
                          className="block px-4 py-2 text-sm text-[#a09b8c] hover:text-[#0ac8b9] transition-colors duration-200"
                        >
                          {subItem}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="px-4 pt-4">
                <a href="#play" className="btn-primary block text-center">
                  Jugar ahora
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
