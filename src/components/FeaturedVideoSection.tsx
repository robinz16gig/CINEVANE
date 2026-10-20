import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function FeaturedVideoSection({
  onExploreMore,
}: {
  onExploreMore?: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="rounded-3xl overflow-hidden aspect-video relative border border-white/10 bg-neutral-950"
      >
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4"
          className="w-full h-full object-cover"
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="liquid-glass rounded-2xl p-6 md:p-8 max-w-md border border-white/15">
            <p className="text-xs font-mono uppercase tracking-widest text-amber-300 mb-2">
              Our Approach
            </p>
            <p className="text-white text-sm md:text-base leading-relaxed">
              Moving from &ldquo;Did you like it?&rdquo; to &ldquo;Why did it
              work?&rdquo; Cinevane turns reviews into structured signals. We
              believe in curiosity-driven exploration—every project starts with a
              question, and every craft answer opens a new door to innovation.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onExploreMore}
            className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Explore more
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
