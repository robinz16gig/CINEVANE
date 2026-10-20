import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="philosophy"
      ref={ref}
      className="bg-black py-28 md:py-40 px-6 overflow-hidden max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-5xl md:text-7xl lg:text-8xl text-white tracking-tight mb-16 md:mb-24"
      >
        Innovation{" "}
        <span className="font-instrument italic text-white/40 font-normal">
          then x
        </span>{" "}
        Vision
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="rounded-3xl overflow-hidden aspect-[4/3] relative border border-white/10 bg-neutral-950"
        >
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
            className="w-full h-full object-cover"
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/80">
            <span>ASPECT-BASED SENTIMENT ENGINE</span>
            <span className="text-amber-300">11 CRAFTS · 1.0–5.0 SCALE</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col justify-center space-y-10"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-amber-300 mb-3">
              Choose your space · Eliminating Destructive Criticism
            </p>
            <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-3">
              Separating Departmental Mastery from Narrative Trade-Offs
            </h3>
            <p className="text-white/65 text-sm md:text-base leading-relaxed">
              Every meaningful breakthrough begins at the intersection of
              disciplined strategy and remarkable creative vision. We operate at
              that crossroads—replacing vague, destructive negativity with
              craft-specific strengths and weaknesses that honor the artisans
              behind every frame, cut, and soundscape.
            </p>
          </div>

          <div className="w-full h-px bg-white/10" />

          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-amber-300 mb-3">
              Shape the future · Evidence-Based Film Analysis
            </p>
            <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-3">
              Star Scores Anchored in Verbatim Reviewer Prose
            </h3>
            <p className="text-white/65 text-sm md:text-base leading-relaxed">
              We believe that the best work emerges when curiosity meets
              conviction. Our NLP process uncovers hidden craft signals and links
              every 1–5 star rating directly to verbatim reviewer commentary for
              transparency that resonates with viewers, critics, and filmmakers.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
