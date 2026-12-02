import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Game } from "@/components/Game";
import { TOPICS, topicBySlug } from "@/lib/topics";

type Params = { params: Promise<{ topic: string }> };

/** Only the categories in lib/topics.ts exist; every other path is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const topic = topicBySlug((await params).topic);
  if (!topic) return {};
  const description = `Who tweeted this? A daily ${topic.name} puzzle: five tweets, one author, five guesses. ${topic.blurb}`;
  return {
    title: topic.name,
    description,
    openGraph: { title: `Tweetdle ${topic.name}`, description },
    twitter: { title: `Tweetdle ${topic.name}`, description },
  };
}

export default async function TopicPage({ params }: Params) {
  const topic = topicBySlug((await params).topic);
  if (!topic) notFound();
  return <Game key={topic.slug} topic={topic} />;
}
