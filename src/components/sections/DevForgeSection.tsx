"use client";

import { Users, Trophy, GitPullRequest, Cpu } from "lucide-react";
import { DEVFORGE_INFO } from "@/lib/data";

export default function DevForgeSection() {
  const pillarsIcons = [GitPullRequest, Trophy, Cpu, Users];

  return (
    <section id="devforge" className="py-20 lg:py-28 bg-background-secondary text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">04 / Leadership &amp; Community</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.02]">
              Forging Engineers at DevForge
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            Vice President of the student-led open-source &amp; technology club at Newton School of Technology, Bangalore.
          </p>
        </div>

        {/* Editorial Feature Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 border-b border-border items-start">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.14em] px-2.5 py-1 border border-border bg-surface text-foreground rounded-[2px]">
              Executive Leadership / {DEVFORGE_INFO.role}
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-foreground">
              From Writing Toy Code to Shipping Production Software
            </h3>
            <p className="text-base text-foreground-secondary leading-relaxed max-w-2xl">
              {DEVFORGE_INFO.mission}
            </p>
            <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs text-foreground-secondary">
              <span className="px-3 py-1.5 border border-border bg-surface rounded-[2px]">
                Newton School of Technology
              </span>
              <span className="px-3 py-1.5 border border-border bg-surface rounded-[2px]">
                Open Source &amp; Hackathons
              </span>
              <span className="px-3 py-1.5 border border-border bg-surface rounded-[2px]">
                Peer Mentorship Drives
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 border border-border bg-surface rounded-[2px]">
            <div className="p-5 border-b border-r border-border">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-foreground block">
                Multi
              </span>
              <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                Hackathons Run
              </span>
            </div>
            <div className="p-5 border-b border-border">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-foreground block">
                100+
              </span>
              <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                Students Mentored
              </span>
            </div>
            <div className="p-5 border-r border-border">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-foreground block">
                Git
              </span>
              <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                Bootcamps Led
              </span>
            </div>
            <div className="p-5">
              <span className="font-display text-2xl sm:text-3xl font-semibold text-foreground block">
                1st
              </span>
              <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                PR Milestone
              </span>
            </div>
          </div>
        </div>

        {/* 4 Pillars Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-r border-b border-border divide-y sm:divide-y-0 sm:divide-x divide-border bg-surface">
          {DEVFORGE_INFO.pillars.map((pillar, idx) => {
            const Icon = pillarsIcons[idx % pillarsIcons.length];
            return (
              <div key={pillar.title} className="p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-foreground-muted">0{idx + 1}</span>
                    <Icon className="w-4 h-4 text-foreground-secondary" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-foreground-secondary leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-border text-[11px] font-mono text-foreground-muted uppercase tracking-wider">
                  DevForge Pillar
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
