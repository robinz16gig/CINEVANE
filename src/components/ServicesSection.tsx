import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { NLP_PIPELINE_STAGES, CraftId } from "@/lib/cinevane-films";
import CardHoverEffectDemo from "@/components/card-hover-effect-demo";
import { ArrowUpRight } from "lucide-react";

const STAGE_EXAMPLES = [
  {
    step: "01",
    inputLabel: "Raw Audience & Critic Review Corpus (Unstructured Text)",
    inputSample:
      '"Greig Fraser\'s monochrome infrared arena sequence on Giedi Prime and thunderous sandworm sub-bass are a generational theatrical benchmark, though the third-act political timeline feels compressed."',
    outputLabel: "Ingested Document Metadata",
    outputSample:
      "DocID: CV-2024-8841 · Source: Verified Theatrical IMAX Review · Length: 28 tokens · Single-Score Bias Stripped",
  },
  {
    step: "02",
    inputLabel: "Sentence & Contrastive Clause Segmentation",
    inputSample:
      'Clause A: "Greig Fraser\'s monochrome infrared arena sequence... and thunderous sandworm sub-bass are a generational theatrical benchmark" | Conjunction: "though" | Clause B: "the third-act political timeline feels compressed."',
    outputLabel: "Extracted Cinema Entities & Lexicon Hits",
    outputSample:
      'Entities: [Greig Fraser -> Cinematography], [sandworm sub-bass -> Sound Design], [third-act timeline -> Story & Screenplay]',
  },
  {
    step: "03",
    inputLabel: "Aspect-Based Sentiment Classification (ABSA)",
    inputSample:
      "Evaluating polarity independently on either side of contrastive pivot ('though'):",
    outputLabel: "Classified Craft Polarity Vectors",
    outputSample:
      "Cinematography: POSITIVE (97% conf) · Sound Design: POSITIVE (96% conf) · Story & Screenplay: NEGATIVE/MIXED (88% conf)",
  },
  {
    step: "04",
    inputLabel: "Weighted Bayesian 1–5 Star Scorecard Calibration",
    inputSample:
      "Aggregating 14,820 classified review vectors with direct verbatim evidence traceability:",
    outputLabel: "Synthesized 11-Craft Scorecard Signal",
    outputSample:
      "Cinematography: 5.0 / 5.0 · Sound Design: 5.0 / 5.0 · Story & Screenplay: 4.0 / 5.0 (Spread Delta: 1.0 stars)",
  },
];

