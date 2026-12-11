import { useState } from 'react';
import { ActionDialog, type ActiveSelection } from './components/ActionDialog';
import { AnimalitosSection } from './components/AnimalitosSection';
import { InstitutionalFooter } from './components/InstitutionalFooter';
import { KioskHeader } from './components/KioskHeader';
import { NonWinnersBanner } from './components/NonWinnersBanner';
import { QuickOperationsRow } from './components/QuickOperationsRow';
import { TriplesSection } from './components/TriplesSection';
import {
  ANIMALITOS_GAMES,
  TRIPLES_GAMES,
  type AnimalitoGame,
  type QuickOperationItem,
  type TripleLotteryGame,
} from './data/kioskData';

export function App() {
  const [selection, setSelection] = useState<ActiveSelection | null>(null);

  const handlePromoterMode = () => {
    setSelection({
      category: 'Terminal',
      title: 'Modo Promotor',
      detail: 'Acción lista para conectar con el flujo de autenticación de promotor.',
    });
  };

  const handleComments = () => {
    setSelection({
      category: 'Atención',
      title: 'Comentarios',
      detail: 'Acción lista para abrir el módulo de comentarios o soporte del kiosko.',
    });
  };

  const handleQuickOperation = (operation: QuickOperationItem) => {
    setSelection({
      category: 'Operación Rápida',
      title: operation.label,
      detail: `Handler listo para iniciar el flujo de ${operation.label} (${operation.id}).`,
    });
  };

  const handleSelectAnimalito = (game: AnimalitoGame) => {
    setSelection({
      category: 'Animalitos',
      title: game.name,
      detail: `Sorteo seleccionado (${game.id}). Estado actual: ${game.statusLabel}.`,
    });
  };

  const handleSelectTriple = (game: TripleLotteryGame) => {
    setSelection({
      category: 'Triples y Loterías',
      title: game.name,
      detail: `Lotería seleccionada (${game.id}). Handler listo para pantalla de jugada.`,
    });
  };

  const handleRegisterNonWinner = () => {
    setSelection({
      category: 'Promociones',
      title: 'Registrar Ticket No Ganador',
      detail: 'Handler listo para activar el escáner QR/código de barras del kiosko.',
    });
  };

  return (
    <div className="h-dvh w-screen overflow-hidden bg-[#0A0C0F] flex items-center justify-center">
      <main className="h-full w-full max-w-[calc(100dvh*9/16)] bg-[#111317] overflow-hidden flex flex-col justify-between px-[clamp(14px,2.2vw,32px)] py-[clamp(12px,1.5dvh,28px)] gap-[clamp(10px,1.35dvh,22px)]">
        <KioskHeader onPromoterMode={handlePromoterMode} onComments={handleComments} />

        <QuickOperationsRow onSelectOperation={handleQuickOperation} />

        <AnimalitosSection games={ANIMALITOS_GAMES} onSelectGame={handleSelectAnimalito} />

        <TriplesSection games={TRIPLES_GAMES} onSelectGame={handleSelectTriple} />

        <NonWinnersBanner onRegister={handleRegisterNonWinner} />

        <InstitutionalFooter />
      </main>

      <ActionDialog selection={selection} onClose={() => setSelection(null)} />
    </div>
  );
}

export default App;
