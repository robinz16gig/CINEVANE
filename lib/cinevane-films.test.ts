import test from "node:test";
import assert from "node:assert/strict";
import {
  CINEVANE_CRAFTS,
  NLP_PIPELINE_STAGES,
  CINEVANE_FILMS,
  analyzeReviewText,
  filterFilmsByCraftOrQuery,
  getCraftContrastSummary
} from "./cinevane-films.ts";

test("defines all 11 cinema crafts with complete metadata", () => {
  assert.equal(CINEVANE_CRAFTS.length, 11);
  const craftNames = CINEVANE_CRAFTS.map((c) => c.name);
  assert.deepEqual(craftNames, [
    "Story & Screenplay",
    "Direction",
    "Acting",
    "Cinematography",
    "Sound Design",
    "Editing",
    "Production Design",
    "Music",
    "Costume Design",
    "Makeup & Hair",
    "Visual Effects"
  ]);
});

test("defines the 4-stage NLP pipeline in order", () => {
  assert.equal(NLP_PIPELINE_STAGES.length, 4);
  assert.deepEqual(
    NLP_PIPELINE_STAGES.map((s) => s.name),
    ["Collect", "Preprocess", "Classify", "Analyze"]
  );
});

test("contains 10 complete film scorecards with all 11 crafts and valid sentiment distributions", () => {
  assert.equal(CINEVANE_FILMS.length, 10);
  for (const film of CINEVANE_FILMS) {
    assert.equal(
      film.crafts.length,
      11,
      `Film ${film.title} must have 11 craft ratings`
    );
    assert.ok(film.posterUrl.startsWith("data:image/svg+xml;charset=utf-8,"));
    for (const craft of film.crafts) {
      assert.ok(
        craft.stars >= 1.0 && craft.stars <= 5.0,
        `${film.title} - ${craft.craftName} stars out of range`
      );
      const totalSentiment =
        craft.sentiment.pos + craft.sentiment.neu + craft.sentiment.neg;
      assert.equal(
        totalSentiment,
        100,
        `${film.title} - ${craft.craftName} sentiment percentages must sum to 100`
      );
      assert.ok(craft.verbatimQuote.length > 20);
    }
  }
});

test("analyzeReviewText separates positive craft praise from negative craft critique", () => {
  const sample =
    "Greig Fraser's breathtaking cinematography and bone-rattling sound design are a masterpiece, but the rushed screenplay drags in the final act.";
  const result = analyzeReviewText(sample);

  assert.ok(result.tokenCount > 10);
  assert.ok(result.extractedSentences.length >= 2);

  const cinematographyScore = result.craftScorecard.find(
    (c) => c.craftId === "cinematography"
  );
  const screenplayScore = result.craftScorecard.find(
    (c) => c.craftId === "story-screenplay"
  );

  assert.ok(cinematographyScore);
  assert.ok(screenplayScore);
  assert.equal(cinematographyScore.sentiment, "Positive");
  assert.equal(screenplayScore.sentiment, "Negative");
  assert.ok(cinematographyScore.stars > screenplayScore.stars);
});

test("filterFilmsByCraftOrQuery filters by title and craft star threshold", () => {
  const duneMatches = filterFilmsByCraftOrQuery(CINEVANE_FILMS, {
    query: "Dune"
  });
  assert.equal(duneMatches.length, 1);
  assert.equal(duneMatches[0].id, "dune-part-two");

  const fiveStarSound = filterFilmsByCraftOrQuery(CINEVANE_FILMS, {
    craftId: "sound-design",
    minCraftStars: 5.0
  });
  assert.ok(fiveStarSound.length >= 3);
});

test("getCraftContrastSummary calculates positive spread between standout and contested crafts", () => {
  const dune = CINEVANE_FILMS[0];
  const summary = getCraftContrastSummary(dune);
  assert.equal(summary.highestCraft.stars, 5.0);
  assert.equal(summary.lowestCraft.stars, 4.0);
  assert.equal(summary.spreadDelta, 1.0);
});
