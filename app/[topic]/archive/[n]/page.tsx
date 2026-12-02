import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Game } from "@/components/Game";
import { parsePuzzleNumber } from "@/lib/server/clock";
import { BLOCK, topicBySlug } from "@/lib/topics";

type Params = { params: Promise<{ topic: string; n: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const topic = topicBySlug((await params).topic);
  return topic ? { title: `${topic.name} archive` } : {};
}

export default async function TopicArchivePuzzlePage({ params }: Params) {
  const { topic: slug, n: raw } = await params;
  const topic = topicBySlug(slug);
  const day = parsePuzzleNumber(raw);
  if (!topic || day === null || day >= BLOCK) notFound();
  // The key remounts the game when moving between puzzles.
  return <Game key={`${topic.slug}-${day}`} mode="archive" topic={topic} archiveNumber={day} />;
}