export default function ServicesSection({
  selectedCraftId,
  onSelectCraft,
  onOpenNlpAnalyzer,
}: {
  selectedCraftId: CraftId | "all";
  onSelectCraft: (craftId: CraftId) => void;
  onOpenNlpAnalyzer?: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [audienceLens, setAudienceLens] = useState<
    "viewer" | "critic" | "filmmaker"
  >("viewer");

  const activeStage = NLP_PIPELINE_STAGES[activeStageIndex];
  const activeStageExample = STAGE_EXAMPLES[activeStageIndex];

  const services = [
    {
      tag: "Strategy · Ingestion & Classification Pipeline",
      title: "Research & Insight",
      subtitle: "Collect → Preprocess → Classify",
      description:
        "We dig deep into unstructured review data, linguistic syntax, and aspect-level sentiment to surface the craft signals that drive meaningful, lasting film literacy.",
      videoUrl:
        "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4",
      actionLabel: "Inspect 4-Stage Pipeline",
      targetId: "pipeline-inspector",
    },
    {
      tag: "Craft · 11-Craft Scorecards",
      title: "Design & Execution",
      subtitle: "Viewers · Critics & Educators · Filmmakers",
      description:
        "From raw review prose to calibrated 1–5 star scorecards, we obsess over every detail to deliver evidence-backed evaluations that feel effortless and read with precision.",
      videoUrl:
        "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4",
      actionLabel: "Explore 11 Cinema Crafts",
      targetId: "crafts",
    },
  ];

  return (
    <section
      id="services"
      ref={ref}
      className="bg-black py-24 md:py-36 px-6 overflow-hidden max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-5xl text-white tracking-tight font-semibold"
        >
          What we do
        </motion.h2>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-white/40 text-sm tracking-widest uppercase"
        >
          Our services · NLP Pipeline &amp; 11 Crafts
        </motion.span>
      </div>

      {/* Two-Card Liquid Glass Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{
              duration: 0.65,
              delay: 0.15 + index * 0.12,
              ease: "easeOut",
            }}
            className="liquid-glass rounded-3xl overflow-hidden group border border-white/10 flex flex-col justify-between"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
              <video
                src={service.videoUrl}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-amber-300">
                <span>{service.tag}</span>
              </div>
            </div>

            <div className="p-7 md:p-9 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-white/50 mb-1">
                  {service.subtitle}
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-white/65 text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById(service.targetId);
                    el?.scrollIntoView({ behavior: "auto" });
                  }}
                  className="text-xs font-medium text-amber-300 hover:text-amber-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{service.actionLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 4-Stage NLP Pipeline Interactive Architecture */}
      <div id="pipeline-inspector" className="mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">
              Architecture · 4-Stage NLP Pipeline
            </p>
            <h3 className="text-2xl md:text-4xl font-semibold text-white tracking-tight">
              From Unstructured Prose to{" "}
              <span className="font-instrument italic font-normal text-amber-300">
                5-Star Craft Signals
              </span>
            </h3>
          </div>
          <p className="text-xs text-white/60 max-w-sm">
            Select any pipeline stage below to inspect how Cinevane transforms
            raw audience reviews into evidence-backed ratings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {NLP_PIPELINE_STAGES.map((stage, idx) => {
            const isActive = activeStageIndex === idx;
            return (
              <button
                key={stage.step}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveStageIndex(idx)}
                className={`liquid-glass rounded-2xl p-6 text-left transition-all cursor-pointer border ${
                  isActive
                    ? "border-amber-400/70 bg-white/[0.06] ring-1 ring-amber-400/40"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono tabular-nums mb-3">
                  <span className="text-amber-300">STAGE {stage.step}</span>
                  <span className="text-white/50">
                    {isActive ? "ACTIVE STAGE" : "CLICK TO INSPECT"}
                  </span>
                </div>
                <h4 className="text-xl font-semibold text-white tracking-tight">
                  {stage.name}
                </h4>
                <p className="text-xs text-amber-200/80 mt-1">
                  {stage.subtitle}
                </p>
                <p className="text-xs text-white/65 leading-relaxed mt-3">
                  {stage.description}
                </p>
                <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-mono text-white/50">
                  {stage.technicalDetail}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Stage Transformation Inspector Panel */}
        <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-amber-400/30 bg-white/[0.02]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
                Stage {activeStage.step} Inspector · {activeStage.name} ({activeStage.subtitle})
              </div>
              <p className="text-xs text-white/65 mt-1">
                {activeStage.technicalDetail}
              </p>
            </div>
            {onOpenNlpAnalyzer && (
              <button
                type="button"
                onClick={onOpenNlpAnalyzer}
                className="px-5 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                Try Live NLP Analyzer
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5">
            <div className="rounded-2xl bg-black/60 p-4 border border-white/10">
              <div className="text-xs font-mono text-white/50 mb-2">
                {activeStageExample.inputLabel}
              </div>
              <p className="text-xs md:text-sm text-white/85 font-mono leading-relaxed">
                {activeStageExample.inputSample}
              </p>
            </div>
            <div className="rounded-2xl bg-black/60 p-4 border border-amber-400/25">
              <div className="text-xs font-mono text-amber-300 mb-2">
                {activeStageExample.outputLabel}
              </div>
              <p className="text-xs md:text-sm text-emerald-300 font-mono leading-relaxed">
                {activeStageExample.outputSample}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The 11 Cinema Crafts Explorer (CardHoverEffectDemo) */}
      <div id="crafts" className="pt-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">
              Domain Taxonomy · Click Any Craft to Filter Scorecards
            </p>
            <h3 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
              The 11{" "}
              <span className="font-instrument italic font-normal text-amber-300">
                Crafts
              </span>{" "}
              of Cinema
            </h3>
          </div>

          {/* Stakeholder Lens Switcher */}
          <div
            role="group"
            aria-label="Target audience lens"
            className="rounded-full bg-white/[0.04] p-1.5 flex flex-wrap sm:flex-nowrap items-center gap-1 border border-white/15 self-start lg:self-auto"
          >
            {(
              [
                { id: "viewer", label: "For Viewers" },
                { id: "critic", label: "For Critics & Educators" },
                { id: "filmmaker", label: "For Filmmakers" },
              ] as const
            ).map((lens) => (
              <button
                key={lens.id}
                type="button"
                aria-pressed={audienceLens === lens.id}
                onClick={() => setAudienceLens(lens.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  audienceLens === lens.id
                    ? "bg-white text-black"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {lens.label}
              </button>
            ))}
          </div>
        </div>

        <CardHoverEffectDemo
          selectedCraftId={selectedCraftId}
          onSelectCraft={onSelectCraft}
          audienceLens={audienceLens}
        />
      </div>
    </section>
  );
}
