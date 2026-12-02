import { MAX_GUESSES } from "../constants";
import { MAIN, type Topic, dayOf, topicTitle } from "../topics";
import type { HistoryEntry } from "../types";

const WRONG = "🟥";
const RIGHT = "🟩";

/**
 * Spoiler-free share text, e.g. "Tweetdle #42 3/5\n🟥🟥🟩\n🔥 7\nhttps://…",
 * or "Tweetdle Basketball #4 ..." for a category daily.
 */
export function shareText(entry: HistoryEntry, streak: number, url: string, topic: Topic = MAIN): string {
  const used = Math.max(1, Math.min(entry.guessesUsed, MAX_GUESSES));
  const grid = entry.solved ? WRONG.repeat(used - 1) + RIGHT : WRONG.repeat(MAX_GUESSES);
  const lines = [
    `${topicTitle(topic)} #${dayOf(entry.puzzleNumber)} ${entry.solved ? used : "X"}/${MAX_GUESSES}`,
    grid,
  ];
  if (streak >= 2) lines.push(`🔥 ${streak}`);
  if (url) lines.push(url);
  return lines.join("\n");
}
