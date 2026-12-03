"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { soundFX } from "@/lib/sound";
import { SKILL_CATEGORIES } from "@/lib/data";

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeSkillHover, setActiveSkillHover] = useState<{
    name: string;
    context: string;
    level: string;
    projects: string[];
  } | null>(null);

  const categories = ["All", ...SKILL_CATEGORIES.map((c) => c.name)];

  const allSkills = SKILL_CATEGORIES.flatMap((c) =>
    c.skills.map((s) => ({ ...s, categoryName: c.name }))
  );

  const displayedSkills =
    selectedCategory === "All"
      ? allSkills
      : allSkills.filter((s) => s.categoryName === selectedCategory);

  return (
    <section id="skills" className="py-20 lg:py-28 bg-background text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">05 / Technical Index</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.02]">
              Tools &amp; Capabilities
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            No arbitrary percentages. Select or hover any technology in the index to inspect production context and project usage.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto py-6 border-b border-border" role="group" aria-label="Filter skills by category">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundFX.playClick(680);
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2 text-xs font-mono whitespace-nowrap border transition-colors rounded-[2px] ${
                  isActive
                    ? "bg-foreground text-background border-foreground font-semibold"
                    : "bg-surface text-foreground-secondary border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Live Context Inspector Bar */}
        <div className="my-6 p-4 sm:p-5 bg-surface border border-border min-h-[76px] flex items-center rounded-[2px]">
          {activeSkillHover ? (
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-base font-semibold text-foreground font-mono">
                    {activeSkillHover.name}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 border border-border bg-background-secondary text-foreground rounded-[2px]">
                    {activeSkillHover.level}
                  </span>
                </div>
                <p className="text-xs text-foreground-secondary font-mono">
                  {activeSkillHover.context}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <span className="text-[11px] font-mono text-foreground-muted uppercase mr-1">
                  Applied In:
                </span>
                {activeSkillHover.projects.map((p) => (
                  <span
                    key={p}
                    className="text-[11px] font-mono px-2 py-0.5 border border-border bg-background-secondary text-foreground rounded-[2px]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-xs font-mono text-foreground-muted">
              Hover, focus, or select any technology below to inspect its production application.
            </div>
          )}
        </div>

        {/* Structured Technical Index Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {displayedSkills.map((skill) => {
            const isSelected = activeSkillHover?.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => {
                  soundFX.playKeypress();
                  setActiveSkillHover(skill);
                }}
                onMouseEnter={() => {
                  soundFX.playKeypress();
                  setActiveSkillHover(skill);
                }}
                onFocus={() => setActiveSkillHover(skill)}
                className={`p-5 border-r border-b border-border text-left flex flex-col justify-between gap-4 transition-colors group ${
                  isSelected
                    ? "bg-foreground text-background"
                    : "bg-surface hover:bg-background-secondary text-foreground"
                }`}
              >
                <div className="w-full">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="font-mono text-sm sm:text-base font-semibold">
                      {skill.name}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase px-1.5 py-0.5 border rounded-[2px] shrink-0 ${
                        isSelected
                          ? "border-background/30 text-background"
                          : "border-border text-foreground-secondary bg-background-secondary"
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed line-clamp-2 ${
                      isSelected ? "opacity-85" : "text-foreground-secondary"
                    }`}
                  >
                    {skill.context}
                  </p>
                </div>

                <div
                  className={`w-full pt-3 border-t flex items-center justify-between text-[11px] font-mono ${
                    isSelected
                      ? "border-background/20 opacity-80"
                      : "border-border text-foreground-muted"
                  }`}
                >
                  <span>{skill.categoryName}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
