import { COMPRA_Y_GANA_LOGO } from '../data/kioskData';
import { LogoImage } from './LogoImage';

interface NonWinnersBannerProps {
  onRegister: () => void;
}

export function NonWinnersBanner({ onRegister }: NonWinnersBannerProps) {
  return (
    <section
      aria-label="Compra y Gana"
      className="shrink-0 bg-[#1A1D24] border border-[#F5B700] rounded-xl px-[clamp(12px,1.6vw,24px)] py-[clamp(8px,1.1dvh,18px)] flex items-center justify-between gap-3"
    >
      <div className="min-w-0 flex items-center gap-[clamp(10px,1.3vw,18px)]">
        <div className="h-[clamp(36px,4.2dvh,64px)] w-[clamp(56px,8vw,96px)] rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
          <LogoImage
            src={COMPRA_Y_GANA_LOGO.logoPath}
            alt={COMPRA_Y_GANA_LOGO.name}
            expectedFile={COMPRA_Y_GANA_LOGO.expectedFile}
            fallbackTone="light"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="min-w-0 flex flex-col">
          <span className="text-[clamp(12px,1.45dvh,22px)] font-bold text-white uppercase leading-tight truncate">
            COMPRA Y GANA
          </span>
          <span className="text-[clamp(10px,1.15dvh,17px)] text-[#94A3B8] leading-tight truncate">
            Escanea tu ticket y participa
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onRegister}
        className="shrink-0 whitespace-nowrap bg-[#F5B700] text-[#111317] font-bold text-[clamp(11px,1.3dvh,19px)] tracking-wide px-[clamp(14px,2vw,28px)] py-[clamp(8px,1.1dvh,16px)] rounded-lg transition-transform duration-100 active:scale-[0.98]"
      >
        REGISTRA TU TICKET
      </button>
    </section>
  );
}
