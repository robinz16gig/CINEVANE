"use client";

import React from "react";
import {
  ParallaxHeroImages,
  ParallaxHeroCard,
} from "@/components/ui/parallax-hero-images";
import { CINEVANE_FILMS } from "@/lib/cinevane-films";

export default function ParallaxHeroImagesDemo({
  onSelectFilmId,
}: {
  onSelectFilmId?: (filmId: string) => void;
}) {
  const items: ParallaxHeroCard[] = CINEVANE_FILMS.slice(0, 4).map((film) => ({
    id: film.id,
    title: film.title,
    craftHighlight: film.standoutCraft.label,
    score: `${film.standoutCraft.score.toFixed(1)} / 5.0`,
    src: film.posterUrl,
  }));

  return (
    <ParallaxHeroImages items={items} onSelectCard={onSelectFilmId} />
  );
}
