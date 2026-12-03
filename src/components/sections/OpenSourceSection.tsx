"use client";

import { useState } from "react";
import { GitMerge, Globe, ExternalLink } from "lucide-react";
import { soundFX } from "@/lib/sound";
import { OSS_CONTRIBUTIONS } from "@/lib/data";

export default function OpenSourceSection() {
  const [filter, setFilter] = useState("all");

  const orgFilters = [
    { id: "all", label: "All Upstream" },
    { id: "fossasia", label: "FOSSASIA" },
    { id: "apache", label: "Apache" },
    { id: "freecodecamp", label: "freeCodeCamp" },
  ];

  const filteredContributions = OSS_CONTRIBUTIONS.filter(
    (c) => filter === "all" || c.orgSlug === filter
  );

  return (
    <section id="open-source" className="py-20 lg:py-28 bg-background text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">03 / Upstream Directory</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.02]">
              Open Source Contributions
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            Code running in production projects used worldwide. Active contributor across FOSSASIA, Apache Software Foundation, and developer education.
          </p>
        </div>

        {/* Philosophy & Verified Totals Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-b border-border items-center">
          <div className="lg:col-span-8">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground mb-2">
              Engineering Tempered by Upstream Scrutiny
            </h3>
            <p className="text-sm text-foreground-secondary leading-relaxed max-w-2xl">
              Open source is where software is tested by real peer review, distributed collaboration, and maintainer standards. Every merged pull request reflects disciplined engineering in shared codebases.
            </p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 border border-border divide-x divide-border bg-surface rounded-[2px]">
            <div className="p-4">
              <span className="font-display text-2xl font-semibold text-foreground block">4+</span>
              <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                Major Orgs
              </span>
            </div>
            <div className="p-4">
              <span className="font-display text-2xl font-semibold text-foreground block">100%</span>
              <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                Upstream PRs
              </span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 py-6 border-b border-border" role="group" aria-label="Filter contributions by organization">
          {orgFilters.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundFX.playClick(700);
                  setFilter(tab.id);
                }}
                className={`px-4 py-2 text-xs font-mono border transition-colors rounded-[2px] ${
                  isActive
                    ? "bg-foreground text-background border-foreground font-semibold"
                    : "bg-surface text-foreground-secondary border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Repository Directory Rows */}
        <div className="divide-y divide-border border-b border-border">
          {filteredContributions.map((contrib) => (
            <article
              key={contrib.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-background-secondary/50 transition-colors px-2 -mx-2"
            >
              {/* Col 1-3: Org, Repo & Type */}
              <div className="lg:col-span-3 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-foreground-muted">
                    {contrib.organization}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 border border-border bg-surface text-foreground rounded-[2px]">
                    <GitMerge className="w-3 h-3" />
                    <span>{contrib.type}</span>
                  </span>
                </div>
                <h4 className="font-display text-xl font-semibold text-foreground">
                  {contrib.repository}
                </h4>
              </div>

              {/* Col 4-8: Description & Upstream Impact */}
              <div className="lg:col-span-5 space-y-3">
                <p className="text-sm text-foreground-secondary leading-relaxed">
                  {contrib.description}
                </p>
                <div className="text-xs font-mono text-foreground border-l-2 border-foreground pl-3 py-0.5">
                  <span className="text-foreground-muted uppercase tracking-wider block text-[10px] mb-0.5">
                    Upstream Impact
                  </span>
                  {contrib.impact}
                </div>
              </div>

              {/* Col 9-10: Tags */}
              <div className="lg:col-span-2 flex flex-wrap gap-1.5">
                {contrib.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 border border-border bg-background-secondary text-[11px] font-mono text-foreground-secondary rounded-[2px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Col 11-12: Actions */}
              <div className="lg:col-span-2 flex lg:flex-col items-start lg:items-end justify-start gap-3">
                <a
                  href={contrib.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick(750)}
                  className="text-xs font-mono text-foreground font-medium inline-flex items-center gap-1.5 underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
                >
                  <span>View PRs</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={contrib.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFX.playClick(650)}
                  className="text-xs font-mono text-foreground-secondary hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Repository</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
