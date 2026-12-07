import { Share2 } from 'lucide-react';
import { useState } from 'react';
import { BrandLogoMark } from './SketchImage';

export function Footer() {
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'Firstline - Paso a Trazo',
      text: 'Aprende a dibujar desde cero en comunidad con lápiz, grafito y carboncillo.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2500);
    } catch {
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2500);
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogoMark className="h-8 w-auto object-contain" />
              <span className="font-display text-xl text-on-surface font-bold tracking-tight">
                Firstline
              </span>
            </div>
            <p className="font-body text-base text-on-surface-variant max-w-sm leading-relaxed">
              El espacio formativo y colaborativo para dominar el lápiz, el carboncillo y el
              grafito. De principiante total a creador con trazo firme y voz propia.
            </p>
            <div className="text-xs font-display font-semibold text-electric-lime">
              Comunidad activa en vivo · Sesiones semanales en español
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-display text-sm text-on-surface font-bold tracking-wider uppercase">
              Explorar
            </div>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <a
                  href="#beneficios"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('beneficios');
                  }}
                  className="hover:text-pencil-orange transition-colors"
                >
                  Beneficios
                </a>
              </li>
              <li>
                <a
                  href="#como-funciona"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('como-funciona');
                  }}
                  className="hover:text-pencil-orange transition-colors"
                >
                  Cómo funciona
                </a>
              </li>
              <li>
                <a
                  href="#galeria"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('galeria');
                  }}
                  className="hover:text-pencil-orange transition-colors"
                >
                  Galería de alumnos
                </a>
              </li>
              <li>
                <a
                  href="#planes"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('planes');
                  }}
                  className="hover:text-pencil-orange transition-colors"
                >
                  Membresías
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-display text-sm text-on-surface font-bold tracking-wider uppercase">
              Compartir
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Compartir comunidad"
                className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface hover:bg-pencil-orange hover:text-pure-white transition-all shadow-[2px_2px_0px_#0A0A0C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pencil-orange"
              >
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            {copiedNotice ? (
              <p className="font-body text-xs text-electric-lime font-semibold">
                Enlace copiado al portapapeles.
              </p>
            ) : (
              <p className="font-body text-sm text-sketch-lead">
                Comparte Firstline con alguien que quiera empezar a dibujar desde cero.
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-surface-variant/40 flex flex-col md:flex-row items-center justify-between gap-4 font-body text-sm text-sketch-lead">
          <p>
            © 2025 Firstline - Paso a Trazo. Todos los derechos reservados. Diseñado para artistas
            que manchan el papel.
          </p>
        </div>
      </div>
    </footer>
  );
}
