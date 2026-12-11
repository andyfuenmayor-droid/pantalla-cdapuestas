import { useState } from 'react';

interface LogoImageProps {
  src: string;
  alt: string;
  expectedFile: string;
  className?: string;
  fallbackTone?: 'dark' | 'light';
}

/**
 * Renderiza estrictamente el archivo real de imagen sin modificar colores,
 * proporciones ni tipografía. Si el archivo aún no existe en public/logos/,
 * muestra un marcador técnico sobrio con el nombre de archivo esperado.
 */
export function LogoImage({
  src,
  alt,
  expectedFile,
  className = 'w-full h-full object-contain',
  fallbackTone = 'dark',
}: LogoImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const toneClasses =
      fallbackTone === 'light'
        ? 'border-[#CBD5E1] text-[#64748B] bg-[#F8FAFC]'
        : 'border-[#2B303B] text-[#64748B] bg-[#111317]';

    return (
      <div
        role="img"
        aria-label={`${alt} (pendiente: ${expectedFile})`}
        className={`w-full h-full rounded-md border border-dashed px-1.5 py-1 flex items-center justify-center text-center ${toneClasses}`}
      >
        <span className="font-mono text-[10px] leading-tight break-all">
          {expectedFile}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
