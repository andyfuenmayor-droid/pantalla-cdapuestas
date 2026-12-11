import { MessageSquare, ShieldCheck } from 'lucide-react';
import { BRAND_LOGO } from '../data/kioskData';
import { LogoImage } from './LogoImage';

interface KioskHeaderProps {
  onPromoterMode: () => void;
  onComments: () => void;
}

export function KioskHeader({ onPromoterMode, onComments }: KioskHeaderProps) {
  return (
    <header className="shrink-0 flex items-center justify-between gap-3 h-[clamp(48px,5.4dvh,88px)] pb-1.5 border-b border-[#2B303B]">
      <div className="h-[clamp(36px,4.2dvh,64px)] max-w-[46%] flex items-center justify-start">
        <LogoImage
          src={BRAND_LOGO.logoPath}
          alt={BRAND_LOGO.name}
          expectedFile={BRAND_LOGO.expectedFile}
          className="h-full w-auto max-w-full object-contain object-left rounded-lg"
        />
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onPromoterMode}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B700] text-[#111317] font-semibold text-[clamp(11px,1.25dvh,18px)] px-[clamp(12px,1.8vw,22px)] py-[clamp(6px,0.85dvh,12px)] transition-transform duration-100 active:scale-[0.98]"
        >
          <ShieldCheck className="w-[clamp(13px,1.4dvh,20px)] h-[clamp(13px,1.4dvh,20px)] shrink-0" strokeWidth={2.2} />
          <span className="whitespace-nowrap">Modo Promotor</span>
        </button>

        <button
          type="button"
          onClick={onComments}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1D24] border border-[#2B303B] text-white font-semibold text-[clamp(11px,1.25dvh,18px)] px-[clamp(12px,1.8vw,22px)] py-[clamp(6px,0.85dvh,12px)] transition-colors duration-100 active:scale-[0.98] active:border-[#F5B700]"
        >
          <MessageSquare className="w-[clamp(13px,1.4dvh,20px)] h-[clamp(13px,1.4dvh,20px)] shrink-0 text-[#94A3B8]" strokeWidth={2} />
          <span className="whitespace-nowrap">Comentarios</span>
        </button>
      </div>
    </header>
  );
}
