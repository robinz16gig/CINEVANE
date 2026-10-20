/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import {
  Globe,
  ArrowRight,
  Instagram,
  Twitter,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  CINEVANE_FILMS,
  CINEVANE_CRAFTS,
  SAMPLE_CRITIC_REVIEWS,
  CraftId,
} from "@/lib/cinevane-films";
import FloatingNavbarDemo from "@/components/floating-navbar-demo";
import ParallaxHeroImagesDemo from "@/components/parallax-hero-images-demo";
import InteractiveScorecardSection, {
  WorkspaceTab,
} from "./components/InteractiveScorecardSection";
import AboutSection from "./components/AboutSection";
import FeaturedVideoSection from "./components/FeaturedVideoSection";
import PhilosophySection from "./components/PhilosophySection";
import ServicesSection from "./components/ServicesSection";

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeRafRef = useRef<number | null>(null);
  const isFadingOutRef = useRef<boolean>(false);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("scorecard");
  const [heroInput, setHeroInput] = useState<string>("");
  const [selectedFilmId, setSelectedFilmId] = useState<string>(
    CINEVANE_FILMS[0].id
  );
  const [selectedCraftFilter, setSelectedCraftFilter] = useState<
    CraftId | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [liveReviewInput, setLiveReviewInput] = useState<string>(
    SAMPLE_CRITIC_REVIEWS[0].text
  );

  // Modals & Interactive Feedback States
  const [isManifestoOpen, setIsManifestoOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<
    "login" | "signup" | null
  >(null);
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Newsletter Footer Validation
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "error" | "subscribed"
  >("idle");

  // Vanilla JS Video Fade Engine via refs & requestAnimationFrame
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const animateOpacity = (
      from: number,
      to: number,
      durationMs: number,
      onComplete?: () => void
    ) => {
      if (fadeRafRef.current !== null) {
        cancelAnimationFrame(fadeRafRef.current);
      }
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const currentOpacity = from + (to - from) * progress;
        if (videoRef.current) {
          videoRef.current.style.opacity = String(currentOpacity);
        }
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    };

    const handleCanPlay = () => {
      video.play().catch(() => {
        // Ignore autoplay policy rejections in strict environments
      });
      animateOpacity(0, 1, 500);
    };

    const handleTimeUpdate = () => {
      if (!video.duration || Number.isNaN(video.duration)) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && !isFadingOutRef.current) {
        isFadingOutRef.current = true;
        animateOpacity(
          parseFloat(video.style.opacity || "1"),
          0,
          500
        );
      }
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      setTimeout(() => {
        if (!videoRef.current) return;
        isFadingOutRef.current = false;
        videoRef.current.currentTime = 0;
        videoRef.current
          .play()
          .then(() => {
            animateOpacity(0, 1, 500);
          })
          .catch(() => {
            animateOpacity(0, 1, 500);
          });
      }, 100);
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
      if (fadeRafRef.current !== null) {
        cancelAnimationFrame(fadeRafRef.current);
      }
    };
  }, []);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroInput.trim();
    if (!trimmed) {
      setStatusBanner(
        "Enter a film title (e.g., Oppenheimer) or paste a critic review sentence to analyze."
      );
      return;
    }

    // Check if input matches a film in the 10-film archive
    const matchedFilm = CINEVANE_FILMS.find(
      (f) =>
        f.title.toLowerCase().includes(trimmed.toLowerCase()) ||
        f.director.toLowerCase().includes(trimmed.toLowerCase())
    );

    if (matchedFilm) {
      setSelectedFilmId(matchedFilm.id);
      setSearchQuery("");
      setActiveTab("scorecard");
      setStatusBanner(
        `Loaded 11-Craft Scorecard for ${matchedFilm.title} (${matchedFilm.year}).`
      );
    } else if (trimmed.split(/\s+/).length >= 5) {
      // Treat as a raw review snippet for the 4-stage NLP pipeline
      setLiveReviewInput(trimmed);
      setActiveTab("analyzer");
      setStatusBanner(
        "Deconstructed custom review prose through the 4-Stage NLP Pipeline."
      );
    } else {
      setSearchQuery(trimmed);
      setActiveTab("scorecard");
      setStatusBanner(`Filtered 10-film archive for "${trimmed}".`);
    }

    const scorecardSection = document.getElementById("scorecards");
    scorecardSection?.scrollIntoView({ behavior: "auto" });
  };

  const handleSelectQuickFilm = (filmId: string) => {
    setSelectedFilmId(filmId);
    setSearchQuery("");
    setActiveTab("scorecard");
    const film = CINEVANE_FILMS.find((f) => f.id === filmId);
    if (film) {
      setStatusBanner(
        `Inspecting ${film.title}: Standout ${film.standoutCraft.label} (${film.standoutCraft.score.toFixed(1)} / 5.0) vs. ${film.contestedCraft.label} (${film.contestedCraft.score.toFixed(1)} / 5.0).`
      );
    }
    const scorecardSection = document.getElementById("scorecards");
    scorecardSection?.scrollIntoView({ behavior: "auto" });
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailClean = authEmail.trim();
    if (!emailClean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      setAuthError("Please enter a valid email address.");
      return;
    }
    if (authPassword.trim().length < 6) {
      setAuthError("Password must be at least 6 characters.");
      return;
    }
    setAuthError("");
    setSignedInUser(emailClean.split("@")[0]);
    setAuthModalMode(null);
    setAuthEmail("");
    setAuthPassword("");
    setStatusBanner(`Signed in to Cinevane Craft Studio as ${emailClean}.`);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newsletterEmail.trim();
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setNewsletterStatus("error");
      return;
    }
    setNewsletterStatus("subscribed");
    setNewsletterEmail("");
  };

  const handleSocialAction = (platform: string, message: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setStatusBanner(`${platform}: ${message}`);
  };

  return (
    <div id="top" className="min-h-screen bg-black text-white">
      {/* Aceternity UI Floating Navbar on Scroll */}
      <FloatingNavbarDemo
        onOpenAnalyzer={() => {
          setActiveTab("analyzer");
          const el = document.getElementById("scorecards");
          el?.scrollIntoView({ behavior: "auto" });
        }}
      />

      {/* SECTION 1: HERO */}
      <header className="min-h-screen overflow-hidden relative flex flex-col bg-black">
        {/* Background Video with Vanilla JS Opacity Fade Engine */}
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
          className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
          style={{ opacity: 0 }}
          muted
          autoPlay
          playsInline
          preload="auto"
        />

        {/* Measured Contrast Scrim for WCAG Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black pointer-events-none" />

        {/* Top Bar (3-Zone Contract inside Liquid-Glass Pill) */}
        <div className="relative z-20 px-6 py-6">
          <div className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between gap-8 border border-white/15">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0"
            >
              <Globe className="w-6 h-6 text-white shrink-0" />
              <span className="font-instrument text-2xl tracking-tight">
                Cinevane
              </span>
            </a>

            {/* Zone 2: Concise Single-Line Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75"
            >
              <a
                href="#scorecards"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Scorecards
              </a>
              <a
                href="#about"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                About
              </a>
              <a
                href="#philosophy"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Philosophy
              </a>
              <a
                href="#services"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Pipeline
              </a>
              <a
                href="#crafts"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                11 Crafts
              </a>
            </nav>

            {/* Zone 3: Primary Action */}
            <div className="flex items-center gap-3 shrink-0">
              {signedInUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setSignedInUser(null);
                    setStatusBanner("Signed out of Cinevane session.");
                  }}
                  className="liquid-glass rounded-full px-5 py-2 text-xs font-medium text-amber-300 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {signedInUser} · Sign Out
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError("");
                      setAuthModalMode("signup");
                    }}
                    className="text-xs sm:text-sm text-white/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Sign Up
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError("");
                      setAuthModalMode("login");
                    }}
                    className="liquid-glass rounded-full px-6 py-2 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Login
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Hero Center Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-300/90 mb-3">
            5-Star Reviews for 11 Crafts of Cinema · NLP Aspect Engine
          </p>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight whitespace-nowrap font-instrument leading-none mb-6">
            Know it <span className="italic font-normal text-amber-200">then</span> all.
          </h1>

          {/* Search / Review Deconstructor Pill Input */}
          <form
            onSubmit={handleHeroSubmit}
            className="max-w-xl w-full liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3 border border-white/20 mb-4"
          >
            <input
              type="text"
              aria-label="Search movies or paste critic review prose"
              value={heroInput}
              onChange={(e) => setHeroInput(e.target.value)}
              placeholder="Search a film (e.g. Dune, Oppenheimer) or paste a critic review..."
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/50 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Analyze film or review"
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-amber-300 transition-colors cursor-pointer shrink-0"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Quick-Select Film Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mb-6">
            <span className="text-xs text-white/50 mr-1">Quick Inspect:</span>
            {CINEVANE_FILMS.slice(0, 5).map((film) => (
              <button
                key={film.id}
                type="button"
                onClick={() => handleSelectQuickFilm(film.id)}
                className="text-xs text-white/80 hover:text-amber-300 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 rounded-full px-3 py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {film.title}
              </button>
            ))}
          </div>

          {statusBanner && (
            <div
              role="status"
              className="mb-5 px-4 py-2 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-200 text-xs flex items-center gap-2 max-w-xl"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 text-amber-300" />
              <span>{statusBanner}</span>
            </div>
          )}

          {/* Subtitle */}
          <p className="text-white/80 text-sm leading-relaxed px-4 max-w-md mb-6">
            Stop compressing complex cinema into a single overall score.
            Deconstruct audience and critic reviews into 1–5 star ratings across
            all 11 discrete crafts of filmmaking.
          </p>

          {/* Manifesto CTA Button */}
          <button
            type="button"
            onClick={() => setIsManifestoOpen(true)}
            className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer mb-8 whitespace-nowrap shrink-0"
          >
            Read the Cinevane Manifesto
          </button>

          {/* Aceternity UI Parallax Hero Images Showcase */}
          <ParallaxHeroImagesDemo onSelectFilmId={handleSelectQuickFilm} />

          {/* Social Icons Footer inside Hero */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              aria-label="Share Cinevane on Instagram"
              onClick={() =>
                handleSocialAction(
                  "Instagram",
                  "Copied Cinevane 11-Craft Scorecard link for Instagram sharing."
                )
              }
              className="liquid-glass rounded-full p-4 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Instagram className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Share Cinevane on Twitter"
              onClick={() =>
                handleSocialAction(
                  "X / Twitter",
                  "Copied Cinevane permalink and craft breakdown for X / Twitter."
                )
              }
              className="liquid-glass rounded-full p-4 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Twitter className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Copy Cinevane Web Link"
              onClick={() =>
                handleSocialAction(
                  "Web Permalink",
                  "Cinevane open craft archive URL copied to clipboard."
                )
              }
              className="liquid-glass rounded-full p-4 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Globe className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* INTERACTIVE 11-CRAFT SCORECARD & LIVE NLP DECONSTRUCTOR */}
        <InteractiveScorecardSection
          activeTab={activeTab}
          onActiveTabChange={setActiveTab}
          selectedFilmId={selectedFilmId}
          onSelectFilmId={setSelectedFilmId}
          selectedCraftFilter={selectedCraftFilter}
          onSelectCraftFilter={setSelectedCraftFilter}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          liveReviewInput={liveReviewInput}
          onLiveReviewInputChange={setLiveReviewInput}
        />

        {/* SECTION 2: ABOUT SECTION (4 Core Problems + CardSpotlight) */}
        <AboutSection />

        {/* SECTION 3: FEATURED VIDEO SECTION */}
        <FeaturedVideoSection
          onExploreMore={() => {
            const el = document.getElementById("services");
            el?.scrollIntoView({ behavior: "auto" });
          }}
        />

        {/* SECTION 4: PHILOSOPHY / INNOVATION x VISION */}
        <PhilosophySection />

        {/* SECTION 5: SERVICES / WHAT WE DO + 4-STAGE NLP PIPELINE + 11 CRAFTS */}
        <ServicesSection
          selectedCraftId={selectedCraftFilter}
          onSelectCraft={(craftId) => {
            setSelectedCraftFilter(craftId);
            setActiveTab("scorecard");
            const el = document.getElementById("scorecards");
            el?.scrollIntoView({ behavior: "auto" });
          }}
          onOpenNlpAnalyzer={() => {
            setActiveTab("analyzer");
            const el = document.getElementById("scorecards");
            el?.scrollIntoView({ behavior: "auto" });
          }}
        />
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="bg-black border-t border-white/10 py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2 text-white">
              <Globe className="w-5 h-5 text-amber-300" />
              <span className="font-instrument text-2xl">Cinevane</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              5-Star Reviews for 11 Crafts of Cinema. Deconstructing unstructured
              audience and critic prose into interpretable, evidence-based craft
              scorecards.
            </p>
          </div>

          <form
            onSubmit={handleNewsletterSubmit}
            className="w-full max-w-md space-y-2"
          >
            <label
              htmlFor="footer-newsletter"
              className="block text-xs font-mono uppercase tracking-wider text-white/60"
            >
              Subscribe to Weekly Craft Dispatches
            </label>
            <div className="flex items-center gap-2">
              <input
                id="footer-newsletter"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus !== "idle") setNewsletterStatus("idle");
                }}
                placeholder="critic@cinevane.org"
                className="flex-1 bg-white/[0.04] border border-white/15 rounded-full px-4 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </div>
            {newsletterStatus === "error" && (
              <p className="text-xs text-rose-400">
                Please enter a valid email address.
              </p>
            )}
            {newsletterStatus === "subscribed" && (
              <p className="text-xs text-emerald-400">
                Subscribed to Cinevane Craft Dispatches.
              </p>
            )}
          </form>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <span>© {new Date().getFullYear()} Cinevane Craft Intelligence. All 11 Cinema Crafts Indexed.</span>
          <div className="flex items-center gap-6">
            <a href="#scorecards" className="hover:text-white transition-colors">
              10-Film Archive
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              Problem Analysis
            </a>
            <a href="#philosophy" className="hover:text-white transition-colors">
              Philosophy
            </a>
            <a href="#crafts" className="hover:text-white transition-colors">
              11 Crafts
            </a>
          </div>
        </div>
      </footer>

      {/* MANIFESTO DIALOG MODAL */}
      {isManifestoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="manifesto-title"
          className="fixed inset-0 z-[6000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="liquid-glass max-w-2xl w-full rounded-3xl p-6 md:p-8 border border-white/20 max-h-[85vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-amber-300">
                  The Cinevane Manifesto
                </p>
                <h2
                  id="manifesto-title"
                  className="text-2xl md:text-3xl font-instrument text-white mt-0.5"
                >
                  Why One Number Cannot Measure Eleven Crafts
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close Manifesto"
                onClick={() => setIsManifestoOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-white/75 leading-relaxed">
              When a film receives a 3.5-star or 74% aggregate score, what does
              that actually mean? Did the cinematographer and sound designer
              deliver generational 5.0 / 5.0 artistry while the third-act screenplay
              faltered? Or was every craft merely average?
            </p>

            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-amber-300">
                The 11 Discrete Crafts of Cinema (Click Any Craft to Filter)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CINEVANE_CRAFTS.map((craft) => (
                  <button
                    key={craft.id}
                    type="button"
                    onClick={() => {
                      setSelectedCraftFilter(craft.id);
                      setActiveTab("scorecard");
                      setIsManifestoOpen(false);
                      const el = document.getElementById("scorecards");
                      el?.scrollIntoView({ behavior: "auto" });
                    }}
                    className="rounded-xl bg-white/[0.04] hover:bg-white/[0.1] p-3 border border-white/10 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-white">
                      {String(craft.index).padStart(2, "0")}. {craft.name}
                    </div>
                    <div className="text-[11px] text-white/60 mt-0.5">
                      {craft.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setIsManifestoOpen(false);
                  const el = document.getElementById("scorecards");
                  el?.scrollIntoView({ behavior: "auto" });
                }}
                className="px-6 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-amber-300 transition-colors cursor-pointer"
              >
                Explore the 10-Film Archive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AUTHENTICATION / REVIEWER PROFILE MODAL */}
      {authModalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          className="fixed inset-0 z-[6000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="liquid-glass max-w-md w-full rounded-3xl p-6 md:p-8 border border-white/20 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-amber-300">
                  Cinevane Craft Studio
                </p>
                <h2
                  id="auth-modal-title"
                  className="text-2xl font-instrument text-white mt-0.5"
                >
                  {authModalMode === "login"
                    ? "Sign In to Your Critic Profile"
                    : "Create a Cinevane Reviewer Account"}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close authentication modal"
                onClick={() => setAuthModalMode(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs text-white/70 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="reviewer@cinevane.org"
                  className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs text-white/70 mb-1.5"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl bg-black/70 border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs text-rose-400">
                  {authError}
                </p>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthError("");
                    setAuthModalMode(
                      authModalMode === "login" ? "signup" : "login"
                    );
                  }}
                  className="text-xs text-amber-300 hover:underline cursor-pointer"
                >
                  {authModalMode === "login"
                    ? "Need an account? Sign Up"
                    : "Already have an account? Login"}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-amber-300 transition-colors cursor-pointer"
                >
                  {authModalMode === "login" ? "Login" : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
