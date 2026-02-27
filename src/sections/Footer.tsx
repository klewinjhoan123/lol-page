import { Youtube, Twitter, Facebook, Instagram } from 'lucide-react';

const footerLinks = [
  { label: 'Acerca de League of Legends', href: '#' },
  { label: 'Estado del Servicio', href: '#' },
  { label: 'Asistencia', href: '#' },
  { label: 'Descarga la aplicación Riot Mobile', href: '#' },
];

const legalLinks = [
  { label: 'Aviso de privacidad', href: '#' },
  { label: 'Términos de servicio', href: '#' },
  { label: 'Preferencias de Cookies', href: '#' },
];

const socialLinks = [
  { icon: Youtube, href: '#', label: 'Youtube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-[#010a13] border-t border-[#1e2328]">
      {/* Main Footer */}
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-12">
        {/* Links Row */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-bold text-[#f0e6d2] hover:text-[#0ac8b9] uppercase tracking-wider transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 flex items-center justify-center border border-[#1e2328] text-[#f0e6d2] hover:border-[#c8aa6e] hover:text-[#c8aa6e] transition-all duration-200 hover:scale-110"
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-[#c8aa6e] flex items-center justify-center">
            <span className="text-[#010a13] font-bold text-xl">RG</span>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-center text-xs text-[#5b5a56] max-w-2xl mx-auto mb-6">
          ™ & © 2026 Riot Games Inc. Todos los derechos reservados. Riot Games, League of Legends y PvP.net son marcas comerciales, marcas de servicios o marcas registradas de Riot Games, Inc.
        </p>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {legalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs text-[#f0e6d2] hover:text-[#0ac8b9] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* ESRB Rating Bar */}
      <div className="bg-[#0a1428] border-t border-[#1e2328]">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* ESRB Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-16 bg-white flex items-center justify-center">
                <span className="text-[#010a13] font-bold text-xs text-center leading-tight">
                  TEEN
                </span>
              </div>
              <div className="text-xs text-[#a09b8c]">
                <p>Sangre</p>
                <p>Violencia de fantasía</p>
                <p>Temas insinuantes moderados</p>
                <p>Uso de alcohol y tabaco</p>
                <p>Interacciones en línea no clasificadas por la ESRB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
