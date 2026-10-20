"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";

export interface HoverEffectItem {
  id?: string;
  title: string;
  description: string;
  meta?: string;
  badge?: string;
  link?: string;
}

export const HoverEffect = ({
  items,
  className,
  onSelectItem,
  selectedId,
}: {
  items: HoverEffectItem[];
  className?: string;
  onSelectItem?: (item: HoverEffectItem) => void;
  selectedId?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-6",
        className
      )}
    >
      {items.map((item, idx) => {
        const isSelected = selectedId && item.id === selectedId;
        return (
          <button
            key={item.id ?? item.title}
            type="button"
            onClick={() => onSelectItem?.(item)}
            className="relative group block p-2 h-full w-full text-left cursor-pointer focus-visible:outline-none"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 h-full w-full bg-white/[0.08] block rounded-3xl"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.15 },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.15, delay: 0.1 },
                  }}
                />
              )}
            </AnimatePresence>
            <Card
              className={cn(
                isSelected && "ring-1 ring-amber-400/60 bg-white/[0.04]"
              )}
            >
              {item.meta && (
                <div className="text-xs font-mono tabular-nums text-white/50 flex items-center justify-between">
                  <span>{item.meta}</span>
                  {item.badge && (
                    <span className="text-amber-300/90">{item.badge}</span>
                  )}
                </div>
              )}
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </Card>
          </button>
        );
      })}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "liquid-glass rounded-2xl h-full w-full p-5 overflow-hidden border border-white/10 group-hover:border-white/25 relative z-20 transition-colors",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-1">{children}</div>
      </div>
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4
      className={cn(
        "text-white font-semibold tracking-tight mt-2 text-lg",
        className
      )}
    >
      {children}
    </h4>
  );
};

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        "mt-2 text-white/65 tracking-normal leading-relaxed text-sm",
        className
      )}
    >
      {children}
    </p>
  );
};
