import type { Metadata } from "next";
import Link from "next/link";
import { Game } from "@/components/Game";
import { DIFFICULTIES, DIFFICULTY_LABEL, isDifficulty, topicBySlug } from "@/lib/topics";

export const metadata: Metadata = { title: "Unlimited" };

type Search = { searchParams: Promise<{ c?: string; d?: string }> };

/** /unlimited?c=<category>&d=<easy|medium|hard>: both optional. */
export default async function UnlimitedPage({ searchParams }: Search) {
  const { c, d } = await searchParams;
  const topic = c ? topicBySlug(c) : null;
  const difficulty = isDifficulty(d) ? d : null;
  const href = (level: string | null) => {
    const q = new URLSearchParams();
    if (topic) q.set("c", topic.slug);
    if (level) q.set("d", level);
    const s = q.toString();
    return s ? `/unlimited?${s}` : "/unlimited";
  };
  const options = [null, ...DIFFICULTIES];

  return (
    <div className="flex flex-1 flex-col gap-4">
      {/* The game's own label below names the category, so this row is just the choice. */}
      <nav aria-label="Difficulty" className="flex items-baseline justify-end gap-3 text-sm">
        <span className="flex gap-3">
          {options.map((level) => {
            const active = level === difficulty;
            return (
              <Link
                key={level ?? "any"}
                href={href(level)}
                aria-current={active ? "page" : undefined}
                className={active ? "font-semibold text-ink underline underline-offset-4" : "text-muted hover:text-ink"}
              >
                {level ? DIFFICULTY_LABEL[level] : "Any"}
              </Link>
            );
          })}
        </span>
      </nav>
      <Game key={`${topic?.slug ?? ""}-${difficulty ?? ""}`} mode="unlimited" filter={{ topic, difficulty }} />
    </div>
  );
}
