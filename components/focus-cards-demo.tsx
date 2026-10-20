import { FocusCards, FocusCardItem } from "@/components/ui/focus-cards";
import { CINEVANE_FILMS } from "@/lib/cinevane-films";

export default function FocusCardsDemo({
  onSelectFilmId,
}: {
  onSelectFilmId?: (filmId: string) => void;
}) {
  const cards: FocusCardItem[] = CINEVANE_FILMS.slice(0, 6).map((film) => ({
    id: film.id,
    title: `${film.title} (${film.year})`,
    src: film.posterUrl,
    meta: `${film.standoutCraft.label}: ${film.standoutCraft.score.toFixed(1)}/5 · ${film.contestedCraft.label}: ${film.contestedCraft.score.toFixed(1)}/5`,
    subtitle: film.tagline,
  }));

  return (
    <FocusCards
      cards={cards}
      onSelectCard={(card) => {
        if (card.id && onSelectFilmId) {
          onSelectFilmId(card.id);
        }
      }}
    />
  );
}
