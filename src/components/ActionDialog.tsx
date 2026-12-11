import { X } from 'lucide-react';

export interface ActiveSelection {
  category: string;
  title: string;
  detail: string;
}

interface ActionDialogProps {
  selection: ActiveSelection | null;
  onClose: () => void;
}

export function ActionDialog({ selection, onClose }: ActionDialogProps) {
  if (!selection) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kiosk-dialog-title"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#1A1D24] border border-[#2B303B] rounded-xl p-6 flex flex-col gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F5B700]">
              {selection.category}
            </span>
            <h3 id="kiosk-dialog-title" className="text-xl font-bold text-white">
              {selection.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 rounded-lg bg-[#111317] border border-[#2B303B] text-[#94A3B8] flex items-center justify-center active:border-[#F5B700] active:text-white"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <p className="text-sm text-[#94A3B8] leading-relaxed">{selection.detail}</p>

        <button
          type="button"
          onClick={onClose}
          className="w-full bg-[#F5B700] text-[#111317] font-bold text-sm py-3 rounded-lg transition-transform duration-100 active:scale-[0.98]"
        >
          VOLVER AL LOBBY
        </button>
      </div>
    </div>
  );
}
