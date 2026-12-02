/**
 * Categories ("topics") and difficulty. Shared by the browser and the server.
 *
 * Every puzzle has one global number, and the number says what it is:
 *
 *   1 - 99,999            the main daily puzzle (No. 1 is played on LAUNCH_DATE)
 *   100,001 - 199,999     unlimited-only puzzles, never a daily
 *   slot * 100,000 + n    day n of a category's own daily (slot 2, 3, ...)
 *
 * So stats, results, leaderboards and storage keep working on a single number,
 * and a category's puzzles never collide with the main daily or each other.
 */
import { LAUNCH_DATE, PRACTICE_BASE, isPracticeNumber } from "./constants";

export { isPracticeNumber };

export const BLOCK = PRACTICE_BASE;

export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];
export const isDifficulty = (x: unknown): x is Difficulty => DIFFICULTIES.includes(x as Difficulty);
export const DIFFICULTY_LABEL: Record<Difficulty, string> = { easy: "Easy", medium: "Medium", hard: "Hard" };

export interface Topic {
  /** URL path segment: tweetdle.com/<slug>. Empty for the main daily. */
  slug: string;
  /** Shown in headings and the share line. */
  name: string;
  /** Number block: puzzles are slot * BLOCK + day. Never change it once launched. */
  slot: number;
  /** Day 1 of this category's daily (local date, YYYY-MM-DD). */
  launchDate: string;
  /** One line for the home page and link previews. */
  blurb: string;
}

/** The main Tweetdle daily. */
export const MAIN: Topic = {
  slug: "",
  name: "Tweetdle",
  slot: 0,
  launchDate: LAUNCH_DATE,
  blurb: "Five tweets. One author. Five guesses. A new one every day.",
};

/**
 * Day 1 of every category daily. Set NEXT_PUBLIC_TOPICS_LAUNCH_DATE (YYYY-MM-DD)
 * in Vercel to move them all without a code change.
 */
const TOPICS_LAUNCH = process.env.NEXT_PUBLIC_TOPICS_LAUNCH_DATE || "2026-12-01";

/**
 * The category dailies. To add one: pick an unused slot (2+), add its
 * puzzles to content/private/puzzles.json numbered slot * 100000 + 1, 2, ...
 * and set the day it starts.
 */
export const TOPICS: readonly Topic[] = [
  { slug: "tech-ai", name: "Tech & AI", slot: 2, launchDate: TOPICS_LAUNCH, blurb: "Founders, CEOs and AI researchers." },
  { slug: "basketball", name: "Basketball", slot: 3, launchDate: TOPICS_LAUNCH, blurb: "Players, legends and coaches." },
  { slug: "league", name: "League of Legends", slot: 4, launchDate: TOPICS_LAUNCH, blurb: "Pros, streamers and casters." },
  { slug: "rappers", name: "Rappers", slot: 5, launchDate: TOPICS_LAUNCH, blurb: "Hip-hop's biggest names." },
];

export const topicBySlug = (slug: string): Topic | null => TOPICS.find((t) => t.slug === slug) ?? null;

const slotOf = (n: number) => Math.floor(n / BLOCK);

/** The daily a puzzle number belongs to, or null for unlimited-only puzzles and unknown blocks. */
export function topicOf(n: number): Topic | null {
  const slot = slotOf(n);
  if (slot === 0) return MAIN;
  return TOPICS.find((t) => t.slot === slot) ?? null;
}

/** Global number of a topic's day n. */
export const globalNumber = (topic: Topic, day: number) => topic.slot * BLOCK + day;
/** Day within its own daily (the "No." players see). */
export const dayOf = (n: number) => n % BLOCK;

/** Href of a topic's daily, archive or archived day. */
export function topicHref(topic: Topic, page: "play" | "archive" | number = "play"): string {
  const base = topic.slug ? `/${topic.slug}` : "";
  if (page === "play") return topic.slug ? base : "/play";
  if (page === "archive") return `${base}/archive`;
  return `${base}/archive/${page}`;
}

/** "Tweetdle", "Tweetdle Basketball". */
export const topicTitle = (topic: Topic) => (topic.slot === 0 ? "Tweetdle" : `Tweetdle ${topic.name}`);
