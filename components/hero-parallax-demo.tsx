"use client";

import React from "react";
import { HeroParallax, ParallaxProductItem } from "@/components/ui/hero-parallax";
import { CINEVANE_FILMS } from "@/lib/cinevane-films";

export default function HeroParallaxDemo({
  onSelectFilmId,
}: {
  onSelectFilmId?: (filmId: string) => void;
}) {
  const products: ParallaxProductItem[] = CINEVANE_FILMS.map((film) => ({
    id: film.id,
    title: `${film.title} (${film.year})`,
    subtitle: film.director,
    thumbnail: film.posterUrl,
    standout: `${film.standoutCraft.label}: ${film.standoutCraft.score.toFixed(1)}/5`,
    contested: `Contested: ${film.contestedCraft.label} (${film.contestedCraft.score.toFixed(1)}/5)`,
  }));

  return <HeroParallax products={products} onSelectFilm={onSelectFilmId} />;
}
