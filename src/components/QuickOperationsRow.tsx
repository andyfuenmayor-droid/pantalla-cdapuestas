import { QrCode, ScanQrCode, Smartphone } from 'lucide-react';
import { QUICK_OPERATIONS, type QuickOperationId, type QuickOperationItem } from '../data/kioskData';

interface QuickOperationsRowProps {
  onSelectOperation: (operation: QuickOperationItem) => void;
}

function OperationIcon({ id }: { id: QuickOperationId }) {
  const iconClass = 'w-[clamp(20px,2.5dvh,38px)] h-[clamp(20px,2.5dvh,38px)] text-[#F5B700] shrink-0';

  switch (id) {
    case 'recargar-qr':
      return <QrCode className={iconClass} strokeWidth={1.9} />;
    case 'pagar-qr':
      return <ScanQrCode className={iconClass} strokeWidth={1.9} />;
    case 'pago-movil':
      return <Smartphone className={iconClass} strokeWidth={1.9} />;
  }
}

export function QuickOperationsRow({ onSelectOperation }: QuickOperationsRowProps) {
  return (
    <section aria-label="Operaciones rápidas" className="shrink-0 grid grid-cols-3 gap-[clamp(8px,1.1dvh,18px)]">
      {QUICK_OPERATIONS.map((operation) => (
        <button
          key={operation.id}
          type="button"
          onClick={() => onSelectOperation(operation)}
          className="h-[clamp(48px,6dvh,104px)] bg-[#1A1D24] border border-[#2B303B] rounded-xl px-[clamp(10px,1.4vw,22px)] flex items-center justify-between gap-2 text-left transition-transform duration-100 active:scale-[0.98] active:border-[#F5B700]"
        >
          <span className="text-[clamp(12px,1.45dvh,22px)] font-semibold text-white leading-tight">
            {operation.label}
          </span>
          <OperationIcon id={operation.id} />
        </button>
      ))}
    </section>
  );
}
