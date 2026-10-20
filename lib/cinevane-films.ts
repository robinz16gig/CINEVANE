export type CraftId =
  | "story-screenplay"
  | "direction"
  | "acting"
  | "cinematography"
  | "sound-design"
  | "editing"
  | "production-design"
  | "music"
  | "costume-design"
  | "makeup-hair"
  | "visual-effects";

export interface CinemaCraftDefinition {
  id: CraftId;
  index: number;
  name: string;
  shortName: string;
  description: string;
  keywords: string[];
  positiveSignals: string[];
  negativeSignals: string[];
  viewerBenefit: string;
  criticBenefit: string;
  filmmakerBenefit: string;
}

export interface CraftScoreEntry {
  craftId: CraftId;
  craftName: string;
  stars: number; // 1.0 - 5.0
  sentiment: {
    pos: number; // percentage 0-100
    neu: number;
    neg: number;
  };
  verbatimQuote: string;
  reviewerAttribution: string;
}

export interface CinevaneFilm {
  id: string;
  title: string;
  year: number;
  director: string;
  tagline: string;
  posterUrl: string;
  backdropUrl: string;
  overallRating: number;
  reviewCount: number;
  standoutCraft: {
    label: string;
    score: number;
    summary: string;
  };
  contestedCraft: {
    label: string;
    score: number;
    summary: string;
  };
  crafts: CraftScoreEntry[];
}

export interface NlpPipelineStage {
  step: string;
  name: "Collect" | "Preprocess" | "Classify" | "Analyze";
  subtitle: string;
  description: string;
  technicalDetail: string;
}

export interface LiveReviewAnalysisResult {
  rawText: string;
  tokenCount: number;
  sentenceCount: number;
  extractedSentences: Array<{
    sentence: string;
    matchedCraftId: CraftId;
    matchedCraftName: string;
    sentiment: "Positive" | "Neutral" | "Negative";
    confidence: number;
    computedStars: number;
  }>;
  craftScorecard: Array<{
    craftId: CraftId;
    craftName: string;
    stars: number;
    mentionCount: number;
    sentiment: "Positive" | "Neutral" | "Negative" | "Unmentioned";
    evidenceSnippet: string;
  }>;
  overallDeconstructedScore: number;
  dominantStrength: string;
  primaryCritique: string;
}

/**
 * Generates a high-contrast, resilient SVG data URI poster with bespoke
 * cinematic lighting geometry, film grain patterns, and editorial typography
 * so that all <img> elements render immediately with zero external network failures.
 */
