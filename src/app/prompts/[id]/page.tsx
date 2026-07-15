import { notFound } from "next/navigation";
import Link from "next/link";
import { prompts } from "@/data/prompts";
import CopyButton from "@/components/CopyButton";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return prompts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const prompt = prompts.find((p) => p.id === id);
  if (!prompt) return { title: "未找到" };
  return {
    title: `${prompt.title} - AI 提示词库`,
    description: prompt.description,
  };
}

export default async function PromptDetailPage({ params }: Props) {
  const { id } = await params;
  const prompt = prompts.find((p) => p.id === id);
  if (!prompt) notFound();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回列表
        </Link>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-0.5 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            {prompt.model}
          </span>
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-sm font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            {prompt.category}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 sm:text-3xl">
          {prompt.title}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
          {prompt.description}
        </p>

        {/* Tags */}
        {prompt.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Screenshot */}
      {prompt.screenshot && (
        <div className="mb-8 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
          <img
            src={prompt.screenshot}
            alt={`${prompt.title} 预览`}
            className="w-full"
          />
        </div>
      )}

      {/* Full Prompt Content */}
      <div className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          提示词内容
        </h2>
        <div className="relative">
          <CopyButton content={prompt.content} />
          <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
            <code>{prompt.content}</code>
          </pre>
        </div>
      </div>

      {/* Back link */}
      <div className="border-t border-zinc-200 pt-6 dark:border-zinc-700">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          查看更多提示词
        </Link>
      </div>
    </div>
  );
}
