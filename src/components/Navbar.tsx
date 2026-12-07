import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogoMark } from './SketchImage';

interface NavbarProps {
  onJoinClick: () => void;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'beneficios', label: 'Beneficios' },
  { id: 'como-funciona', label: 'Cómo funciona' },
  { id: 'galeria', label: 'Galería' },
  { id: 'testimonios', label: 'Testimonios' },
  { id: 'planes', label: 'Planes' },
];

export function Navbar({ onJoinClick }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pencil-orange rounded-md"
        >
          <BrandLogoMark className="h-8 w-auto object-contain" />
          <span className="hidden sm:inline-block font-display text-xl text-on-surface font-bold tracking-tight whitespace-nowrap">
            Firstline{' '}
            <span className="text-pencil-orange text-xs font-semibold tracking-wider ml-1">
              Paso a Trazo
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pencil-orange rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-pencil-orange font-bold'
                    : 'text-on-surface-variant font-semibold hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJoinClick}
            className="inline-flex items-center justify-center bg-pencil-orange text-pure-white font-display text-sm sm:text-base font-bold px-4 sm:px-6 py-2.5 rounded-lg shadow-[4px_4px_0px_#0A0A0C] hover:shadow-[6px_6px_0px_#0A0A0C] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 transition-all cursor-pointer whitespace-nowrap"
          >
            Unirme a la comunidad
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-lg bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container border-t border-surface-variant px-6 py-4 space-y-2 shadow-xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className={`block py-2 text-sm font-display font-semibold rounded transition-colors ${
                activeId === item.id ? 'text-pencil-orange' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
