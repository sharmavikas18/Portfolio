"use client";

import { TIMELINE_MILESTONES } from "@/lib/data";

export default function TimelineSection() {
  return (
    <section className="py-20 lg:py-28 bg-background text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">07 / Trajectory</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.02]">
              Milestones &amp; Impact
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            Verified milestones across competitive hackathons, academic rigor, student leadership, and upstream software.
          </p>
        </div>

        {/* Chronological Editorial Ledger */}
        <div className="divide-y divide-border border-b border-border">
          {TIMELINE_MILESTONES.map((item) => (
            <div
              key={item.title}
              className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-start gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                  {item.year}
                </span>
                {item.badge && (
                  <span className="text-[11px] font-mono px-2 py-0.5 border border-border bg-background-secondary text-foreground-secondary rounded-[2px]">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-foreground-secondary">
                  {item.role} · {item.organization}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm text-foreground-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
