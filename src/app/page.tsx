"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/ui/Navigation";
import CommandPalette from "@/components/ui/CommandPalette";
import HeroScene from "@/components/sections/HeroScene";
import WorkbenchSection from "@/components/sections/WorkbenchSection";
import Projects from "@/components/sections/Projects";
import OpenSourceSection from "@/components/sections/OpenSourceSection";
import DevForgeSection from "@/components/sections/DevForgeSection";
import SkillsSection from "@/components/sections/SkillsSection";
import About from "@/components/sections/About";
import TimelineSection from "@/components/sections/TimelineSection";
import TerminalContact from "@/components/sections/TerminalContact";
import ContactSection from "@/components/sections/ContactSection";
import { soundFX } from "@/lib/sound";
import { PERSONAL_INFO } from "@/lib/data";
import { ArrowUp } from "lucide-react";

export default function Home() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isTerminalModalOpen, setIsTerminalModalOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const scrollToTop = () => {
    soundFX.playClick(800);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground relative">
      {/* Top Navigation */}
      <Navigation
        onOpenTerminal={() => setIsTerminalModalOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Command Palette Modal (Cmd+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenTerminal={() => setIsTerminalModalOpen(true)}
      />

      {/* Modal VikasOS Terminal */}
      {isTerminalModalOpen && (
        <TerminalContact
          isModal
          onClose={() => setIsTerminalModalOpen(false)}
        />
      )}

      <main>
        {/* 1. Hero Spread */}
        <HeroScene onOpenTerminal={() => setIsTerminalModalOpen(true)} />

        {/* 2. Featured Products */}
        <Projects />

        {/* 3. Developer Workbench */}
        <WorkbenchSection />

        {/* 4. Open Source Directory */}
        <OpenSourceSection />

        {/* 5. DevForge Leadership */}
        <DevForgeSection />

        {/* 6. Technical Index */}
        <SkillsSection />

        {/* 7. About */}
        <About />

        {/* 8. Trajectory & Milestones */}
        <TimelineSection />

        {/* 9. VikasOS Interactive Terminal */}
        <TerminalContact />

        {/* 10. Contact */}
        <ContactSection onOpenTerminal={() => setIsTerminalModalOpen(true)} />
      </main>

      {/* Editorial Footer */}
      <footer className="w-full border-t border-border bg-background-secondary py-10">
        <div className="editorial-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-foreground font-medium block">
              {PERSONAL_INFO.name} — 2026
            </span>
            <p className="text-xs text-foreground-secondary mt-1">
              {PERSONAL_INFO.institution} · {PERSONAL_INFO.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-foreground-secondary">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-4 decoration-border hover:decoration-foreground"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-4 decoration-border hover:decoration-foreground"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-foreground transition-colors underline underline-offset-4 decoration-border hover:decoration-foreground"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-foreground hover:opacity-70 transition-opacity"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
