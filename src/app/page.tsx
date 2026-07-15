"use client";

import { useState, useMemo, useEffect } from "react";
import { prompts, models, categories } from "@/data/prompts";
import PromptCard from "@/components/PromptCard";
import FilterBar from "@/components/FilterBar";

export default function HomePage() {
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [initialized, setInitialized] = useState(false);

  // Read URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearchQuery(params.get("q") || "");
    setSelectedModel(params.get("model") || "");
    setSelectedCategory(params.get("cat") || "");
    setInitialized(true);
  }, []);

  // Keep URL in sync
  useEffect(() => {
    if (!initialized) return;
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (selectedModel) params.set("model", selectedModel);
    if (selectedCategory) params.set("cat", selectedCategory);
    const newUrl = params.toString() ? `?${params.toString()}` : "/";
    window.history.replaceState({}, "", newUrl);
  }, [searchQuery, selectedModel, selectedCategory, initialized]);

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      if (selectedModel && p.model !== selectedModel) return false;
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.model.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedModel, selectedCategory, searchQuery]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
          AI 提示词库
        </h1>
        <p className="mt-2 text-base text-zinc-500 dark:text-zinc-400">
          发现、收藏和使用 AI 提示词
        </p>
      </header>

      {/* Search & Filters */}
      <FilterBar
        models={models}
        categories={categories}
        selectedModel={selectedModel}
        selectedCategory={selectedCategory}
        onModelChange={setSelectedModel}
        onCategoryChange={setSelectedCategory}
      />

      {/* Results */}
      <div className="mt-6">
        <p className="mb-4 text-sm text-zinc-400 dark:text-zinc-500">
          共 {filtered.length} 个提示词
        </p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-400 dark:text-zinc-500">
            <svg className="mb-4 h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
            </svg>
            <p className="text-lg font-medium">没有找到匹配的提示词</p>
            <p className="mt-1 text-sm">试试调整筛选条件</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
