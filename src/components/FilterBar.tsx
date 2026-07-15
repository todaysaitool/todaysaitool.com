"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  models: string[];
  categories: string[];
  selectedModel: string;
  selectedCategory: string;
  onModelChange: (model: string) => void;
  onCategoryChange: (category: string) => void;
}

export default function FilterBar({
  models,
  categories,
  selectedModel,
  selectedCategory,
  onModelChange,
  onCategoryChange,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Emit search to parent via URL or we handle it differently
  // Actually we'll pass the search query to the parent
  const [localSearch, setLocalSearch] = useState("");

  useEffect(() => {
    // Sync initial state from URL if needed
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") || "";
    setLocalSearch(q);
    setSearchQuery(q);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (searchQuery) {
      params.set("q", searchQuery);
    } else {
      params.delete("q");
    }
    if (selectedModel) {
      params.set("model", selectedModel);
    } else {
      params.delete("model");
    }
    if (selectedCategory) {
      params.set("cat", selectedCategory);
    } else {
      params.delete("cat");
    }
    const newUrl = params.toString() ? `?${params.toString()}` : "/";
    window.history.replaceState({}, "", newUrl);
  }, [searchQuery, selectedModel, selectedCategory]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setLocalSearch(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        setSearchQuery(value);
      }, 300);
    },
    []
  );

  // Clear all filters
  const clearFilters = () => {
    setLocalSearch("");
    setSearchQuery("");
    onModelChange("");
    onCategoryChange("");
  };

  const hasFilters = searchQuery || selectedModel || selectedCategory;

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          type="text"
          placeholder="搜索提示词..."
          value={localSearch}
          onChange={handleSearchChange}
          className="w-full rounded-xl border border-zinc-200 bg-white py-3 pl-10 pr-4 text-sm placeholder-zinc-400 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-zinc-700 dark:bg-zinc-900 dark:placeholder-zinc-500 dark:focus:border-blue-500 dark:focus:ring-blue-900/30"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Model filter */}
        <select
          value={selectedModel}
          onChange={(e) => onModelChange(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-blue-500 dark:focus:ring-blue-900/30"
        >
          <option value="">所有模型</option>
          {models.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        {/* Category filter */}
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:focus:border-blue-500 dark:focus:ring-blue-900/30"
        >
          <option value="">所有类型</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Clear */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
          >
            清除筛选
          </button>
        )}
      </div>
    </div>
  );
}
