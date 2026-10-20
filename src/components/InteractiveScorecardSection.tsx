import React, { useState } from "react";
import {
  CINEVANE_FILMS,
  CINEVANE_CRAFTS,
  SAMPLE_CRITIC_REVIEWS,
  CinevaneFilm,
  CraftId,
  analyzeReviewText,
  filterFilmsByCraftOrQuery,
  getCraftContrastSummary,
} from "@/lib/cinevane-films";
import ThreeDCardDemo from "@/components/3d-card-demo";
import FocusCardsDemo from "@/components/focus-cards-demo";
import HeroParallaxDemo from "@/components/hero-parallax-demo";
import { Search, RotateCcw, Star, Sparkles } from "lucide-react";

export type WorkspaceTab = "scorecard" | "analyzer" | "focus";

export default function InteractiveScorecardSection({
  activeTab,
  onActiveTabChange,
  selectedFilmId,
  onSelectFilmId,
  selectedCraftFilter,
  onSelectCraftFilter,
  searchQuery,
  onSearchQueryChange,
  liveReviewInput,
  onLiveReviewInputChange,
}: {
  activeTab: WorkspaceTab;
  onActiveTabChange: (tab: WorkspaceTab) => void;
  selectedFilmId: string;
  onSelectFilmId: (id: string) => void;
  selectedCraftFilter: CraftId | "all";
  onSelectCraftFilter: (craftId: CraftId | "all") => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  liveReviewInput: string;
  onLiveReviewInputChange: (text: string) => void;
}) {
  const [minStarsFilter, setMinStarsFilter] = useState<number>(0);

  const filteredFilms = filterFilmsByCraftOrQuery(CINEVANE_FILMS, {
    query: searchQuery,
    craftId: selectedCraftFilter,
    minCraftStars: minStarsFilter,
  });

  const activeFilm: CinevaneFilm =
    filteredFilms.find((f) => f.id === selectedFilmId) ??
    filteredFilms[0] ??
    CINEVANE_FILMS.find((f) => f.id === selectedFilmId) ??
    CINEVANE_FILMS[0];

  const contrastSummary = getCraftContrastSummary(activeFilm);
  const liveAnalysis = analyzeReviewText(liveReviewInput);

  const handleLoadFilmIntoNlp = (filmId: string) => {
    const target = CINEVANE_FILMS.find((f) => f.id === filmId) ?? activeFilm;
    const synthesizedProse = target.crafts
      .slice(0, 4)
      .map((c) => c.verbatimQuote)
      .join(" ");
    onLiveReviewInputChange(synthesizedProse);
    onActiveTabChange("analyzer");
  };

  return (
    <section
      id="scorecards"
      className="bg-black py-24 md:py-32 px-6 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header & Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">
              Interactive 11-Craft Intelligence Console
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">
              Deconstruct Any Film Across{" "}
              <span className="font-instrument italic font-normal text-amber-300">
                11 Crafts
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Cinevane workspace views"
            className="rounded-full bg-white/[0.04] p-1.5 flex flex-wrap sm:flex-nowrap items-center gap-1.5 border border-white/15 self-start lg:self-auto"
          >
            <button
              role="tab"
              aria-selected={activeTab === "scorecard"}
              type="button"
              onClick={() => onActiveTabChange("scorecard")}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "scorecard"
                  ? "bg-white text-black"
                  : "text-white/75 hover:text-white"
              }`}
            >
              11-Craft Scorecards
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "analyzer"}
              type="button"
              onClick={() => onActiveTabChange("analyzer")}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "analyzer"
                  ? "bg-white text-black"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Live 4-Stage NLP Analyzer
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "focus"}
              type="button"
              onClick={() => onActiveTabChange("focus")}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "focus"
                  ? "bg-white text-black"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Focus Gallery
            </button>
          </div>
        </div>

        {/* Filter & Film Selector Bar */}
        <div className="liquid-glass rounded-3xl p-5 md:p-6 border border-white/10 mb-10">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label="Filter films by title, director, or craft"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Search 10 films by title, director, or standout craft (e.g., Villeneuve, Editing, Sound)..."
                className="w-full bg-white/[0.04] border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400/60"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="text-xs text-white/60 flex items-center gap-2">
                <span>Craft Filter:</span>
                <select
                  aria-label="Filter by Cinema Craft"
                  value={selectedCraftFilter}
                  onChange={(e) =>
                    onSelectCraftFilter(e.target.value as CraftId | "all")
                  }
                  className="bg-neutral-900 border border-white/15 rounded-full px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="all">All 11 Crafts</option>
                  {CINEVANE_CRAFTS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              {selectedCraftFilter !== "all" && (
                <label className="text-xs text-white/60 flex items-center gap-2">
                  <span>Min Stars:</span>
                  <select
                    aria-label="Minimum craft star score"
                    value={minStarsFilter}
                    onChange={(e) => setMinStarsFilter(Number(e.target.value))}
                    className="bg-neutral-900 border border-white/15 rounded-full px-3 py-2 text-xs text-white"
                  >
                    <option value={0}>Any Score</option>
                    <option value={4.5}>4.5+ / 5.0</option>
                    <option value={4.8}>4.8+ / 5.0</option>
                    <option value={5.0}>5.0 / 5.0 Masterpiece</option>
                  </select>
                </label>
              )}

              {(searchQuery || selectedCraftFilter !== "all" || minStarsFilter > 0) && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchQueryChange("");
                    onSelectCraftFilter("all");
                    setMinStarsFilter(0);
                  }}
                  className="px-3.5 py-2 rounded-full text-xs text-amber-300 hover:bg-white/5 border border-amber-400/30 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* 10 Film Quick-Select Buttons */}
          <div className="flex flex-wrap gap-2">
            {filteredFilms.length === 0 ? (
              <div className="text-sm text-white/60 py-2">
                No films match your current filter criteria. Try resetting the craft filter.
              </div>
            ) : (
              filteredFilms.map((film) => {
                const isSelected = film.id === activeFilm.id;
                return (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => {
                      onSelectFilmId(film.id);
                      if (activeTab === "focus") onActiveTabChange("scorecard");
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-amber-400 text-black font-semibold shadow-lg shadow-amber-500/20"
                        : "bg-white/[0.05] text-white/75 hover:bg-white/10 hover:text-white border border-white/10"
                    }`}
                  >
                    <span>{film.title}</span>
                    <span className="opacity-60">·</span>
                    <span className="font-mono tabular-nums">{film.overallRating.toFixed(1)}</span>
                    <Star className="w-3 h-3 fill-current" />
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* TAB 1: 11-CRAFT SCORECARD + 3D CARD EFFECT */}
        {activeTab === "scorecard" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 3D Card Effect + Craft Contrast Summary */}
            <div className="lg:col-span-5 space-y-6">
              <ThreeDCardDemo
                film={activeFilm}
                onInspectFullScorecard={handleLoadFilmIntoNlp}
              />

              <div className="liquid-glass rounded-3xl p-6 border border-white/10 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-white/50">
                  Craft Variance Diagnostic · Why 1 Score Fails
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <div className="text-xs text-white/50">Standout Craft</div>
                    <div className="text-sm font-semibold text-amber-300 mt-0.5">
                      {activeFilm.standoutCraft.label}
                    </div>
                    <div className="text-2xl font-mono tabular-nums text-white mt-1 flex items-center gap-1.5">
                      <span>{activeFilm.standoutCraft.score.toFixed(1)}</span>
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-white/50">Contested Craft</div>
                    <div className="text-sm font-semibold text-white/85 mt-0.5">
                      {activeFilm.contestedCraft.label}
                    </div>
                    <div className="text-2xl font-mono tabular-nums text-white/80 mt-1 flex items-center gap-1.5">
                      <span>{activeFilm.contestedCraft.score.toFixed(1)}</span>
                      <Star className="w-4 h-4 fill-white/50 text-white/50" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-white/65 leading-relaxed pt-2 border-t border-white/10">
                  Spread Delta:{" "}
                  <span className="font-mono tabular-nums text-amber-300">
                    {contrastSummary.spreadDelta.toFixed(1)} stars
                  </span>{" "}
                  between {contrastSummary.highestCraft.craftName} and{" "}
                  {contrastSummary.lowestCraft.craftName}.{" "}
                  {activeFilm.standoutCraft.summary}
                </p>
              </div>
            </div>

            {/* Right Column: Complete 11-Craft Scorecard Table with Verbatim Evidence */}
            <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 md:p-8 border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/10">
                <div>
                  <h3 className="text-2xl font-semibold text-white tracking-tight">
                    {activeFilm.title} — 11-Craft Scorecard
                  </h3>
                  <p className="text-xs text-white/60 mt-1">
                    Deconstructed from{" "}
                    <span className="font-mono tabular-nums text-white/85">
                      {activeFilm.reviewCount.toLocaleString()}
                    </span>{" "}
                    audience &amp; critic reviews via Aspect-Based Sentiment
                    Analysis
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs text-white/50">Composite Mean</div>
                  <div className="text-2xl font-mono tabular-nums text-amber-300 font-semibold flex items-center justify-end gap-1.5">
                    <span>{activeFilm.overallRating.toFixed(1)} / 5.0</span>
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                </div>
              </div>

              <div className="divide-y divide-white/10 mt-2">
                {activeFilm.crafts.map((craft, idx) => {
                  const isHighlighted =
                    selectedCraftFilter !== "all" &&
                    craft.craftId === selectedCraftFilter;

                  return (
                    <div
                      key={craft.craftId}
                      className={`py-4 transition-colors ${
                        isHighlighted
                          ? "bg-amber-400/[0.07] -mx-4 px-4 rounded-xl"
                          : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectCraftFilter(
                              selectedCraftFilter === craft.craftId
                                ? "all"
                                : craft.craftId
                            )
                          }
                          className="flex items-center gap-3 text-left hover:text-amber-300 transition-colors cursor-pointer"
                        >
                          <span className="text-xs font-mono tabular-nums text-white/40 w-5">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm md:text-base font-semibold text-white hover:text-amber-300">
                            {craft.craftName}
                          </span>
                        </button>

                        <div className="flex items-center gap-4">
                          <div className="text-xs font-mono tabular-nums text-white/60">
                            <span className="text-emerald-400">
                              {craft.sentiment.pos}% Pos
                            </span>{" "}
                            ·{" "}
                            <span className="text-white/50">
                              {craft.sentiment.neu}% Neu
                            </span>{" "}
                            ·{" "}
                            <span className="text-rose-400">
                              {craft.sentiment.neg}% Neg
                            </span>
                          </div>
                          <div className="text-sm font-mono tabular-nums font-semibold text-amber-300 w-16 text-right flex items-center justify-end gap-1">
                            <span>{craft.stars.toFixed(1)}</span>
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          </div>
                        </div>
                      </div>

                      {/* Sentiment Distribution Bar */}
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden flex mt-2.5">
                        <div
                          style={{ width: `${craft.sentiment.pos}%` }}
                          className="bg-amber-400 h-full"
                        />
                        <div
                          style={{ width: `${craft.sentiment.neu}%` }}
                          className="bg-white/30 h-full"
                        />
                        <div
                          style={{ width: `${craft.sentiment.neg}%` }}
                          className="bg-rose-500/70 h-full"
                        />
                      </div>

                      {/* Verbatim Evidence Quote */}
                      <p className="text-xs text-white/70 mt-2.5 leading-relaxed">
                        &ldquo;{craft.verbatimQuote}&rdquo;{" "}
                        <span className="text-white/40 font-mono">
                          — {craft.reviewerAttribution}
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE 4-STAGE NLP REVIEW ANALYZER */}
        {activeTab === "analyzer" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 space-y-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-1">
                  Stage 1: Collect Raw Review Prose
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Paste or Select a Film Review
                </h3>
                <p className="text-xs text-white/60 mt-1 leading-relaxed">
                  Test how Cinevane separates multi-aspect praise and critique
                  within the same review paragraph.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-white/50">
                  Preset Sample Critic Paragraphs:
                </div>
                <div className="flex flex-col gap-2">
                  {SAMPLE_CRITIC_REVIEWS.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => onLiveReviewInputChange(sample.text)}
                      className={`text-left text-xs px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                        liveReviewInput === sample.text
                          ? "bg-amber-400/15 border-amber-400/50 text-amber-200"
                          : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-white/85"
                      }`}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="nlp-review-textarea"
                    className="block text-xs text-white/60"
                  >
                    Unstructured Review Text Input:
                  </label>
                  <button
                    type="button"
                    onClick={() => onLiveReviewInputChange("")}
                    className="text-xs text-amber-300 hover:underline cursor-pointer"
                  >
                    Clear Text
                  </button>
                </div>
                <textarea
                  id="nlp-review-textarea"
                  rows={5}
                  value={liveReviewInput}
                  onChange={(e) => onLiveReviewInputChange(e.target.value)}
                  placeholder="Write or paste a movie review mentioning cinematography, acting, sound design, editing, or screenplay..."
                  className="w-full rounded-2xl bg-black/70 border border-white/15 p-4 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 text-center">
                <div>
                  <div className="text-[11px] text-white/50">Tokens</div>
                  <div className="text-lg font-mono tabular-nums text-white font-semibold">
                    {liveAnalysis.tokenCount}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-white/50">Clauses</div>
                  <div className="text-lg font-mono tabular-nums text-white font-semibold">
                    {liveAnalysis.sentenceCount}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-white/50">Craft Signals</div>
                  <div className="text-lg font-mono tabular-nums text-amber-300 font-semibold">
                    {liveAnalysis.extractedSentences.length}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-300">
                    Stages 2–4: Preprocess → Classify → Analyze
                  </div>
                  <h3 className="text-xl font-semibold text-white mt-0.5">
                    Real-Time Aspect-Based Craft Output
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-white/50">
                    Deconstructed Mean
                  </div>
                  <div className="text-2xl font-mono tabular-nums text-amber-300 font-semibold flex items-center justify-end gap-1.5">
                    <span>{liveAnalysis.overallDeconstructedScore.toFixed(1)} / 5.0</span>
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.03] p-4 border border-white/10">
                  <div className="text-xs text-white/50">Dominant Strength</div>
                  <div className="text-sm font-semibold text-emerald-300 mt-1">
                    {liveAnalysis.dominantStrength}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.03] p-4 border border-white/10">
                  <div className="text-xs text-white/50">Primary Critique</div>
                  <div className="text-sm font-semibold text-rose-300 mt-1">
                    {liveAnalysis.primaryCritique}
                  </div>
                </div>
              </div>

              {/* Extracted Clause Classifications */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                  Extracted Craft Clauses ({liveAnalysis.extractedSentences.length})
                </h4>
                <div className="space-y-2.5">
                  {liveAnalysis.extractedSentences.length === 0 ? (
                    <p className="text-xs text-white/50 py-3">
                      Enter a review mentioning specific cinema crafts (e.g.,
                      cinematography, editing, sound, screenplay, acting) to
                      see clause-level aspect classification.
                    </p>
                  ) : (
                    liveAnalysis.extractedSentences.map((item, i) => (
                      <div
                        key={`${item.matchedCraftId}-${i}`}
                        className="rounded-2xl bg-white/[0.03] p-3.5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-semibold text-white">
                              {item.matchedCraftName}
                            </span>
                            <span className="text-white/40">·</span>
                            <span
                              className={
                                item.sentiment === "Positive"
                                  ? "text-emerald-400"
                                  : item.sentiment === "Negative"
                                  ? "text-rose-400"
                                  : "text-amber-300"
                              }
                            >
                              {item.sentiment} ({Math.round(item.confidence * 100)}% conf)
                            </span>
                          </div>
                          <p className="text-xs text-white/70">
                            &ldquo;{item.sentence}&rdquo;
                          </p>
                        </div>
                        <div className="text-sm font-mono tabular-nums font-semibold text-amber-300 shrink-0 flex items-center gap-1">
                          <span>{item.computedStars.toFixed(1)}</span>
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FOCUS CARDS GALLERY */}
        {activeTab === "focus" && (
          <div className="py-4">
            <FocusCardsDemo
              onSelectFilmId={(id) => {
                onSelectFilmId(id);
                onActiveTabChange("scorecard");
              }}
            />
          </div>
        )}
      </div>

      {/* Multi-Row 3D Scroll Hero Parallax Showcase of All 10 Films */}
      <div className="mt-20 border-t border-white/10">
        <HeroParallaxDemo
          onSelectFilmId={(id) => {
            onSelectFilmId(id);
            onActiveTabChange("scorecard");
            const el = document.getElementById("scorecards");
            el?.scrollIntoView({ behavior: "auto" });
          }}
        />
      </div>
    </section>
  );
}
