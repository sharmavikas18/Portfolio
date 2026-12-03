"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Runtime Boundary caught:", error);
  }, [error]);

  return (
    <main className="w-full min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6">
      <div className="p-8 sm:p-10 border border-border bg-surface max-w-md w-full rounded-[2px]">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-muted block mb-3">
          Error 500
        </span>
        <h1 className="font-display text-2xl font-semibold tracking-tight mb-2">
          Subsystem Interrupted
        </h1>
        <p className="text-sm text-foreground-secondary mb-8 leading-relaxed">
          An unexpected runtime error occurred. Re-initialize below to restore the view.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider hover:opacity-85 transition-opacity rounded-[2px]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Re-initialize</span>
        </button>
      </div>
    </main>
  );
}
