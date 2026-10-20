"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";

export interface FloatingNavItem {
  name: string;
  link: string;
  icon?: React.ReactNode;
}

export const FloatingNav = ({
  navItems,
  className,
  onOpenAnalyzer,
}: {
  navItems: FloatingNavItem[];
  className?: string;
  onOpenAnalyzer?: () => void;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious() ?? 0;
      const direction = current - previous;
      if (scrollYProgress.get() < 0.08) {
        setVisible(false);
      } else {
        if (direction < 0 || current > 0.12) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          initial={{
            opacity: 0,
            y: -60,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          exit={{
            y: -60,
            opacity: 0,
          }}
          transition={{
            duration: 0.2,
          }}
          className={cn(
            "flex max-w-fit fixed top-4 inset-x-0 mx-auto rounded-full liquid-glass z-[5000] px-6 py-2.5 items-center justify-between gap-8 border border-white/15 shadow-2xl",
            className
          )}
        >
          <a
            href="#top"
            className="flex items-center gap-2 text-white font-instrument text-xl tracking-tight whitespace-nowrap shrink-0"
          >
            <Globe className="w-4 h-4 text-amber-300" />
            <span>Cinevane</span>
          </a>

          <nav className="hidden sm:flex items-center gap-6">
            {navItems.map((navItem, idx) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                className="relative text-white/75 items-center flex text-xs font-medium hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{navItem.name}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenAnalyzer}
            className="liquid-glass text-xs font-medium relative text-white px-4 py-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Analyze Review</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
