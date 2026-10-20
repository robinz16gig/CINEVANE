"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ParallaxHeroCard {
  id: string;
  title: string;
  craftHighlight: string;
  score: string;
  src: string;
}

export const ParallaxHeroImages = ({
  items,
  className,
  onSelectCard,
}: {
  items: ParallaxHeroCard[];
  className?: string;
  onSelectCard?: (id: string) => void;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yFast = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const ySlow = useTransform(scrollYProgress, [0, 1], [-20, 25]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full pt-4",
        className
      )}
    >
      {items.slice(0, 4).map((item, idx) => {
        const yMotion = idx % 2 === 0 ? yFast : ySlow;
        return (
          <motion.button
            key={item.id}
            type="button"
            style={{ y: yMotion }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectCard?.(item.id)}
            aria-label={`Select ${item.title} (${item.craftHighlight} ${item.score})`}
            className="liquid-glass group relative rounded-2xl overflow-hidden aspect-[16/10] text-left border border-white/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <img
              src={item.src}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent p-3.5 flex flex-col justify-end">
              <div className="text-[11px] font-mono tabular-nums text-amber-300 truncate">
                {item.craftHighlight} · {item.score}
              </div>
              <div className="text-sm font-semibold text-white truncate mt-0.5">
                {item.title}
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
