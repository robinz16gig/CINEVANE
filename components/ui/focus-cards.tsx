"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
    onSelect,
  }: {
    card: FocusCardItem;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
    onSelect?: (card: FocusCardItem) => void;
  }) => (
    <button
      type="button"
      onClick={() => onSelect?.(card)}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      aria-label={`Inspect ${card.title} craft scorecard`}
      className={cn(
        "rounded-2xl relative bg-neutral-900 overflow-hidden h-72 md:h-96 w-full text-left transition-all duration-300 ease-out border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer",
        hovered !== null && hovered !== index && "blur-sm scale-[0.98] opacity-60"
      )}
    >
      <img
        src={card.src}
        alt={card.title}
        referrerPolicy="no-referrer"
        className="object-cover w-full h-full absolute inset-0"
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent flex flex-col justify-end py-6 px-6 transition-opacity duration-300",
          hovered === index ? "opacity-100" : "opacity-85"
        )}
      >
        {card.meta && (
          <div className="text-xs font-mono tabular-nums text-amber-300/90 mb-1">
            {card.meta}
          </div>
        )}
        <div className="text-xl md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
          {card.title}
        </div>
        {card.subtitle && (
          <p className="text-xs text-white/75 mt-2 line-clamp-2 leading-relaxed">
            {card.subtitle}
          </p>
        )}
      </div>
    </button>
  )
);

Card.displayName = "Card";

export type FocusCardItem = {
  id?: string;
  title: string;
  src: string;
  meta?: string;
  subtitle?: string;
};

export function FocusCards({
  cards,
  onSelectCard,
}: {
  cards: FocusCardItem[];
  onSelectCard?: (card: FocusCardItem) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto md:px-6 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
          onSelect={onSelectCard}
        />
      ))}
    </div>
  );
}
