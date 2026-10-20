import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CardSpotlightDemo from "@/components/card-spotlight-demo";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-white/40 text-sm tracking-widest uppercase mb-6"
        >
          About Us · The Single-Score Fallacy
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight max-w-5xl mb-8"
        >
          Pioneering{" "}
          <span className="font-instrument italic font-normal text-amber-300">
            then
          </span>{" "}
          ideas for minds that{" "}
          <span className="font-instrument italic font-normal text-white/60">
            then
          </span>{" "}
          create, build, and inspire.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
          className="text-white/65 text-base md:text-lg max-w-3xl leading-relaxed mb-14"
        >
          Cinema is a symphony of 11 distinct crafts, yet review platforms
          compress thousands of words of nuanced critique into a single summary
          percentage. Cinevane uses Natural Language Processing to deconstruct
          why a film worked—and where it faltered.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.65, delay: 0.25, ease: "easeOut" }}
        >
          <CardSpotlightDemo />
        </motion.div>
      </div>
    </section>
  );
}
