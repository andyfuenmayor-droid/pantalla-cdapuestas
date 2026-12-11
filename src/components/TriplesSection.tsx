import type { TripleLotteryGame } from '../data/kioskData';
import { LogoImage } from './LogoImage';

interface TriplesSectionProps {
  games: TripleLotteryGame[];
  onSelectGame: (game: TripleLotteryGame) => void;
}

export function TriplesSection({ games, onSelectGame }: TriplesSectionProps) {
  const activeGames = games.filter((game) => game.active);

  return (
    <section aria-labelledby="section-triples" className="flex-[0.95] min-h-0 flex flex-col gap-[clamp(5px,0.8dvh,12px)]">
      <div className="shrink-0 flex items-center gap-2.5">
        <span className="w-[3px] h-[clamp(14px,1.6dvh,24px)] bg-[#F5B700] rounded-xs shrink-0" aria-hidden="true" />
        <h2
          id="section-triples"
          className="text-[clamp(12px,1.4dvh,22px)] font-bold tracking-wide text-white uppercase leading-none"
        >
          TRIPLE Y TERMINALES
        </h2>
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-4 grid-rows-2 gap-[clamp(6px,0.9dvh,14px)]">
        {activeGames.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => onSelectGame(game)}
            className="h-full min-h-0 bg-[#1A1D24] border border-[#2B303B] rounded-xl p-[clamp(6px,0.9dvh,14px)] flex flex-col items-center justify-between gap-[clamp(5px,0.7dvh,10px)] transition-transform duration-100 active:scale-[0.98] active:border-[#F5B700]"
          >
            <div className="w-full flex-1 min-h-0 bg-white rounded-lg p-[clamp(4px,0.7dvh,10px)] flex items-center justify-center">
              <LogoImage
                src={game.logoPath}
                alt={game.name}
                expectedFile={game.expectedFile}
                fallbackTone="light"
                className="w-full h-full object-contain"
              />
            </div>

            <span className="w-full shrink-0 text-[clamp(10px,1.15dvh,18px)] font-semibold text-white text-center truncate leading-tight">
              {game.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
