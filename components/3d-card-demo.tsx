"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { CinevaneFilm, CINEVANE_FILMS } from "@/lib/cinevane-films";
import { Sparkles } from "lucide-react";

export default function ThreeDCardDemo({
  film = CINEVANE_FILMS[0],
  onInspectFullScorecard,
}: {
  film?: CinevaneFilm;
  onInspectFullScorecard?: (filmId: string) => void;
}) {
  const topCrafts = [...film.crafts].sort((a, b) => b.stars - a.stars).slice(0, 3);

  return (
    <CardContainer className="inter-var w-full" containerClassName="py-2">
      <CardBody className="liquid-glass relative group/card hover:shadow-2xl hover:shadow-amber-500/[0.08] w-full max-w-md rounded-3xl p-6 border border-white/10">
        <CardItem
          translateZ="50"
          className="text-xs font-mono uppercase tracking-wider text-amber-300/90"
        >
          {film.year} · Directed by {film.director}
        </CardItem>
        <CardItem
          translateZ="60"
          className="text-2xl font-instrument text-white mt-1 tracking-tight"
        >
          {film.title}
        </CardItem>
        <CardItem
          as="p"
          translateZ="40"
          className="text-white/65 text-xs max-w-sm mt-2 leading-relaxed"
        >
          {film.tagline}
        </CardItem>
        <CardItem translateZ="90" className="w-full mt-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10">
            <img
              src={film.posterUrl}
              height="600"
              width="800"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover group-hover/card:scale-105 transition-transform duration-500"
              alt={`${film.title} poster`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end justify-between p-4">
              <div>
                <div className="text-[11px] text-white/60">Standout Signal</div>
                <div className="text-xs font-medium text-amber-300">
                  {film.standoutCraft.label} · {film.standoutCraft.score.toFixed(1)} / 5.0
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-white/60">Contested Signal</div>
                <div className="text-xs font-medium text-white/85">
                  {film.contestedCraft.label} · {film.contestedCraft.score.toFixed(1)} / 5.0
                </div>
              </div>
            </div>
          </div>
        </CardItem>

        <CardItem translateZ="55" className="w-full mt-4 space-y-2">
          {topCrafts.map((craft) => (
            <div
              key={craft.craftId}
              className="flex items-center justify-between text-xs py-1 border-b border-white/10"
            >
              <span className="text-white/80">{craft.craftName}</span>
              <span className="font-mono tabular-nums text-amber-300">
                {craft.stars.toFixed(1)} / 5.0 · {craft.sentiment.pos}% Pos
              </span>
            </div>
          ))}
        </CardItem>

        <div className="flex justify-between items-center mt-6 gap-3">
          <CardItem
            translateZ={30}
            className="text-xs font-mono tabular-nums text-white/60"
          >
            {film.reviewCount.toLocaleString()} reviews deconstructed
          </CardItem>
          {onInspectFullScorecard && (
            <CardItem
              translateZ={40}
              as="button"
              type="button"
              onClick={() => onInspectFullScorecard(film.id)}
              className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Deconstruct in NLP</span>
            </CardItem>
          )}
        </div>
      </CardBody>
    </CardContainer>
  );
}
