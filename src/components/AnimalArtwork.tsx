import { useState } from 'react';
import { ANIMALS } from '../data/labData';

interface AnimalArtworkProps {
  animalId: string;
  alt?: string;
  className?: string;
}

function CustomSvgAnimal({ animalId }: { animalId: string }) {
  if (animalId === 'dog') {
    return (
      <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="180" fill="#F3EFE6" />
        <ellipse cx="120" cy="148" rx="70" ry="14" fill="#E3DACB" />
        <ellipse cx="120" cy="116" rx="38" ry="32" fill="#C98A55" />
        <ellipse cx="120" cy="124" rx="22" ry="20" fill="#F2DFC6" />
        <circle cx="120" cy="74" r="30" fill="#D5965F" />
        <ellipse cx="90" cy="74" rx="11" ry="24" transform="rotate(14 90 74)" fill="#8F572B" />
        <ellipse cx="150" cy="74" rx="11" ry="24" transform="rotate(-14 150 74)" fill="#8F572B" />
        <ellipse cx="120" cy="84" rx="14" ry="10" fill="#F8E9D5" />
        <ellipse cx="120" cy="80" rx="6" ry="4.5" fill="#292524" />
        <circle cx="109" cy="68" r="3.8" fill="#1C1917" />
        <circle cx="131" cy="68" r="3.8" fill="#1C1917" />
        <path d="M114 87 Q120 93 126 87" stroke="#292524" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <rect x="96" y="132" width="13" height="20" rx="6" fill="#C98A55" />
        <rect x="131" y="132" width="13" height="20" rx="6" fill="#C98A55" />
      </svg>
    );
  }

  if (animalId === 'lion') {
    return (
      <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="180" fill="#FDF6E7" />
        <ellipse cx="120" cy="150" rx="72" ry="14" fill="#EFE0BE" />
        <circle cx="120" cy="86" r="46" fill="#B45309" />
        <circle cx="94" cy="56" r="11" fill="#D97706" />
        <circle cx="146" cy="56" r="11" fill="#D97706" />
        <circle cx="120" cy="86" r="31" fill="#F5B952" />
        <ellipse cx="120" cy="96" rx="14" ry="10" fill="#FDE6B7" />
        <polygon points="113,90 127,90 120,97" fill="#78350F" />
        <circle cx="108" cy="80" r="3.6" fill="#1C1917" />
        <circle cx="132" cy="80" r="3.6" fill="#1C1917" />
        <path d="M114 101 Q120 105 126 101" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="120" cy="138" rx="34" ry="18" fill="#E5A23E" />
      </svg>
    );
  }

  if (animalId === 'bird') {
    return (
      <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
        <rect width="240" height="180" fill="#EBF6FC" />
        <path d="M24 142 Q120 124 216 146" stroke="#8B684C" strokeWidth="7" fill="none" strokeLinecap="round" />
        <ellipse cx="118" cy="96" rx="38" ry="27" fill="#0284C7" />
        <ellipse cx="126" cy="102" rx="22" ry="17" fill="#F8FAFC" />
        <circle cx="146" cy="70" r="21" fill="#0369A1" />
        <polygon points="164,66 184,72 164,78" fill="#F59E0B" />
        <circle cx="152" cy="66" r="3.5" fill="#0F172A" />
        <path d="M84 96 L52 114 L68 119 L92 104 Z" fill="#0369A1" />
        <path d="M98 92 Q122 80 132 106 Q108 112 98 92 Z" fill="#0EA5E9" />
        <line x1="114" y1="121" x2="114" y2="136" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="130" y1="121" x2="130" y2="136" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="180" fill="#EEF4F6" />
      <circle cx="120" cy="90" r="52" fill="#D5ECEA" />
      <circle cx="96" cy="76" r="11" fill="#0F766E" />
      <circle cx="120" cy="66" r="12" fill="#0F766E" />
      <circle cx="144" cy="76" r="11" fill="#0F766E" />
      <path
        d="M95 104 C95 88 145 88 145 104 C145 120 132 126 120 122 C108 126 95 120 95 104 Z"
        fill="#0F766E"
      />
    </svg>
  );
}

export function AnimalArtwork({ animalId, alt, className = '' }: AnimalArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const animal = ANIMALS.find((a) => a.id === animalId);

  if (animal?.imagePath && !imgFailed) {
    return (
      <img
        src={animal.imagePath}
        alt={alt || `${animal.name} wildlife illustration`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`h-full w-full overflow-hidden ${className}`}>
      <CustomSvgAnimal animalId={animalId} />
    </div>
  );
}

interface HeroImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: HeroImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex h-full w-full flex-col items-center justify-center bg-teal-50 p-6 text-center ${className}`}>
        <span className="font-display text-lg font-semibold text-teal-900">My Favourite Animal Lab</span>
        <span className="mt-1 text-sm text-teal-700">Discover, Plan, Write &amp; Improve</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
