/**
 * Server-side puzzle calendar. Deliberately independent of lib/game.
 */
import { LAUNCH_DATE } from "@/lib/constants";
import { dayOf, isPracticeNumber, topicOf } from "@/lib/topics";

const DAY_MS = 86_400_000;
/** UTC+14 (Line Islands) is the first place on Earth to reach any calendar date. */
const EARLIEST_ZONE_OFFSET_MS = 14 * 3_600_000;

/**
 * The highest puzzle number anyone on Earth can legitimately be playing right
 * now: the puzzle for the current calendar date in UTC+14, where LAUNCH_DATE is
 * puzzle 1. Can be 0 or negative before launch.
 */
export function maxValidPuzzleNumber(nowMs: number = Date.now(), launchDate: string = LAUNCH_DATE): number {
  const shifted = new Date(nowMs + EARLIEST_ZONE_OFFSET_MS);
  const today = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate());
  const [y, m, d] = launchDate.split("-").map(Number);
  const launch = Date.UTC(y, m - 1, d);
  return Math.floor((today - launch) / DAY_MS) + 1;
}

/** Parses a route/query value as a puzzle number. Returns null unless it is a plain integer >= 1. */
export function parsePuzzleNumber(raw: string | null | undefined): number | null {
  if (!raw || !/^\d{1,6}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 1 ? n : null;
}

/**
 * True when puzzle n is a day of a daily (the main one or a category's) that
 * someone on Earth can already be playing. False for unlimited-only puzzles,
 * unknown number blocks and days that have not started anywhere yet.
 */
export function isDailyOpen(n: number, nowMs: number = Date.now()): boolean {
  if (isPracticeNumber(n)) return false;
  const topic = topicOf(n);
  if (!topic) return false;
  const day = dayOf(n);
  return day >= 1 && day <= maxValidPuzzleNumber(nowMs, topic.launchDate);
}

/** Stats and leaderboards exist for open days and for unlimited-only puzzles. */
export const hasPublicStats = (n: number, nowMs: number = Date.now()) => isPracticeNumber(n) || isDailyOpen(n, nowMs);
