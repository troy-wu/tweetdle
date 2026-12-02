import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archive } from "@/components/Archive";
import { TOPICS, topicBySlug } from "@/lib/topics";

type Params = { params: Promise<{ topic: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const topic = topicBySlug((await params).topic);
  return topic ? { title: `${topic.name} archive` } : {};
}

export default async function TopicArchivePage({ params }: Params) {
  const topic = topicBySlug((await params).topic);
  if (!topic) notFound();
  return <Archive topic={topic} />;
}
