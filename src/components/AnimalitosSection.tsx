import { ANIMALITOS_LOGO_SURFACE, type AnimalitoGame, type LogoSurface } from '../data/kioskData';
import { LogoImage } from './LogoImage';

interface AnimalitosSectionProps {
  games: AnimalitoGame[];
  onSelectGame: (game: AnimalitoGame) => void;
}

function getLogoSurfaceClass(surface: LogoSurface): string {
  switch (surface) {
    case 'white':
      return 'bg-white rounded-lg p-[clamp(4px,0.55dvh,9px)]';
    case 'black':
      return 'bg-black rounded-lg p-[clamp(4px,0.55dvh,9px)]';
    case 'transparent':
      return 'p-1';
  }
}

export function AnimalitosSection({ games, onSelectGame }: AnimalitosSectionProps) {
  const activeGames = games.filter((game) => game.active);
  const hasThreeRows = activeGames.length > 6;

  return (
    <section
      aria-labelledby="section-animalitos"
      className={`${hasThreeRows ? 'flex-[1.72]' : 'flex-[1.35]'} min-h-0 flex flex-col gap-[clamp(5px,0.8dvh,12px)]`}
    >
      <div className="shrink-0 flex items-center gap-2.5">
        <span className="w-[3px] h-[clamp(14px,1.6dvh,24px)] bg-[#F5B700] rounded-xs shrink-0" aria-hidden="true" />
        <h2
          id="section-animalitos"
          className="text-[clamp(12px,1.4dvh,22px)] font-bold tracking-wide text-white uppercase leading-none"
        >
          ANIMALITOS
        </h2>
      </div>

      <div
        className={`flex-1 min-h-0 grid grid-cols-3 ${
          hasThreeRows ? 'grid-rows-3' : 'grid-rows-2'
        } gap-[clamp(6px,0.9dvh,14px)]`}
      >
        {activeGames.map((game) => {
          const surface = game.logoSurface ?? ANIMALITOS_LOGO_SURFACE;

          return (
            <button
              key={game.id}
              type="button"
              onClick={() => onSelectGame(game)}
              className="h-full min-h-0 bg-[#1A1D24] border border-[#2B303B] rounded-xl p-[clamp(6px,0.85dvh,14px)] flex flex-col items-center justify-between gap-[clamp(4px,0.55dvh,10px)] text-center transition-transform duration-100 active:scale-[0.98] active:border-[#F5B700]"
            >
              <div
                className={`w-full flex-1 min-h-0 flex items-center justify-center ${getLogoSurfaceClass(surface)}`}
              >
                <LogoImage
                  src={game.logoPath}
                  alt={game.name}
                  expectedFile={game.expectedFile}
                  fallbackTone={surface === 'white' ? 'light' : 'dark'}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="w-full shrink-0 flex flex-col items-center gap-[clamp(2px,0.28dvh,5px)]">
                <span className="w-full text-[clamp(11px,1.25dvh,20px)] font-semibold text-white truncate leading-tight">
                  {game.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[clamp(9px,0.95dvh,14px)] text-[#94A3B8] leading-none">
                  <span
                    className={`w-[clamp(5px,0.58dvh,9px)] h-[clamp(5px,0.58dvh,9px)] rounded-full shrink-0 ${
                      game.isOpen ? 'bg-[#10B981]' : 'bg-[#64748B]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{game.statusLabel}</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
