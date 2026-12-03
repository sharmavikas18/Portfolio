"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="w-full min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6">
      <div className="p-8 sm:p-10 border border-border bg-surface max-w-md w-full rounded-[2px]">
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-muted block mb-3">
          Error 404
        </span>
        <h1 className="font-display text-2xl font-semibold tracking-tight mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-foreground-secondary mb-8 leading-relaxed">
          The requested route does not exist on this portfolio.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider hover:opacity-85 transition-opacity rounded-[2px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
