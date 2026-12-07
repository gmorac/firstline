import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/firstlineData';

export type SketchFallbackType =
  | 'hero'
  | 'hand-before'
  | 'portrait-after'
  | 'building-before'
  | 'street-after'
  | 'stilllife-before'
  | 'botanical-after';

interface SketchImageProps {
  src: string;
  alt: string;
  fallbackType: SketchFallbackType;
  className?: string;
}

function SketchFallbackArtwork({ type }: { type: SketchFallbackType }) {
  switch (type) {
    case 'hero':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full bg-[#EFECE3]" aria-hidden="true">
          <defs>
            <pattern id="paperGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#D5CFC1" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#paperGrid)" />
          {/* Construction grid lines in pencil orange */}
          <line x1="40" y1="145" x2="360" y2="145" stroke="#FF5416" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="200" y1="30" x2="200" y2="270" stroke="#FF5416" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="200" cy="145" r="76" fill="none" stroke="#FF5416" strokeWidth="1.6" />
          {/* Graphite eye study */}
          <path d="M 110 145 Q 200 85 290 145 Q 200 205 110 145 Z" fill="none" stroke="#222328" strokeWidth="3" />
          <circle cx="200" cy="145" r="36" fill="#2A2B30" opacity="0.85" />
          <circle cx="200" cy="145" r="16" fill="#0A0A0C" />
          <circle cx="212" cy="133" r="6" fill="#FBF9F4" />
          {/* Hatching shading strokes */}
          <path d="M 122 128 L 144 114 M 134 122 L 158 108 M 248 114 L 274 128 M 140 184 L 172 194" stroke="#3E4047" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 96 104 Q 198 68 304 108" fill="none" stroke="#1E1F24" strokeWidth="4" strokeLinecap="round" />
          {/* Orange vector arrow annotation */}
          <path d="M 280 76 L 238 112" stroke="#FF5416" strokeWidth="2" markerEnd="url(#arrow)" />
        </svg>
      );
    case 'hand-before':
      return (
        <svg viewBox="0 0 240 260" className="w-full h-full bg-[#F6F4EE]" aria-hidden="true">
          <rect x="42" y="132" width="72" height="72" fill="none" stroke="#6B707B" strokeWidth="1.6" strokeDasharray="3 3" />
          <polygon points="42,132 70,104 142,104 114,132" fill="none" stroke="#6B707B" strokeWidth="1.6" />
          <polygon points="114,132 142,104 142,176 114,204" fill="none" stroke="#6B707B" strokeWidth="1.6" />
          <path d="M 136 86 Q 144 48 156 54 Q 162 60 156 90 Q 168 50 180 56 Q 186 64 174 96 Q 190 70 198 78 Q 200 94 182 118 L 154 128 Z" fill="none" stroke="#575B64" strokeWidth="1.8" />
        </svg>
      );
    case 'portrait-after':
      return (
        <svg viewBox="0 0 240 260" className="w-full h-full bg-[#ECE7DA]" aria-hidden="true">
          <ellipse cx="122" cy="128" rx="64" ry="82" fill="#D8D2C3" stroke="#1B1D22" strokeWidth="2.5" />
          <path d="M 122 46 C 165 46 186 90 184 142 C 175 186 150 210 122 210 C 122 140 122 90 122 46 Z" fill="#2A2C33" opacity="0.82" />
          <path d="M 88 112 Q 102 104 114 112 M 136 112 Q 148 104 162 112" stroke="#121316" strokeWidth="2.5" fill="none" />
          <path d="M 122 116 L 118 148 L 128 152" stroke="#121316" strokeWidth="2.2" fill="none" />
          <path d="M 102 172 Q 122 182 142 172" stroke="#121316" strokeWidth="2.5" fill="none" />
          <path d="M 65 82 L 96 68 M 148 188 L 180 172" stroke="#1B1D22" strokeWidth="1.2" opacity="0.6" />
        </svg>
      );
    case 'building-before':
      return (
        <svg viewBox="0 0 240 260" className="w-full h-full bg-[#F5F3ED]" aria-hidden="true">
          <line x1="0" y1="60" x2="240" y2="60" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="0" y1="100" x2="240" y2="100" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="0" y1="140" x2="240" y2="140" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="0" y1="180" x2="240" y2="180" stroke="#CBD5E1" strokeWidth="1" />
          <path d="M 55 190 L 58 84 L 116 74 L 114 196 Z" fill="none" stroke="#646872" strokeWidth="1.8" />
          <path d="M 116 74 L 182 96 L 178 190 L 114 196" fill="none" stroke="#646872" strokeWidth="1.8" />
          <rect x="74" y="102" width="20" height="26" fill="none" stroke="#646872" strokeWidth="1.4" />
          <rect x="136" y="114" width="22" height="24" fill="none" stroke="#646872" strokeWidth="1.4" />
        </svg>
      );
    case 'street-after':
      return (
        <svg viewBox="0 0 240 260" className="w-full h-full bg-[#EAE4D5]" aria-hidden="true">
          <line x1="20" y1="210" x2="120" y2="132" stroke="#FF5416" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
          <line x1="220" y1="210" x2="120" y2="132" stroke="#FF5416" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
          <polygon points="24,42 98,94 98,162 24,216" fill="#2A2C32" opacity="0.85" />
          <polygon points="216,46 142,96 142,162 216,216" fill="#52555E" opacity="0.65" />
          <rect x="108" y="106" width="24" height="46" fill="none" stroke="#18191E" strokeWidth="2" />
          <path d="M 38 92 L 76 112 L 76 146 L 38 164 Z" fill="#EAE4D5" stroke="#18191E" strokeWidth="1.8" />
          <path d="M 158 112 L 194 96 L 194 148 L 158 146 Z" fill="#EAE4D5" stroke="#18191E" strokeWidth="1.8" />
        </svg>
      );
    case 'stilllife-before':
      return (
        <svg viewBox="0 0 240 260" className="w-full h-full bg-[#F5F2EB]" aria-hidden="true">
          <ellipse cx="96" cy="116" rx="34" ry="12" fill="none" stroke="#6B707B" strokeWidth="1.8" />
          <path d="M 62 116 L 68 176 Q 96 190 124 176 L 130 116" fill="none" stroke="#6B707B" strokeWidth="1.8" />
          <path d="M 128 128 Q 148 128 146 150 Q 144 166 125 162" fill="none" stroke="#6B707B" strokeWidth="1.8" />
          <circle cx="164" cy="166" r="24" fill="none" stroke="#6B707B" strokeWidth="1.8" />
        </svg>
      );
    case 'botanical-after':
      return (
        <svg viewBox="0 0 240 260" className="w-full h-full bg-[#E8E2D2]" aria-hidden="true">
          <ellipse cx="120" cy="212" rx="68" ry="14" fill="#23252B" opacity="0.45" />
          <path d="M 88 134 C 74 164 82 208 118 208 C 154 208 162 164 148 134 Z" fill="#2A2C34" />
          <path d="M 98 142 C 92 164 96 192 112 198" stroke="#E8E2D2" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M 118 134 Q 108 82 78 58 M 120 134 Q 124 72 152 46 M 122 134 Q 146 92 178 86" stroke="#18191E" strokeWidth="2.4" fill="none" />
          <ellipse cx="78" cy="58" rx="16" ry="8" transform="rotate(-25 78 58)" fill="#343740" />
          <ellipse cx="152" cy="46" rx="18" ry="9" transform="rotate(20 152 46)" fill="#24262D" />
          <ellipse cx="178" cy="86" rx="16" ry="8" transform="rotate(10 178 86)" fill="#3B3E48" />
        </svg>
      );
  }
}

export function SketchImage({ src, alt, fallbackType, className = '' }: SketchImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`} role="img" aria-label={alt}>
        <SketchFallbackArtwork type={fallbackType} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function BrandLogoMark({ className = 'h-8 w-auto' }: { className?: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <svg
        viewBox="0 0 36 36"
        className="h-8 w-8 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="8" fill="#1F1F23" stroke="#FF5416" strokeWidth="2" />
        <path d="M10 26L24 10" stroke="#FF5416" strokeWidth="3" strokeLinecap="round" />
        <path d="M9 26H27" stroke="#C4F53C" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="Firstline - Paso a Trazo"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
