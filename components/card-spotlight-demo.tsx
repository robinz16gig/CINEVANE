import { CardSpotlight } from "@/components/ui/card-spotlight";

export const CINEVANE_PROBLEMS = [
  {
    index: "01",
    title: "Compressed into One Score",
    metric: "1 Number Masks 11 Crafts",
    description:
      "A 72% aggregate rating hides whether a film achieved 5.0 / 5.0 cinematography and sound design while stumbling in third-act screenplay structure.",
    solution: "Deconstructs single summary scores into 11 independent craft ratings."
  },
  {
    index: "02",
    title: "No Craft Separation",
    metric: "Mixed Aspect Polarity",
    description:
      "Standard star ratings force viewers to average out conflicting reactions—penalizing brilliant editing or costume work because of a divisive ending.",
    solution: "Isolates sentiment polarity per craft across every sentence."
  },
  {
    index: "03",
    title: "Manual Evaluation Is Costly",
    metric: "10,000+ Prose Reviews / Film",
    description:
      "Reading hundreds of long-form critic and audience reviews to discover if the score, acting, or pacing worked takes hours of manual synthesis.",
    solution: "Automated 4-stage NLP pipeline processes thousands of reviews in seconds."
  },
  {
    index: "04",
    title: "Rich Language, Poor Structure",
    metric: "Unstructured Critic Prose",
    description:
      "Reviewers write nuanced paragraphs praising lens choices, sound mixes, and performances, yet platforms discard that nuance into a thumbs-up or thumbs-down.",
    solution: "Links every 1–5 star craft score directly to verbatim reviewer citations."
  }
];

export default function CardSpotlightDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto">
      {CINEVANE_PROBLEMS.map((problem) => (
        <CardSpotlight key={problem.index} className="h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-white/50 mb-3">
              <span>Problem {problem.index}</span>
              <span className="text-amber-300/90">{problem.metric}</span>
            </div>
            <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
              {problem.title}
            </h3>
            <p className="text-white/65 text-sm leading-relaxed mt-3">
              {problem.description}
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/80">
            <span className="text-amber-300 font-medium">Cinevane Signal: </span>
            {problem.solution}
          </div>
        </CardSpotlight>
      ))}
    </div>
  );
}
