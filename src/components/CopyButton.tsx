"use client";

export default function CopyButton({ content }: { content: string }) {
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(content);
          const btn = document.activeElement as HTMLElement;
          if (btn) {
            const original = btn.innerHTML;
            btn.innerHTML = "已复制 ✓";
            setTimeout(() => {
              btn.innerHTML = original;
            }, 2000);
          }
        } catch {
          // fallback
        }
      }}
      className="absolute right-3 top-3 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 print:hidden"
    >
      复制
    </button>
  );
}
