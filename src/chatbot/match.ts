import type { BotConfig } from "./types";

/** Finds the step that best fits a typed question, or the fallback step. */
export function findStep(config: BotConfig, question: string): string {
  // A phone number means "call me"
  if (question.replace(/[\s()+.-]/g, "").match(/\d{10,}/)) return config.callback;

  const text = ` ${question.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim()} `;
  let best = config.fallback;
  let bestScore = 0;
  for (const { words, step } of config.topics) {
    const score = words.reduce((sum, w) => {
      const found = w.endsWith("*") ? text.includes(` ${w.slice(0, -1)}`) : text.includes(` ${w} `);
      return found ? sum + w.length : sum;
    }, 0);
    if (score > bestScore) [best, bestScore] = [step, score];
  }
  return best;
}
