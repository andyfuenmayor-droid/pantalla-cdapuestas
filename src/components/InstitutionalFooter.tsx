import { INSTITUTIONAL_LOGOS } from '../data/kioskData';
import { LogoImage } from './LogoImage';

export function InstitutionalFooter() {
  return (
    <footer
      aria-label="Entes reguladores e institucionales"
      className="shrink-0 pt-[clamp(6px,0.8dvh,12px)] border-t border-[#2B303B] flex items-center justify-center gap-[clamp(16px,3.2vw,48px)] h-[clamp(36px,4.4dvh,72px)]"
    >
      {INSTITUTIONAL_LOGOS.map((item) => (
        <div
          key={item.id}
          className="h-full max-w-[clamp(64px,16%,160px)] flex items-center justify-center"
        >
          <LogoImage
            src={item.logoPath}
            alt={item.name}
            expectedFile={item.expectedFile}
            className="h-full w-auto max-w-full object-contain rounded-md"
          />
        </div>
      ))}
    </footer>
  );
}
