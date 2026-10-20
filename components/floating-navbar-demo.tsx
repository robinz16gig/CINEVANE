"use client";

import React from "react";
import { FloatingNav, FloatingNavItem } from "@/components/ui/floating-navbar";

export default function FloatingNavbarDemo({
  onOpenAnalyzer,
}: {
  onOpenAnalyzer?: () => void;
}) {
  const navItems: FloatingNavItem[] = [
    {
      name: "11 Crafts",
      link: "#crafts",
    },
    {
      name: "Scorecards",
      link: "#scorecards",
    },
    {
      name: "NLP Pipeline",
      link: "#services",
    },
    {
      name: "About",
      link: "#about",
    },
  ];

  return <FloatingNav navItems={navItems} onOpenAnalyzer={onOpenAnalyzer} />;
}
