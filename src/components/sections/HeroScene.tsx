"use client";

import { ArrowDown, Terminal, ArrowUpRight } from "lucide-react";
import { soundFX } from "@/lib/sound";
import { PERSONAL_INFO } from "@/lib/data";

interface HeroSceneProps {
  onOpenTerminal: () => void;
}

export default function HeroScene({ onOpenTerminal }: HeroSceneProps) {
  return (
    <section className="w-full pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-24 bg-background text-foreground">
      <div className="editorial-container">
        {/* Top Editorial Masthead Annotation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b border-border text-xs font-mono text-foreground-secondary">
          <div className="md:col-span-6 flex items-center gap-3">
            <span className="text-foreground font-medium">00</span>
            <span>{PERSONAL_INFO.title}</span>
          </div>
          <div className="md:col-span-6 md:text-right flex flex-wrap md:justify-end gap-x-6 gap-y-1">
            <span>{PERSONAL_INFO.institution}</span>
            <span className="text-foreground-muted">{PERSONAL_INFO.clubRole}</span>
          </div>
        </div>

        {/* Oversized Typographic Composition */}
        <div className="py-10 sm:py-14 lg:py-20">
          <h1 className="font-display font-semibold tracking-[-0.045em] leading-[0.88] text-[clamp(3.75rem,12vw,9.5rem)] text-foreground select-none">
            <span className="sr-only">Vikas Sharma — Software Developer — </span>
            <span className="block">Vikas</span>
            <span className="block sm:pl-[12%]">Sharma</span>
          </h1>
        </div>

        {/* Asymmetric Editorial Statement & Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 border-t border-border items-start">
          {/* Left Annotation Column */}
          <div className="lg:col-span-4 space-y-4 font-mono text-xs">
            <div>
              <span className="block uppercase tracking-[0.14em] text-foreground-muted mb-1">
                Status
              </span>
              <span className="text-foreground">{PERSONAL_INFO.currentRole}</span>
            </div>
            <div>
              <span className="block uppercase tracking-[0.14em] text-foreground-muted mb-1">
                Availability
              </span>
              <span className="text-foreground-secondary leading-relaxed block max-w-xs">
                {PERSONAL_INFO.availability}
              </span>
            </div>
          </div>

          {/* Right Statement & Action Column */}
          <div className="lg:col-span-8 space-y-8">
            <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-[1.38] tracking-[-0.015em] text-foreground max-w-3xl">
              I design and engineer intelligent real-world goal engines, distributed full-stack systems, and open-source software—currently serving as Vice President at DevForge.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                onClick={() => soundFX.playClick(800)}
                className="px-6 py-3 bg-foreground text-background font-mono text-xs uppercase tracking-[0.1em] inline-flex items-center gap-2.5 hover:opacity-85 transition-opacity rounded-[2px]"
              >
                <span>Explore Works</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick(650);
                  onOpenTerminal();
                }}
                className="px-6 py-3 border border-border bg-surface hover:border-foreground text-foreground font-mono text-xs uppercase tracking-[0.1em] inline-flex items-center gap-2.5 transition-colors rounded-[2px]"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Launch VikasOS</span>
              </button>

              <a
                href="#open-source"
                onClick={() => soundFX.playClick(700)}
                className="px-3 py-3 font-mono text-xs uppercase tracking-[0.1em] text-foreground-secondary hover:text-foreground inline-flex items-center gap-1.5 underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                <span>Open Source</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Verified Highlights Ledger */}
        <div className="mt-14 pt-6 border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
              Hackathon
            </span>
            <span className="block text-sm font-medium text-foreground mt-1.5">
              {PERSONAL_INFO.stats.hackathonWins}
            </span>
          </div>

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
              Open Source
            </span>
            <span className="block text-sm font-medium text-foreground mt-1.5">
              FOSSASIA &amp; Apache
            </span>
          </div>

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
              Leadership
            </span>
            <span className="block text-sm font-medium text-foreground mt-1.5">
              VP, DevForge NST
            </span>
          </div>

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
              Location
            </span>
            <span className="block text-sm font-medium text-foreground mt-1.5">
              {PERSONAL_INFO.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
