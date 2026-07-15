import Link from "next/link";
import type { Prompt } from "@/data/prompts";

interface Props {
  prompt: Prompt;
}

export default function PromptCard({ prompt }: Props) {
  return (
    <Link
      href={`/prompts/${prompt.id}`}
      className="group flex flex-col rounded-xl border border-zinc-200 bg-white transition-all hover:shadow-lg hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Screenshot */}
      <div className="relative aspect-video overflow-hidden rounded-t-xl bg-zinc-100 dark:bg-zinc-800">
        {prompt.screenshot ? (
          <img
            src={prompt.screenshot}
            alt={prompt.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            {prompt.model}
          </span>
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {prompt.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold leading-tight text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
          {prompt.title}
        </h3>

        {/* Description */}
        <p className="line-clamp-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {prompt.description}
        </p>

        {/* Tags */}
        {prompt.tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1 pt-2">
            {prompt.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
            {prompt.tags.length > 3 && (
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                +{prompt.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