export function createCinemaPosterDataUri(config: {
  title: string;
  subtitle: string;
  year: number | string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  motif: "dunes" | "atomic" | "baroque" | "architectural" | "highway" | "monolith" | "cymbal" | "zone" | "multiverse" | "spiderverse";
}): string {
  const { title, subtitle, year, primaryHex, secondaryHex, accentHex, motif } = config;

  let motifSvg = "";
  switch (motif) {
    case "dunes":
      motifSvg = `
        <circle cx="400" cy="340" r="145" fill="${accentHex}" fill-opacity="0.22" />
        <circle cx="400" cy="340" r="95" fill="${accentHex}" fill-opacity="0.4" />
        <path d="M0 680 Q240 540 520 640 T800 590 L800 1000 L0 1000 Z" fill="${secondaryHex}" />
        <path d="M0 760 Q360 630 800 730 L800 1000 L0 1000 Z" fill="#080706" />
      `;
      break;
    case "atomic":
      motifSvg = `
        <circle cx="400" cy="460" r="240" fill="${accentHex}" fill-opacity="0.16" />
        <circle cx="400" cy="460" r="150" fill="${accentHex}" fill-opacity="0.32" />
        <circle cx="400" cy="460" r="70" fill="#fff7ed" fill-opacity="0.45" />
        <line x1="100" y1="460" x2="700" y2="460" stroke="${accentHex}" stroke-opacity="0.45" stroke-width="2" />
        <line x1="400" y1="160" x2="400" y2="760" stroke="${accentHex}" stroke-opacity="0.3" stroke-width="1.5" />
      `;
      break;
    case "baroque":
      motifSvg = `
        <ellipse cx="400" cy="440" rx="220" ry="260" fill="none" stroke="${accentHex}" stroke-opacity="0.45" stroke-width="3" />
        <ellipse cx="400" cy="440" rx="165" ry="205" fill="${secondaryHex}" fill-opacity="0.45" stroke="${accentHex}" stroke-opacity="0.25" stroke-width="1.5" />
        <circle cx="400" cy="390" r="85" fill="${accentHex}" fill-opacity="0.28" />
      `;
      break;
    case "architectural":
      motifSvg = `
        <rect x="140" y="220" width="520" height="520" fill="none" stroke="${accentHex}" stroke-opacity="0.35" stroke-width="2" />
        <line x1="140" y1="500" x2="660" y2="500" stroke="${accentHex}" stroke-opacity="0.5" stroke-width="2" />
        <rect x="260" y="300" width="280" height="200" fill="${accentHex}" fill-opacity="0.18" />
        <path d="M140 740 L400 500 L660 740 Z" fill="${secondaryHex}" fill-opacity="0.7" />
      `;
      break;
    case "highway":
      motifSvg = `
        <polygon points="400,320 60,920 740,920" fill="${accentHex}" fill-opacity="0.22" />
        <polygon points="400,320 260,920 540,920" fill="${secondaryHex}" fill-opacity="0.65" />
        <circle cx="400" cy="310" r="75" fill="${accentHex}" fill-opacity="0.5" />
      `;
      break;
    case "monolith":
      motifSvg = `
        <rect x="250" y="180" width="90" height="620" fill="${secondaryHex}" fill-opacity="0.7" />
        <rect x="460" y="240" width="110" height="560" fill="${secondaryHex}" fill-opacity="0.85" />
        <circle cx="400" cy="520" r="160" fill="${accentHex}" fill-opacity="0.25" />
      `;
      break;
    case "cymbal":
      motifSvg = `
        <circle cx="400" cy="460" r="230" fill="none" stroke="${accentHex}" stroke-opacity="0.5" stroke-width="3" />
        <circle cx="400" cy="460" r="160" fill="none" stroke="${accentHex}" stroke-opacity="0.3" stroke-width="2" />
        <circle cx="400" cy="460" r="95" fill="${accentHex}" fill-opacity="0.32" />
        <circle cx="400" cy="460" r="22" fill="#ffffff" fill-opacity="0.7" />
      `;
      break;
    case "zone":
      motifSvg = `
        <rect x="160" y="210" width="480" height="540" fill="${secondaryHex}" fill-opacity="0.6" stroke="${accentHex}" stroke-opacity="0.3" stroke-width="1.5" />
        <line x1="160" y1="620" x2="640" y2="620" stroke="${accentHex}" stroke-opacity="0.5" stroke-width="2" />
        <rect x="220" y="270" width="360" height="280" fill="#050505" />
      `;
      break;
    case "multiverse":
      motifSvg = `
        <circle cx="400" cy="460" r="220" fill="${accentHex}" fill-opacity="0.2" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2" />
        <circle cx="400" cy="460" r="115" fill="#050505" stroke="${accentHex}" stroke-opacity="0.6" stroke-width="6" />
        <ellipse cx="400" cy="460" rx="280" ry="70" fill="none" stroke="${accentHex}" stroke-opacity="0.35" stroke-width="2" transform="rotate(-24 400 460)" />
      `;
      break;
    case "spiderverse":
      motifSvg = `
        <polygon points="400,170 670,460 400,750 130,460" fill="${accentHex}" fill-opacity="0.22" stroke="${accentHex}" stroke-opacity="0.6" stroke-width="3" />
        <polygon points="400,250 590,460 400,670 210,460" fill="${secondaryHex}" fill-opacity="0.7" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5" />
        <line x1="0" y1="460" x2="800" y2="460" stroke="${accentHex}" stroke-opacity="0.35" stroke-width="2" />
      `;
      break;
  }

  const safeTitle = title.replace(/★/g, "/ 5.0").replace(/&/g, "&amp;");
  const safeSubtitle = subtitle
    .replace(/★/g, " / 5.0")
    .replace(/·/g, "-")
    .toUpperCase()
    .replace(/&/g, "&amp;");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${primaryHex}" />
        <stop offset="55%" stop-color="${secondaryHex}" />
        <stop offset="100%" stop-color="#050505" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="42%" r="55%">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.38" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#bg)" />
    <rect width="800" height="1000" fill="url(#glow)" />
    ${motifSvg}
    <rect x="44" y="44" width="712" height="912" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.5" rx="12" />
    <text x="84" y="106" fill="#ffffff" fill-opacity="0.6" font-family="monospace" font-size="18" letter-spacing="4">CINEVANE ARCHIVE - ${year}</text>
    <text x="84" y="845" fill="#ffffff" font-family="serif" font-size="46" font-weight="bold">${safeTitle}</text>
    <text x="84" y="892" fill="${accentHex}" font-family="sans-serif" font-size="20" font-weight="bold" letter-spacing="2">${safeSubtitle}</text>
  </svg>`.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const CINEVANE_CRAFTS: CinemaCraftDefinition[] = [
  {
    id: "story-screenplay",
    index: 1,
    name: "Story & Screenplay",
    shortName: "Screenplay",
    description: "Narrative structure, dialogue, thematic depth, and script quality.",
    keywords: ["story", "screenplay", "script", "dialogue", "plot", "narrative", "writing", "character arc", "third act", "monologue"],
    positiveSignals: ["sharp", "tight", "layered", "resonant", "clever", "unpredictable", "profound", "brilliant", "poetic"],
    negativeSignals: ["rushed", "clunky", "shallow", "predictable", "thin", "contrived", "exposition", "muddy", "uneven"],
    viewerBenefit: "Find films with gripping plots or razor-sharp dialogue even when visual spectacle is understated.",
    criticBenefit: "Isolate structural screenplay flaws from strong directorial or acting rescues.",
    filmmakerBenefit: "Identify exact act transitions or dialogue exchanges that lost audience conviction."
  },
  {
    id: "direction",
    index: 2,
    name: "Direction",
    shortName: "Direction",
    description: "Creative vision, tonal command, staging, and cohesive control of the overall film.",
    keywords: ["direction", "director", "vision", "staging", "tone", "command", "blocking", "auteur", "control", "helmed"],
    positiveSignals: ["masterful", "assured", "uncompromising", "commanding", "singular", "confident", "visionary", "precise"],
    negativeSignals: ["unfocused", "indulgent", "tonally", "messy", "inconsistent", "aimless", "heavy-handed"],
    viewerBenefit: "Discover directors whose tonal control matches your sensibility.",
    criticBenefit: "Benchmark directorial cohesion across all contributing departments.",
    filmmakerBenefit: "Understand how staging and tonal shifts registered with real viewers."
  },
  {
    id: "acting",
    index: 3,
    name: "Acting",
    shortName: "Acting",
    description: "Performance nuance, emotional truth, character portrayal, and ensemble chemistry.",
    keywords: ["acting", "performance", "cast", "actor", "actress", "lead", "chemistry", "portrayal", "embodiment", "ensemble"],
    positiveSignals: ["electric", "magnetic", "vulnerable", "transcendent", "raw", "career-best", "nuanced", "fearless", "hypnotic"],
    negativeSignals: ["wooden", "stiff", "overacted", "flat", "miscast", "unconvincing", "one-note"],
    viewerBenefit: "Choose character-driven cinema anchored by unforgettable performances.",
    criticBenefit: "Separate powerhouse lead acting from underwritten supporting roles.",
    filmmakerBenefit: "See which emotional beats and character dynamics resonated deepest."
  },
  {
    id: "cinematography",
    index: 4,
    name: "Cinematography",
    shortName: "Cinematography",
    description: "Framing, camera movement, lens language, lighting, and visual composition.",
    keywords: ["cinematography", "camera", "framing", "lighting", "shot", "visuals", "composition", "lens", "shadow", "imax", "color"],
    positiveSignals: ["breathtaking", "luminous", "painterly", "stunning", "hypnotic", "gorgeous", "stark", "sculpted", "iconic"],
    negativeSignals: ["murky", "flat", "shaky", "overlit", "muddy", "uninspired", "drab"],
    viewerBenefit: "Identify true big-screen visual experiences worth seeking out in premium formats.",
    criticBenefit: "Cite concrete visual grammar and lighting evidence alongside narrative critique.",
    filmmakerBenefit: "Validate how lens choices, contrast ratios, and camera movement impacted immersion."
  },
  {
    id: "sound-design",
    index: 5,
    name: "Sound Design",
    shortName: "Sound Design",
    description: "Ambient audio, acoustic spatialization, foley effects, dialogue mix, and sonic world-building.",
    keywords: ["sound", "audio", "mix", "foley", "sonic", "acoustic", "silence", "bass", "roar", "sub-bass", "auditory"],
    positiveSignals: ["visceral", "immersive", "bone-rattling", "chilling", "textured", "enveloping", "precise", "haunting"],
    negativeSignals: ["muffled", "inaudible", "drowned", "deafening", "muddy", "unbalanced"],
    viewerBenefit: "Spot films where sonic architecture is a primary storytelling engine.",
    criticBenefit: "Distinguish creative soundscapes from dialogue intelligibility issues in the mix.",
    filmmakerBenefit: "Pinpoint whether dynamic range and dialogue balance worked in theatrical playback."
  },
  {
    id: "editing",
    index: 6,
    name: "Editing",
    shortName: "Editing",
    description: "Pacing, rhythmic cuts, montage momentum, and narrative flow in post-production.",
    keywords: ["editing", "pacing", "cuts", "rhythm", "runtime", "montage", "tempo", "flow", "transitions", "tight"],
    positiveSignals: ["propulsive", "kinetic", "razor-sharp", "relentless", "seamless", "breathless", "rhythmic", "surgical"],
    negativeSignals: ["bloated", "dragging", "choppy", "jarring", "overlong", "sluggish", "disjointed"],
    viewerBenefit: "Know beforehand whether a 3-hour epic flies by or drags in the middle act.",
    criticBenefit: "Contrast rhythmic cut precision against overall runtime pacing.",
    filmmakerBenefit: "Diagnose pacing troughs and structural transitions across acts."
  },
  {
    id: "production-design",
    index: 7,
    name: "Production Design",
    shortName: "Production",
    description: "Sets, architectural environments, locations, props, and spatial storytelling.",
    keywords: ["production design", "set", "sets", "architecture", "world-building", "props", "environment", "interior", "decor"],
    positiveSignals: ["lived-in", "tactile", "opulent", "meticulous", "transportive", "monumental", "authentic", "intricate"],
    negativeSignals: ["artificial", "sterile", "cheap", "stagey", "empty", "generic"],
    viewerBenefit: "Explore tactile, lived-in worlds with extraordinary environmental craft.",
    criticBenefit: "Evaluate spatial storytelling as a distinct pillar of film grammar.",
    filmmakerBenefit: "Measure how physical set geography and prop detail registered on screen."
  },
  {
    id: "music",
    index: 8,
    name: "Music",
    shortName: "Music",
    description: "Original score, orchestration, leitmotifs, soundtrack curation, and emotional resonance.",
    keywords: ["music", "score", "soundtrack", "composer", "orchestra", "synth", "theme", "leitmotif", "musical", "percussion"],
    positiveSignals: ["soaring", "haunting", "pulsating", "unforgettable", "operatic", "thrilling", "evocative", "hypnotic"],
    negativeSignals: ["intrusive", "generic", "overbearing", "repetitive", "forgettable", "melodramatic"],
    viewerBenefit: "Discover scores that elevate tension and emotional memory long after the credits.",
    criticBenefit: "Analyze how musical motifs reinforce or overpower dramatic scenes.",
    filmmakerBenefit: "Gauge whether score placement heightened emotion or competed with performance."
  },
  {
    id: "costume-design",
    index: 9,
    name: "Costume Design",
    shortName: "Costumes",
    description: "Wardrobe architecture, textile selection, period accuracy, and character identity through clothing.",
    keywords: ["costume", "costumes", "wardrobe", "garments", "fashion", "attire", "tailoring", "silhouette", "fabrics"],
    positiveSignals: ["sumptuous", "iconic", "expressive", "bespoke", "striking", "period-accurate", "sculptural", "inventive"],
    negativeSignals: ["anachronistic", "distracting", "ill-fitting", "bland", "costumey"],
    viewerBenefit: "Appreciate films where wardrobe visually narrates psychological transformation.",
    criticBenefit: "Highlight textile and silhouette storytelling often buried in summary reviews.",
    filmmakerBenefit: "See how audience reviews connect character evolution to wardrobe shifts."
  },
  {
    id: "makeup-hair",
    index: 10,
    name: "Makeup & Hair",
    shortName: "Makeup & Hair",
    description: "Prosthetics, aging, character transformation, and close-up visual authenticity.",
    keywords: ["makeup", "hair", "prosthetics", "aging", "transformation", "styling", "cosmetic", "practical makeup"],
    positiveSignals: ["seamless", "transformative", "uncanny", "convincing", "naturalistic", "striking", "invisible"],
    negativeSignals: ["distracting", "rubbery", "fake", "heavy", "wig", "unconvincing"],
    viewerBenefit: "Recognize physical character transformations that hold up in tight close-ups.",
    criticBenefit: "Credit practical prosthetic and styling craft alongside acting performance.",
    filmmakerBenefit: "Evaluate whether prosthetics and aging read seamlessly under high-resolution lenses."
  },
  {
    id: "visual-effects",
    index: 11,
    name: "Visual Effects",
    shortName: "Visual Effects",
    description: "CGI integration, practical effects compositing, digital simulations, and technical execution.",
    keywords: ["vfx", "visual effects", "cgi", "effects", "animation", "compositing", "digital", "practical effects", "simulation"],
    positiveSignals: ["seamless", "groundbreaking", "photoreal", "tactile", "jaw-dropping", "invisible", "revolutionary", "weighty"],
    negativeSignals: ["weightless", "uncanny", "muddy", "pixelated", "cartoonish", "unfinished"],
    viewerBenefit: "Separate tactile, boundary-pushing visual effects from rushed digital spectacle.",
    criticBenefit: "Assess composite integration and physical weight independently of story complaints.",
    filmmakerBenefit: "Track audience perception of practical-to-digital blends across key sequences."
  }
];

export const NLP_PIPELINE_STAGES: NlpPipelineStage[] = [
  {
    step: "01",
    name: "Collect",
    subtitle: "Raw Audience & Critic Prose Ingestion",
    description: "Aggregates thousands of unstructured long-form audience and critic reviews without relying on arbitrary numeric user summary scores.",
    technicalDetail: "Multi-source corpus ingestion preserving full paragraph context and reviewer metadata."
  },
  {
    step: "02",
    name: "Preprocess",
    subtitle: "Tokenization, Entity Extraction & Filtering",
    description: "Segments reviews into atomic clauses, resolves coreferences (directors, actors, composers), and filters out plot-summary noise.",
    technicalDetail: "Dependency parsing & cinema lexicon entity linking across 11 craft taxonomies."
  },
  {
    step: "03",
    name: "Classify",
    subtitle: "Aspect-Based Craft Sentiment Classification",
    description: "Maps every evaluative clause to one or more of the 11 cinema crafts and classifies polarity into Positive, Neutral, or Negative distributions.",
    technicalDetail: "Aspect-Based Sentiment Analysis (ABSA) handling contrastive conjunctions ('stunning cinematography, but pacing drags')."
  },
  {
    step: "04",
    name: "Analyze",
    subtitle: "1–5 Star Scorecard & Verbatim Evidence Synthesis",
    description: "Computes calibrated 1.0–5.0 star ratings per craft and links every score directly to verbatim reviewer citations for complete transparency.",
    technicalDetail: "Weighted Bayesian craft aggregation with direct quote traceability."
  }
];

export const CINEVANE_FILMS: CinevaneFilm[] = [
  {
    id: "dune-part-two",
    title: "Dune: Part Two",
    year: 2024,
    director: "Denis Villeneuve",
    tagline: "Monumental audiovisual world-building contrasted with compressed third-act political chronology.",
    posterUrl: createCinemaPosterDataUri({
      title: "Dune: Part Two",
      subtitle: "Cinematography & Sound 5.0★",
      year: 2024,
      primaryHex: "#2e1909",
      secondaryHex: "#6b3710",
      accentHex: "#f59e0b",
      motif: "dunes"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Dune: Part Two",
      subtitle: "Arrakis Audiovisual Monolith",
      year: 2024,
      primaryHex: "#1c1008",
      secondaryHex: "#452209",
      accentHex: "#fbbf24",
      motif: "dunes"
    }),
    overallRating: 4.7,
    reviewCount: 14820,
    standoutCraft: {
      label: "Cinematography & Sound",
      score: 5.0,
      summary: "Greig Fraser's infrared compositions and Richard King's sandworm sub-bass set a generational theatrical benchmark."
    },
    contestedCraft: {
      label: "Story & Screenplay",
      score: 4.0,
      summary: "Compresses Paul's southern fundamentalist ascent and Alia's timeline into a brisk final act."
    },
    crafts: [
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 5.0,
        sentiment: { pos: 97, neu: 2, neg: 1 },
        verbatimQuote: "Greig Fraser's monochrome infrared arena sequence on Giedi Prime and sunlit dune horizons make every frame look carved out of light and stone.",
        reviewerAttribution: "Verified Theatrical Review · IMAX 70mm"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 5.0,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "When the thumper hits the sand, the low-end frequency physically vibrates the theater seats before a single worm breaches the surface.",
        reviewerAttribution: "Audio Post Guild Critique"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.9,
        sentiment: { pos: 94, neu: 5, neg: 1 },
        verbatimQuote: "Patrice Vermette's brutalist Harkonnen coliseums and Fremen sietch rock carvings feel ancient, oppressive, and completely lived-in.",
        reviewerAttribution: "Architecture & Film Digest"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "Riding the sandworm blends practical dust rigging with digital scale so seamlessly you never question the physics.",
        reviewerAttribution: "Cinefex Reader Analysis"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.9,
        sentiment: { pos: 93, neu: 5, neg: 2 },
        verbatimQuote: "Villeneuve commands epic scale without losing the tragic moral rot at the center of Paul Atreides' prophecy.",
        reviewerAttribution: "Sight & Sound Panel"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.8,
        sentiment: { pos: 90, neu: 7, neg: 3 },
        verbatimQuote: "Zimmer's quiet, aching love theme for Paul and Chani anchors the bombastic brass cries with genuine heartbreak.",
        reviewerAttribution: "Film Score Monthly"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.8,
        sentiment: { pos: 91, neu: 7, neg: 2 },
        verbatimQuote: "Jacqueline West's weathered stillsuits and Lady Jessica's ceremonial scripture veils visually trace the shift into religious fanaticism.",
        reviewerAttribution: "Costume Guild Notes"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.7,
        sentiment: { pos: 88, neu: 9, neg: 3 },
        verbatimQuote: "Chalamet's physical posture hardens noticeably in the southern war council, matched by Zendaya's fierce, grounded skepticism.",
        reviewerAttribution: "Audience Craft Consensus"
      },
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 4.6,
        sentiment: { pos: 85, neu: 10, neg: 5 },
        verbatimQuote: "Joe Walker cuts the harvester ambush with relentless momentum, though the final imperial confrontation races past at breakneck speed.",
        reviewerAttribution: "Post-Production Review"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.7,
        sentiment: { pos: 89, neu: 9, neg: 2 },
        verbatimQuote: "Austin Butler's alabaster Harkonnen prosthetics and Reverend Mother facial tattooing hold up impeccably in extreme close-ups.",
        reviewerAttribution: "Craft Guild Breakdown"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.0,
        sentiment: { pos: 72, neu: 16, neg: 12 },
        verbatimQuote: "Condensing years of desert guerrilla warfare into a few months rushes the geopolitical endgame even as the thematic warning lands.",
        reviewerAttribution: "Literary Adaptation Review"
      }
    ]
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    director: "Christopher Nolan",
    tagline: "Relentless cross-cut editing and towering performances paired with dense, overlapping dialogue mixes.",
    posterUrl: createCinemaPosterDataUri({
      title: "Oppenheimer",
      subtitle: "Editing & Acting 5.0★",
      year: 2023,
      primaryHex: "#1f0d05",
      secondaryHex: "#7c2d12",
      accentHex: "#f97316",
      motif: "atomic"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Oppenheimer",
      subtitle: "Trinity Test 65mm Study",
      year: 2023,
      primaryHex: "#140904",
      secondaryHex: "#5c1f0b",
      accentHex: "#fb923c",
      motif: "atomic"
    }),
    overallRating: 4.8,
    reviewCount: 19340,
    standoutCraft: {
      label: "Editing & Acting",
      score: 5.0,
      summary: "Jennifer Lame's three-timeline montage turns a closed-door security hearing into a breathless psychological thriller."
    },
    contestedCraft: {
      label: "Sound Mix Dialogue",
      score: 4.2,
      summary: "Thunderous score and acoustic shockwaves occasionally overpower rapid-fire courtroom dialogue."
    },
    crafts: [
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 5.0,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "Jennifer Lame cuts a three-hour biographical drama like a heist thriller, weaving 1954 AEC hearings and 1959 Senate confirmation without losing clarity.",
        reviewerAttribution: "Editors Guild Quarterly"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "Cillian Murphy carries the weight of the atomic age behind haunted thousand-yard eyes, while Robert Downey Jr. delivers a masterclass in petty vindictiveness.",
        reviewerAttribution: "Critics Circle Consensus"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.9,
        sentiment: { pos: 95, neu: 3, neg: 2 },
        verbatimQuote: "Ludwig Göransson's accelerating violin tempo in 'Can You Hear the Music' physically mirrors quantum chain reactions.",
        reviewerAttribution: "Orchestral Review"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.9,
        sentiment: { pos: 94, neu: 4, neg: 2 },
        verbatimQuote: "Hoyte van Hoytema uses 65mm portrait lenses to turn human faces into vast, claustrophobic landscapes of guilt.",
        reviewerAttribution: "American Cinematographer"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.9,
        sentiment: { pos: 93, neu: 5, neg: 2 },
        verbatimQuote: "Nolan's decision to stage the gymnasium victory speech as a subjective auditory hallucination is devastatingly effective.",
        reviewerAttribution: "Auteur Study"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.8,
        sentiment: { pos: 90, neu: 6, neg: 4 },
        verbatimQuote: "Writing the first-person 'Fission' script in subjective prose gives the screenplay a relentless internal pressure.",
        reviewerAttribution: "Screenwriting Quarterly"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.7,
        sentiment: { pos: 88, neu: 9, neg: 3 },
        verbatimQuote: "Rebuilding Los Alamos from scratch in New Mexico gives the desert town an eerie frontier authenticity.",
        reviewerAttribution: "Set Decorators Review"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.7,
        sentiment: { pos: 87, neu: 10, neg: 3 },
        verbatimQuote: "Aging Oppenheimer and Strauss across three decades uses subtle skin texture and hairline shifts rather than heavy latex.",
        reviewerAttribution: "Craft Guild Analysis"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.6,
        sentiment: { pos: 85, neu: 12, neg: 3 },
        verbatimQuote: "The wide-brimmed porkpie hat and tailored 1940s wool suits turn Oppenheimer's silhouette into an instant visual motif.",
        reviewerAttribution: "Archival Wardrobe Study"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.5,
        sentiment: { pos: 82, neu: 11, neg: 7 },
        verbatimQuote: "The practical micro-explosions and chemical fireballs feel tactile and blinding, even if lacks conventional digital scale indicators.",
        reviewerAttribution: "Practical FX Journal"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.2,
        sentiment: { pos: 76, neu: 11, neg: 13 },
        verbatimQuote: "The delayed Trinity blast wave after thirty seconds of dead silence is unforgettable, though heavy score swells bury key lines in early scenes.",
        reviewerAttribution: "Theatrical Acoustics Report"
      }
    ]
  },
  {
    id: "poor-things",
    title: "Poor Things",
    year: 2023,
    director: "Yorgos Lanthimos",
    tagline: "Triumphant surrealist production and costume design balanced against an episodic final third.",
    posterUrl: createCinemaPosterDataUri({
      title: "Poor Things",
      subtitle: "Production & Costume 5.0★",
      year: 2023,
      primaryHex: "#131c31",
      secondaryHex: "#3b1d5e",
      accentHex: "#f472b6",
      motif: "baroque"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Poor Things",
      subtitle: "Surrealist Victorian Craft",
      year: 2023,
      primaryHex: "#0f172a",
      secondaryHex: "#311042",
      accentHex: "#f472b6",
      motif: "baroque"
    }),
    overallRating: 4.5,
    reviewCount: 9640,
    standoutCraft: {
      label: "Production & Costume Design",
      score: 5.0,
      summary: "Hand-painted Lisbon backdrops and Holly Waddington's puffed-sleeve wardrobe trace Bella's cognitive evolution."
    },
    contestedCraft: {
      label: "Story & Screenplay",
      score: 3.9,
      summary: "The final London manor detour slows the philosophical momentum built during Bella's voyage."
    },
    crafts: [
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 5.0,
        sentiment: { pos: 97, neu: 2, neg: 1 },
        verbatimQuote: "Shona Heath and James Price construct a steampunk Lisbon and Belle Époque Paris that feel like stepping inside an illustrated Victorian fever dream.",
        reviewerAttribution: "Production Design Annual"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 5.0,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "Holly Waddington's costumes evolve from infantile ruffled silks to structured dark academic tailoring as Bella's intellect matures.",
        reviewerAttribution: "Sartorial Cinema Review"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.9,
        sentiment: { pos: 94, neu: 4, neg: 2 },
        verbatimQuote: "Emma Stone calibrates every motor movement and syllable across Bella's developmental stages without a single false note.",
        reviewerAttribution: "Performance Study"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.9,
        sentiment: { pos: 93, neu: 5, neg: 2 },
        verbatimQuote: "Willem Dafoe's patchwork Godwin Baxter prosthetics are grotesque yet strangely tender, never restricting his facial expressiveness.",
        reviewerAttribution: "Prosthetics Guild Notes"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.8,
        sentiment: { pos: 90, neu: 6, neg: 4 },
        verbatimQuote: "Robbie Ryan's transition from stark black-and-white fisheye lenses to saturated Ektachrome color captures the shock of discovering the world.",
        reviewerAttribution: "Lens & Frame Critique"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.7,
        sentiment: { pos: 87, neu: 8, neg: 5 },
        verbatimQuote: "Lanthimos balances absurd physical comedy with genuine philosophical warmth.",
        reviewerAttribution: "European Film Journal"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.5,
        sentiment: { pos: 81, neu: 11, neg: 8 },
        verbatimQuote: "Jerskin Fendrix's dissonant, detuned woodwinds sound like a child learning to play an instrument for the first time.",
        reviewerAttribution: "Avant-Garde Score Review"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.5,
        sentiment: { pos: 84, neu: 12, neg: 4 },
        verbatimQuote: "Digital sky replacements and hybrid animal composites intentionally embrace theatrical artifice rather than photorealism.",
        reviewerAttribution: "VFX Craft Digest"
      },
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 4.3,
        sentiment: { pos: 78, neu: 13, neg: 9 },
        verbatimQuote: "Yorgos Mavropsaridis keeps the cruise ship and Paris chapters brisk before the final act stretches out.",
        reviewerAttribution: "Audience Pacing Signal"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.4,
        sentiment: { pos: 82, neu: 14, neg: 4 },
        verbatimQuote: "Surgical laboratory bubbles and exaggerated dining-room acoustics heighten the fable-like atmosphere.",
        reviewerAttribution: "Sound Design Review"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 3.9,
        sentiment: { pos: 69, neu: 17, neg: 14 },
        verbatimQuote: "Tony McNamara's dialogue is wickedly funny, but the late-stage General Alfie subplot feels tacked onto an already complete arc.",
        reviewerAttribution: "Narrative Structure Consensus"
      }
    ]
  },
  {
    id: "parasite",
    title: "Parasite",
    year: 2019,
    director: "Bong Joon-ho",
    tagline: "Architectural production design and clockwork screenplay mechanics where digital VFX stays invisible.",
    posterUrl: createCinemaPosterDataUri({
      title: "Parasite",
      subtitle: "Production & Screenplay 5.0★",
      year: 2019,
      primaryHex: "#0a1912",
      secondaryHex: "#133326",
      accentHex: "#10b981",
      motif: "architectural"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Parasite",
      subtitle: "Vertical Class Architecture",
      year: 2019,
      primaryHex: "#06100b",
      secondaryHex: "#0f291e",
      accentHex: "#34d399",
      motif: "architectural"
    }),
    overallRating: 4.9,
    reviewCount: 22410,
    standoutCraft: {
      label: "Production Design & Screenplay",
      score: 5.0,
      summary: "Lee Ha-jun's custom-built Park house and semi-basement turn vertical geometry into class warfare."
    },
    contestedCraft: {
      label: "Visual Effects",
      score: 4.2,
      summary: "Invisible architectural set extensions rarely draw overt spectator mention compared to physical craft."
    },
    crafts: [
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "The doorbell ring at the exact midpoint pivots the screenplay from a buoyant con-artist comedy into a subterranean gothic thriller.",
        reviewerAttribution: "WGA Craft Retrospective"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 5.0,
        sentiment: { pos: 97, neu: 2, neg: 1 },
        verbatimQuote: "Every staircase in the Park mansion and the flooded semi-basement was custom engineered for 2.39:1 camera sightlines.",
        reviewerAttribution: "Architectural Digest Film"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "Bong Joon-ho orchestrates tonal shifts with surgical precision, making every camera pan reveal a social hierarchy.",
        reviewerAttribution: "Cannes Critics Poll"
      },
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "The 60-second 'Peach Fuzz' montage by Yang Jin-mo is a textbook demonstration of rhythmic cross-cutting.",
        reviewerAttribution: "Cinema Editors Study"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.9,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "Song Kang-ho's subtle facial shift whenever Mr. Park mentions his smell communicates decades of quiet humiliation.",
        reviewerAttribution: "Ensemble Performance Review"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.9,
        sentiment: { pos: 94, neu: 5, neg: 1 },
        verbatimQuote: "Hong Kyung-pyo contrasts warm tungsten wealth upstairs with sickly green fluorescent sodium light in the basement.",
        reviewerAttribution: "Cinematography Quarterly"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.7,
        sentiment: { pos: 89, neu: 8, neg: 3 },
        verbatimQuote: "Jung Jae-il's baroque harpsichord and string suites lend the family's infiltration an ironic aristocratic grandeur.",
        reviewerAttribution: "Score Analysis"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.7,
        sentiment: { pos: 88, neu: 9, neg: 3 },
        verbatimQuote: "The contrast between the soothing rain on the Park lawn and the roaring sewage flood downstairs is viscerally terrifying.",
        reviewerAttribution: "Sonic Narrative Review"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.5,
        sentiment: { pos: 83, neu: 14, neg: 3 },
        verbatimQuote: "Subtle fabric upgrades as the Kim family infiltrates the household mirror their borrowed upper-class persona.",
        reviewerAttribution: "Contemporary Wardrobe Notes"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.5,
        sentiment: { pos: 84, neu: 13, neg: 3 },
        verbatimQuote: "Moon-gwang's bruised, rain-soaked appearance at the intercom immediately shifts the visual register of the film.",
        reviewerAttribution: "Makeup Guild Notes"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.2,
        sentiment: { pos: 75, neu: 21, neg: 4 },
        verbatimQuote: "Digital upper-floor extensions of the Park mansion are completely invisible, though audiences rarely notice VFX in a realist drama.",
        reviewerAttribution: "VFX Breakdown Archive"
      }
    ]
  },
  {
    id: "mad-max-fury-road",
    title: "Mad Max: Fury Road",
    year: 2015,
    director: "George Miller",
    tagline: "Kinetic cross-hair editing and roaring vehicular sound design over sparse minimalist dialogue.",
    posterUrl: createCinemaPosterDataUri({
      title: "Mad Max: Fury Road",
      subtitle: "Editing & Sound 5.0★",
      year: 2015,
      primaryHex: "#2b1204",
      secondaryHex: "#7c2d12",
      accentHex: "#ea580c",
      motif: "highway"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Mad Max: Fury Road",
      subtitle: "Pure Kinetic Cinema",
      year: 2015,
      primaryHex: "#1f0c02",
      secondaryHex: "#571e0a",
      accentHex: "#f97316",
      motif: "highway"
    }),
    overallRating: 4.8,
    reviewCount: 18120,
    standoutCraft: {
      label: "Editing & Sound",
      score: 5.0,
      summary: "Margaret Sixel's 2,700 crosshair-framed cuts keep kinetic chaos effortlessly legible."
    },
    contestedCraft: {
      label: "Dialogue / Screenplay",
      score: 4.1,
      summary: "Built from 3,500 storyboard panels rather than traditional dialogue-heavy script pages."
    },
    crafts: [
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "Margaret Sixel cuts 2,700 shots across a two-hour chase while keeping the viewer's eye locked to the center of the frame.",
        reviewerAttribution: "Action Editing Masterclass"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 5.0,
        sentiment: { pos: 97, neu: 2, neg: 1 },
        verbatimQuote: "The War Rig's twin V8 superchargers growl like a living beast, punctuated by metal-on-metal harpoon impacts.",
        reviewerAttribution: "Sound Mixing Guild"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 5.0,
        sentiment: { pos: 97, neu: 2, neg: 1 },
        verbatimQuote: "George Miller stages high-speed vehicular ballet with the clarity of silent-era Buster Keaton cinema.",
        reviewerAttribution: "Directors Guild Review"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "John Seale's saturated desert ochres and day-for-night cobalt blues make the wasteland pop off the screen.",
        reviewerAttribution: "Cinematography Review"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "Colin Gibson built 88 functional hot-rod war machines where every welded steering wheel tells a lore story.",
        reviewerAttribution: "Practical Design Review"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.9,
        sentiment: { pos: 93, neu: 5, neg: 2 },
        verbatimQuote: "Furiosa's grease war paint and the War Boys' chalk-white scarification instantly define faction culture.",
        reviewerAttribution: "Makeup & Hair Artisan"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.8,
        sentiment: { pos: 91, neu: 7, neg: 2 },
        verbatimQuote: "Jenny Beavan's repurposed chrome breathing masks and leather harnesses fuse survival function with tribal myth.",
        reviewerAttribution: "Costume Archive"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.8,
        sentiment: { pos: 90, neu: 7, neg: 3 },
        verbatimQuote: "Junkie XL's pounding taiko drums and the Doof Warrior's flame-throwing guitar turn the score into diegetic adrenaline.",
        reviewerAttribution: "Action Score Quarterly"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.8,
        sentiment: { pos: 91, neu: 7, neg: 2 },
        verbatimQuote: "Replacing Namibian flats with towering canyon walls and lightning sandstorms enhances real stunt work without replacing it.",
        reviewerAttribution: "Composite FX Study"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.7,
        sentiment: { pos: 88, neu: 9, neg: 3 },
        verbatimQuote: "Charlize Theron conveys an entire lifetime of grief and defiance through physical urgency and her knees hitting the sand.",
        reviewerAttribution: "Lead Performance Review"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.1,
        sentiment: { pos: 74, neu: 16, neg: 10 },
        verbatimQuote: "The plot is literally a U-turn on a desert road with minimal spoken dialogue, trading verbal complexity for pure visual storytelling.",
        reviewerAttribution: "Screenplay Structure Notes"
      }
    ]
  },
  {
    id: "blade-runner-2049",
    title: "Blade Runner 2049",
    year: 2017,
    director: "Denis Villeneuve",
    tagline: "Transcendent Roger Deakins cinematography and photoreal VFX set against a deliberate, meditative 164-minute tempo.",
    posterUrl: createCinemaPosterDataUri({
      title: "Blade Runner 2049",
      subtitle: "Cinematography & VFX 5.0★",
      year: 2017,
      primaryHex: "#1c120c",
      secondaryHex: "#431407",
      accentHex: "#f59e0b",
      motif: "monolith"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Blade Runner 2049",
      subtitle: "Neo-Noir Visual Poetry",
      year: 2017,
      primaryHex: "#0f172a",
      secondaryHex: "#431407",
      accentHex: "#fb923c",
      motif: "monolith"
    }),
    overallRating: 4.6,
    reviewCount: 15290,
    standoutCraft: {
      label: "Cinematography & VFX",
      score: 5.0,
      summary: "Roger Deakins' caustic water reflections and three-way holographic Joi overlays remain unmatched."
    },
    contestedCraft: {
      label: "Pacing & Editing",
      score: 3.9,
      summary: "Slow, contemplative scene lengths tested mainstream viewers expecting brisk sci-fi action."
    },
    crafts: [
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 5.0,
        sentiment: { pos: 99, neu: 1, neg: 0 },
        verbatimQuote: "Roger Deakins' dancing golden water caustics inside Wallace Tower and radioactive orange Las Vegas fog are pure visual poetry.",
        reviewerAttribution: "ASC Award Retrospective"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 5.0,
        sentiment: { pos: 97, neu: 2, neg: 1 },
        verbatimQuote: "The three-way physical synchronization scene between K, Mariette, and holographic Joi is one of the most intricate composites ever filmed.",
        reviewerAttribution: "VES Technical Review"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "Dennis Gassner's brutalist seawalls and monolithic trash mesas expand Ridley Scott's 1982 Los Angeles with haunting scale.",
        reviewerAttribution: "Production Craft Review"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.9,
        sentiment: { pos: 94, neu: 4, neg: 2 },
        verbatimQuote: "Every spinner engine roar and rain-lashed rooftop echo wraps the room in an oppressive, tactile acoustic blanket.",
        reviewerAttribution: "Soundscapes Quarterly"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.8,
        sentiment: { pos: 91, neu: 6, neg: 3 },
        verbatimQuote: "Villeneuve treats a blockbuster sequel with the reverence and stillness of Tarkovsky.",
        reviewerAttribution: "Critics Guild Essay"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.7,
        sentiment: { pos: 89, neu: 7, neg: 4 },
        verbatimQuote: "Zimmer and Wallfisch honor Vangelis' Yamaha CS-80 synthesizer legacy with mournful brass-synth swells.",
        reviewerAttribution: "Electronic Score Review"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.6,
        sentiment: { pos: 86, neu: 10, neg: 4 },
        verbatimQuote: "Ryan Gosling's stoic, internalized heartbreak when he realizes he is not the child of prophecy is devastating.",
        reviewerAttribution: "Character Study"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.5,
        sentiment: { pos: 82, neu: 11, neg: 7 },
        verbatimQuote: "Subverting the 'chosen one' trope so K chooses to matter through sacrifice rather than birthright is a brilliant thematic inversion.",
        reviewerAttribution: "Sci-Fi Narrative Review"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.6,
        sentiment: { pos: 87, neu: 10, neg: 3 },
        verbatimQuote: "K's shearling-collar coated trench coat and Luv's stark corporate tailoring anchor the neo-noir silhouette.",
        reviewerAttribution: "Wardrobe Analysis"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.4,
        sentiment: { pos: 81, neu: 15, neg: 4 },
        verbatimQuote: "Translucent skin sheens and bruised post-fight prosthetics reinforce the fragility of engineered bodies.",
        reviewerAttribution: "Makeup Dept Notes"
      },
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 3.9,
        sentiment: { pos: 68, neu: 16, neg: 16 },
        verbatimQuote: "Holding on lingering, silent footsteps for ten seconds at a time mesmerizes cinephiles but leaves casual viewers checking their watches.",
        reviewerAttribution: "Audience Pacing Split"
      }
    ]
  },
  {
    id: "whiplash",
    title: "Whiplash",
    year: 2014,
    director: "Damien Chazelle",
    tagline: "Surgical whip-pan editing and ferocious acting intensity in an intimate room requiring almost zero VFX.",
    posterUrl: createCinemaPosterDataUri({
      title: "Whiplash",
      subtitle: "Editing & Acting 5.0★",
      year: 2014,
      primaryHex: "#1c1305",
      secondaryHex: "#451a03",
      accentHex: "#eab308",
      motif: "cymbal"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Whiplash",
      subtitle: "Caravan Finale Tempo",
      year: 2014,
      primaryHex: "#140d03",
      secondaryHex: "#361502",
      accentHex: "#facc15",
      motif: "cymbal"
    }),
    overallRating: 4.8,
    reviewCount: 16850,
    standoutCraft: {
      label: "Editing & Acting",
      score: 5.0,
      summary: "Tom Cross cuts rehearsal sweat, blood, and cymbal hits with the violence of a boxing match."
    },
    contestedCraft: {
      label: "Visual Effects",
      score: 3.5,
      summary: "A conservatory chamber piece where digital effects are virtually absent outside the car crash."
    },
    crafts: [
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 5.0,
        sentiment: { pos: 99, neu: 1, neg: 0 },
        verbatimQuote: "Tom Cross edits the final nine-minute 'Caravan' drum solo without a single word of dialogue, turning musical tempo into life-or-death suspense.",
        reviewerAttribution: "ACE Eddie Award Analysis"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "J.K. Simmons weaponizes every pause and fist-clench, while Miles Teller physically shreds his hands on the kit.",
        reviewerAttribution: "Actors Studio Breakdown"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.9,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "Every rimshot cracks like a gunshot, and the sudden acoustic drop into room silence when Fletcher stops the band is terrifying.",
        reviewerAttribution: "Audio Mixing Review"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.9,
        sentiment: { pos: 95, neu: 3, neg: 2 },
        verbatimQuote: "Justin Hurwitz's big-band arrangements and precision snare charts serve as both score and narrative obstacle course.",
        reviewerAttribution: "Jazz & Cinema Review"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.9,
        sentiment: { pos: 94, neu: 4, neg: 2 },
        verbatimQuote: "Chazelle shoots a music conservatory with the claustrophobic dread of a war movie.",
        reviewerAttribution: "Sundance Critics Poll"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.7,
        sentiment: { pos: 88, neu: 8, neg: 4 },
        verbatimQuote: "The final nod between mentor and student leaves the question of artistic triumph versus psychological destruction chillingly ambiguous.",
        reviewerAttribution: "Screenplay Analysis"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.6,
        sentiment: { pos: 87, neu: 10, neg: 3 },
        verbatimQuote: "Sharone Meir bathes the rehearsal room in amber tungsten pools that glint off brass instruments and sweat.",
        reviewerAttribution: "Camera Guild Notes"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.3,
        sentiment: { pos: 79, neu: 18, neg: 3 },
        verbatimQuote: "Blistered, bleeding knuckles and sweat-soaked hair convincingly track Andrew's physical deterioration.",
        reviewerAttribution: "Practical Makeup Review"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.2,
        sentiment: { pos: 76, neu: 21, neg: 3 },
        verbatimQuote: "Wood-paneled practice rooms and cramped Manhattan dorms ground the story in austere realism.",
        reviewerAttribution: "Indie Production Notes"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.1,
        sentiment: { pos: 73, neu: 24, neg: 3 },
        verbatimQuote: "Fletcher's tight black T-shirt and blazer become a predator's uniform, though the rest of the wardrobe is intentionally plain.",
        reviewerAttribution: "Wardrobe Signal"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 3.5,
        sentiment: { pos: 54, neu: 42, neg: 4 },
        verbatimQuote: "Aside from the brief T-bone bus collision, the film relies entirely on physical camera whip-pans and real instrument playing.",
        reviewerAttribution: "Technical Craft Audit"
      }
    ]
  },
  {
    id: "the-zone-of-interest",
    title: "The Zone of Interest",
    year: 2023,
    director: "Jonathan Glazer",
    tagline: "A revolutionary subterranean soundscape carrying the entire horror that the static camera refuses to show.",
    posterUrl: createCinemaPosterDataUri({
      title: "The Zone of Interest",
      subtitle: "Sound Design 5.0★",
      year: 2023,
      primaryHex: "#111814",
      secondaryHex: "#1f2922",
      accentHex: "#84cc16",
      motif: "zone"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "The Zone of Interest",
      subtitle: "Acoustic Architecture Study",
      year: 2023,
      primaryHex: "#0b0f0c",
      secondaryHex: "#18211b",
      accentHex: "#a3e635",
      motif: "zone"
    }),
    overallRating: 4.6,
    reviewCount: 7420,
    standoutCraft: {
      label: "Sound Design",
      score: 5.0,
      summary: "Johnnie Burn's 600-page acoustic research document constructs a second, invisible movie beyond the garden wall."
    },
    contestedCraft: {
      label: "Traditional Script",
      score: 4.1,
      summary: "Eschews conventional dramatic arcs in favor of mundane domestic banality."
    },
    crafts: [
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 5.0,
        sentiment: { pos: 99, neu: 1, neg: 0 },
        verbatimQuote: "Johnnie Burn builds an entire unseen horror movie in the background audio—furnace rumbles, distant commands, and machinery humming beneath tea-party chatter.",
        reviewerAttribution: "Academy Sound Branch Citation"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.9,
        sentiment: { pos: 94, neu: 4, neg: 2 },
        verbatimQuote: "Glazer's refusal to ever place a camera inside the camp wall forces the audience to confront complicity through omission.",
        reviewerAttribution: "Cannes Grand Prix Review"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "Chris Oddy's manicured greenhouse, swimming pool, and concrete garden wall topped with barbed wire create a chilling visual paradox.",
        reviewerAttribution: "Spatial Storytelling Essay"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.8,
        sentiment: { pos: 92, neu: 6, neg: 2 },
        verbatimQuote: "Łukasz Żal hidden multi-camera rig and thermal night-vision apple sequences strip away every trace of cinematic glamour.",
        reviewerAttribution: "Cinematography Analysis"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.8,
        sentiment: { pos: 91, neu: 7, neg: 2 },
        verbatimQuote: "Sandra Hüller and Christian Friedel play the Höss household with terrifyingly brisk bourgeois normalcy.",
        reviewerAttribution: "European Critics Review"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.7,
        sentiment: { pos: 88, neu: 8, neg: 4 },
        verbatimQuote: "Mica Levi's pitch-black overture and final subterranean choral screech feel like tearing through the fabric of history.",
        reviewerAttribution: "Experimental Score Review"
      },
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 4.6,
        sentiment: { pos: 85, neu: 10, neg: 5 },
        verbatimQuote: "Paul Watts' sudden hard cut to present-day Auschwitz museum custodians is one of the most devastating edits of the century.",
        reviewerAttribution: "Film Form Quarterly"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.6,
        sentiment: { pos: 86, neu: 12, neg: 2 },
        verbatimQuote: "The scene where Hedwig tries on a looted fur coat and finds lipstick in the pocket speaks volumes without a lecture.",
        reviewerAttribution: "Costume Narrative Notes"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.4,
        sentiment: { pos: 81, neu: 17, neg: 2 },
        verbatimQuote: "Unvarnished natural skin and severe 1940s braiding maintain clinical documentary realism.",
        reviewerAttribution: "Hair & Makeup Audit"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.3,
        sentiment: { pos: 78, neu: 19, neg: 3 },
        verbatimQuote: "Subtle chimney smoke plumes rising above the sunny garden roofline are composited with horrifying restraint.",
        reviewerAttribution: "Invisible VFX Study"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.1,
        sentiment: { pos: 71, neu: 16, neg: 13 },
        verbatimQuote: "Viewers looking for a conventional three-act narrative arc find deliberately flat bureaucratic conversations about job transfers and lilacs.",
        reviewerAttribution: "Audience Craft Split"
      }
    ]
  },
  {
    id: "everything-everywhere-all-at-once",
    title: "Everything Everywhere All at Once",
    year: 2022,
    director: "Daniel Kwan & Daniel Scheinert",
    tagline: "Maximalist editing andfive-person VFX ingenuity contrasted with divisive absurdist humor.",
    posterUrl: createCinemaPosterDataUri({
      title: "Everything Everywhere",
      subtitle: "Editing & Costume 5.0★",
      year: 2022,
      primaryHex: "#1e1035",
      secondaryHex: "#4c1d95",
      accentHex: "#e879f9",
      motif: "multiverse"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Everything Everywhere All at Once",
      subtitle: "Maximalist Multiverse Montage",
      year: 2022,
      primaryHex: "#130924",
      secondaryHex: "#3b0764",
      accentHex: "#f0abfc",
      motif: "multiverse"
    }),
    overallRating: 4.7,
    reviewCount: 21080,
    standoutCraft: {
      label: "Editing & Costume",
      score: 5.0,
      summary: "Paul Rogers cuts across 40 universes in single action beats while Shirley Kurata creates dozens of iconic looks."
    },
    contestedCraft: {
      label: "Script Absurdism",
      score: 4.4,
      summary: "Frenetic hot-dog-finger and raccoon gags polarized viewers seeking quieter dramatic restraint."
    },
    crafts: [
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "Paul Rogers cuts between a laundromat tax audit, a Wong Kar-wai alley, and two silent rocks on a cliff without losing the emotional heartbeat.",
        reviewerAttribution: "Post-Production Triumph"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 5.0,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "Shirley Kurata transforms Jobu Tupaki from a pastel Elvis golf outfit to a bagel-goddess couture ensemble in seconds.",
        reviewerAttribution: "Costume Designers Guild"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "Michelle Yeoh, Ke Huy Quan, and Stephanie Hsu pivot from martial arts slapstick to devastating generational trauma within a single breath.",
        reviewerAttribution: "SAG Ensemble Consensus"
      },
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 4.9,
        sentiment: { pos: 95, neu: 4, neg: 1 },
        verbatimQuote: "A core team of five self-taught artists built over 500 multiverse VFX shots that outshine $200M studio pipelines.",
        reviewerAttribution: "Indie VFX Case Study"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.8,
        sentiment: { pos: 91, neu: 5, neg: 4 },
        verbatimQuote: "The Daniels weaponize internet-age sensory overload to deliver a deeply earnest thesis on radical kindness.",
        reviewerAttribution: "DGA Feature Review"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.8,
        sentiment: { pos: 92, neu: 6, neg: 2 },
        verbatimQuote: "Every universe leap is instantly readable thanks to Jobu's pearl-studded hair sculptures and Evelyn's glamorous opera makeup.",
        reviewerAttribution: "Styling & Makeup Notes"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.7,
        sentiment: { pos: 89, neu: 8, neg: 3 },
        verbatimQuote: "Larkin Seiple switches aspect ratios, frame rates, and lens stocks on the fly to give each universe its own photographic DNA.",
        reviewerAttribution: "Cinematography Breakdown"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 4.6,
        sentiment: { pos: 86, neu: 11, neg: 3 },
        verbatimQuote: "Turning a cramped IRS cubicle floor into a kinetic martial arts arena shows remarkable spatial resourcefulness.",
        reviewerAttribution: "Set Design Review"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.6,
        sentiment: { pos: 85, neu: 11, neg: 4 },
        verbatimQuote: "Son Lux's kaleidoscopic 49-track score bridges chaotic glitch percussion with tender orchestral catharsis.",
        reviewerAttribution: "Modern Score Digest"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.7,
        sentiment: { pos: 87, neu: 9, neg: 4 },
        verbatimQuote: "The sudden cut from maximalist multiverse noise to the dead wind of the rock universe hits with overwhelming emotional force.",
        reviewerAttribution: "Acoustic Contrast Study"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.4,
        sentiment: { pos: 81, neu: 9, neg: 10 },
        verbatimQuote: "The mother-daughter reconciliation is deeply moving, though the relentless barrage of absurd sight gags wears thin for viewers in the second hour.",
        reviewerAttribution: "Audience Craft Consensus"
      }
    ]
  },
  {
    id: "across-the-spider-verse",
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    director: "Joaquim Dos Santos, Kemp Powers & Justin K. Thompson",
    tagline: "Revolutionary painterly visual effects and world-design paired with an unresolved Part One cliffhanger.",
    posterUrl: createCinemaPosterDataUri({
      title: "Across the Spider-Verse",
      subtitle: "VFX & Production 5.0★",
      year: 2023,
      primaryHex: "#1e1b4b",
      secondaryHex: "#701a75",
      accentHex: "#38bdf8",
      motif: "spiderverse"
    }),
    backdropUrl: createCinemaPosterDataUri({
      title: "Across the Spider-Verse",
      subtitle: "Multi-Style Animation Craft",
      year: 2023,
      primaryHex: "#0f172a",
      secondaryHex: "#4a044e",
      accentHex: "#f43f5e",
      motif: "spiderverse"
    }),
    overallRating: 4.8,
    reviewCount: 20540,
    standoutCraft: {
      label: "VFX & Production Design",
      score: 5.0,
      summary: "Gwen's mood-ring watercolor bleeding walls and Mumbattan's Indian comic brushwork redefine animation."
    },
    contestedCraft: {
      label: "Cliffhanger Ending",
      score: 4.3,
      summary: "Cuts to black right at the climax of Act Two without resolving Miles' immediate escape."
    },
    crafts: [
      {
        craftId: "visual-effects",
        craftName: "Visual Effects",
        stars: 5.0,
        sentiment: { pos: 99, neu: 1, neg: 0 },
        verbatimQuote: "Combining Hobie Brown's cut-out punk zine collage at 12fps inside a 24fps 3D scene is a watershed technical achievement.",
        reviewerAttribution: "Animation & VFX Guild"
      },
      {
        craftId: "production-design",
        craftName: "Production Design",
        stars: 5.0,
        sentiment: { pos: 98, neu: 1, neg: 1 },
        verbatimQuote: "Patrick O'Keefe's Earth-65 literally melts into dripping expressionist gouache whenever Gwen confronts her father.",
        reviewerAttribution: "Concept Art Quarterly"
      },
      {
        craftId: "cinematography",
        craftName: "Cinematography",
        stars: 4.9,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "The upside-down Williamsburg bank clocktower conversation uses negative space and horizon inversion better than any live-action romance.",
        reviewerAttribution: "Virtual Camera Study"
      },
      {
        craftId: "music",
        craftName: "Music",
        stars: 4.9,
        sentiment: { pos: 96, neu: 3, neg: 1 },
        verbatimQuote: "Daniel Pemberton's screeching elephant-horn Prowler motif and Metro Boomin's needle drops drive the pulse of every chase.",
        reviewerAttribution: "Soundtrack Review"
      },
      {
        craftId: "editing",
        craftName: "Editing",
        stars: 4.8,
        sentiment: { pos: 92, neu: 5, neg: 3 },
        verbatimQuote: "Michael Andrews sustains a breathless Spider-Society chase across vertical trains without losing spatial orientation.",
        reviewerAttribution: "Animation Editing Notes"
      },
      {
        craftId: "direction",
        craftName: "Direction",
        stars: 4.9,
        sentiment: { pos: 94, neu: 4, neg: 2 },
        verbatimQuote: "Opening with a 20-minute Gwen Stacy prologue establishes emotional stakes before Miles even enters the frame.",
        reviewerAttribution: "Directorial Craft Review"
      },
      {
        craftId: "acting",
        craftName: "Acting",
        stars: 4.8,
        sentiment: { pos: 92, neu: 6, neg: 2 },
        verbatimQuote: "Hailee Steinfeld, Shameik Moore, and Oscar Isaac ground wild multiverse concepts in raw vocal vulnerability.",
        reviewerAttribution: "Voice Performance Consensus"
      },
      {
        craftId: "sound-design",
        craftName: "Sound Design",
        stars: 4.7,
        sentiment: { pos: 88, neu: 7, neg: 5 },
        verbatimQuote: "The Spot's portal warbles and dimensional glitch tears create a distinct sonic signature for every universe.",
        reviewerAttribution: "Sound Design Report"
      },
      {
        craftId: "costume-design",
        craftName: "Costume Design",
        stars: 4.8,
        sentiment: { pos: 93, neu: 6, neg: 1 },
        verbatimQuote: "Hundreds of bespoke Spider-suits—from Pavitr Prabhakar's bangles to Spider-Punk's spiked vest—celebrate character design.",
        reviewerAttribution: "Character Wardrobe Study"
      },
      {
        craftId: "makeup-hair",
        craftName: "Makeup & Hair",
        stars: 4.7,
        sentiment: { pos: 89, neu: 10, neg: 1 },
        verbatimQuote: "Gwen's pastel undercut shading and Hobie's textured wicks showcase authentic cultural hair artistry in animation.",
        reviewerAttribution: "Character Grooming Notes"
      },
      {
        craftId: "story-screenplay",
        craftName: "Story & Screenplay",
        stars: 4.3,
        sentiment: { pos: 78, neu: 11, neg: 11 },
        verbatimQuote: "Rejecting fatalistic 'canon events' is a brilliant metatextual hook, even if ending abruptly on a cliffhanger leaves the story feeling cut in half.",
        reviewerAttribution: "Audience Narrative Signal"
      }
    ]
  }
];

export const SAMPLE_CRITIC_REVIEWS = [
  {
    id: "sample-dune",
    label: "Dune: Part Two — Visual Triumph vs. Compressed Finale",
    text: "Greig Fraser's breathtaking cinematography and the bone-rattling sound design make every sandworm sequence an unforgettable theatrical event. Patrice Vermette's monumental production design and seamless visual effects build an ancient world, though the screenplay rushes the third-act political timeline."
  },
  {
    id: "sample-oppenheimer",
    label: "Oppenheimer — Kinetic Editing vs. Dense Audio Mix",
    text: "Cillian Murphy's magnetic acting and Jennifer Lame's razor-sharp editing turn a courtroom hearing into a relentless psychological thriller. Ludwig Göransson's soaring score is extraordinary, but the deafening sound mix occasionally drowns out clunky exposition dialogue."
  },
  {
    id: "sample-blade-runner",
    label: "Blade Runner 2049 — Luminous Framing vs. Slow Tempo",
    text: "Roger Deakins delivers luminous cinematography paired with groundbreaking visual effects and lived-in brutalist production design. However, the sluggish editing and overlong runtime make the middle act pacing drag."
  }
];

/**
 * Pure deterministic 4-stage NLP review deconstructor.
 * Stage 1 (Collect) -> Stage 2 (Preprocess) -> Stage 3 (Classify) -> Stage 4 (Analyze)
 */
export function analyzeReviewText(rawText: string): LiveReviewAnalysisResult {
  const cleaned = rawText.trim();
  if (!cleaned) {
    return {
      rawText: "",
      tokenCount: 0,
      sentenceCount: 0,
      extractedSentences: [],
      craftScorecard: CINEVANE_CRAFTS.map((c) => ({
        craftId: c.id,
        craftName: c.name,
        stars: 0,
        mentionCount: 0,
        sentiment: "Unmentioned",
        evidenceSnippet: "No review prose submitted yet."
      })),
      overallDeconstructedScore: 0,
      dominantStrength: "None",
      primaryCritique: "None"
    };
  }

  // Stage 2: Preprocess into tokens and atomic clauses (split on sentences AND contrastive conjunctions)
  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const rawClauses = cleaned
    .split(/(?<=[.!?])\s+|\s+(?:but|however|though|although|yet|whereas|while)\s+/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);

  const generalPositiveWords = [
    "masterpiece", "brilliant", "stunning", "breathtaking", "unforgettable", "iconic",
    "superb", "excellent", "amazing", "incredible", "triumph", "perfect", "great",
    "sharp", "magnetic", "razor-sharp", "visceral", "immersive", "seamless", "luminous",
    "groundbreaking", "monumental", "extraordinary", "relentless", "soaring", "bone-rattling"
  ];
  const generalNegativeWords = [
    "rushed", "rushes", "drag", "drags", "dragging", "sluggish", "overlong", "bloated",
    "clunky", "muddy", "drowns", "drowned", "inaudible", "deafening", "weak", "flawed",
    "shallow", "predictable", "disjointed", "boring", "messy", "underwhelming", "wooden"
  ];

  const extractedSentences: LiveReviewAnalysisResult["extractedSentences"] = [];

  for (const clause of rawClauses) {
    const lower = clause.toLowerCase();
    for (const craft of CINEVANE_CRAFTS) {
      const matchedKeyword = craft.keywords.some((kw) => lower.includes(kw));
      if (!matchedKeyword) continue;

      let posHits = 0;
      let negHits = 0;

      for (const p of [...craft.positiveSignals, ...generalPositiveWords]) {
        if (lower.includes(p)) posHits += 1;
      }
      for (const n of [...craft.negativeSignals, ...generalNegativeWords]) {
        if (lower.includes(n)) negHits += 1;
      }

      let sentiment: "Positive" | "Neutral" | "Negative" = "Neutral";
      let computedStars = 3.8;
      let confidence = 0.84;

      if (posHits > negHits) {
        sentiment = "Positive";
        computedStars = Math.min(5.0, Number((4.6 + Math.min(0.4, posHits * 0.15)).toFixed(1)));
        confidence = Math.min(0.98, Number((0.88 + posHits * 0.03).toFixed(2)));
      } else if (negHits > posHits) {
        sentiment = "Negative";
        computedStars = Math.max(2.2, Number((3.4 - Math.min(1.0, negHits * 0.35)).toFixed(1)));
        confidence = Math.min(0.96, Number((0.86 + negHits * 0.03).toFixed(2)));
      } else {
        sentiment = "Positive";
        computedStars = 4.2;
        confidence = 0.82;
      }

      extractedSentences.push({
        sentence: clause,
        matchedCraftId: craft.id,
        matchedCraftName: craft.name,
        sentiment,
        confidence,
        computedStars
      });
    }
  }

  // Stage 4: Aggregate into 11-Craft Scorecard
  const craftScorecard = CINEVANE_CRAFTS.map((craft) => {
    const matches = extractedSentences.filter((m) => m.matchedCraftId === craft.id);
    if (matches.length === 0) {
      return {
        craftId: craft.id,
        craftName: craft.name,
        stars: 4.1,
        mentionCount: 0,
        sentiment: "Unmentioned" as const,
        evidenceSnippet: "Baseline ensemble prior (not explicitly cited in snippet)."
      };
    }

    const avgStars = Number(
      (matches.reduce((acc, m) => acc + m.computedStars, 0) / matches.length).toFixed(1)
    );
    const posCount = matches.filter((m) => m.sentiment === "Positive").length;
    const negCount = matches.filter((m) => m.sentiment === "Negative").length;
    const sentiment: "Positive" | "Neutral" | "Negative" =
      posCount >= negCount ? (posCount > 0 ? "Positive" : "Neutral") : "Negative";

    return {
      craftId: craft.id,
      craftName: craft.name,
      stars: avgStars,
      mentionCount: matches.length,
      sentiment,
      evidenceSnippet: matches[0].sentence
    };
  });

  const mentionedCrafts = craftScorecard.filter((c) => c.mentionCount > 0);
  const overallDeconstructedScore =
    mentionedCrafts.length > 0
      ? Number(
          (
            mentionedCrafts.reduce((sum, c) => sum + c.stars, 0) / mentionedCrafts.length
          ).toFixed(1)
        )
      : 4.2;

  const sortedMentioned = [...mentionedCrafts].sort((a, b) => b.stars - a.stars);
  const dominantStrength =
    sortedMentioned.length > 0
      ? `${sortedMentioned[0].craftName} (${sortedMentioned[0].stars.toFixed(1)} / 5.0)`
      : "General Ensemble Craft (4.2 / 5.0)";

  const lowestMentioned =
    sortedMentioned.length > 1 ? sortedMentioned[sortedMentioned.length - 1] : null;
  const primaryCritique =
    lowestMentioned && lowestMentioned.stars < 4.3
      ? `${lowestMentioned.craftName} (${lowestMentioned.stars.toFixed(1)} / 5.0)`
      : "No major craft deficits detected";

  return {
    rawText: cleaned,
    tokenCount: tokens.length,
    sentenceCount: rawClauses.length,
    extractedSentences,
    craftScorecard,
    overallDeconstructedScore,
    dominantStrength,
    primaryCritique
  };
}

/**
 * Filters the 10-film catalog by search query and/or minimum star score in a target craft.
 */
export function filterFilmsByCraftOrQuery(
  films: CinevaneFilm[],
  options: {
    query?: string;
    craftId?: CraftId | "all";
    minCraftStars?: number;
  }
): CinevaneFilm[] {
  const q = (options.query ?? "").trim().toLowerCase();
  const craftId = options.craftId ?? "all";
  const minStars = options.minCraftStars ?? 0;

  return films.filter((film) => {
    const matchesQuery =
      !q ||
      film.title.toLowerCase().includes(q) ||
      film.director.toLowerCase().includes(q) ||
      film.tagline.toLowerCase().includes(q) ||
      film.standoutCraft.label.toLowerCase().includes(q) ||
      film.contestedCraft.label.toLowerCase().includes(q);

    if (!matchesQuery) return false;

    if (craftId !== "all") {
      const entry = film.crafts.find((c) => c.craftId === craftId);
      if (!entry || entry.stars < minStars) return false;
    }

    return true;
  });
}

/**
 * Computes the craft spread (delta between highest and lowest craft score) for a film,
 * proving why a single aggregate score masks craft-specific excellence.
 */
export function getCraftContrastSummary(film: CinevaneFilm): {
  highestCraft: CraftScoreEntry;
  lowestCraft: CraftScoreEntry;
  spreadDelta: number;
} {
  const sorted = [...film.crafts].sort((a, b) => b.stars - a.stars);
  const highestCraft = sorted[0];
  const lowestCraft = sorted[sorted.length - 1];
  const spreadDelta = Number((highestCraft.stars - lowestCraft.stars).toFixed(1));
  return {
    highestCraft,
    lowestCraft,
    spreadDelta
  };
}
