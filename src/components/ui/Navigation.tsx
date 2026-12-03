"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { soundFX } from "@/lib/sound";
import { Terminal, Volume2, VolumeX, Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

interface NavigationProps {
  onOpenTerminal: () => void;
  onOpenCommandPalette: () => void;
}

export default function Navigation({ onOpenTerminal, onOpenCommandPalette }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    soundFX.enabled = newState;
    if (newState) {
      soundFX.playSuccess();
    }
  };

  const toggleTheme = () => {
    soundFX.playClick(640);
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const navLinks = [
    { label: "Works", href: "#projects" },
    { label: "Workbench", href: "#workbench" },
    { label: "Open Source", href: "#open-source" },
    { label: "DevForge", href: "#devforge" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "VikasOS", href: "#terminal" },
    { label: "Contact", href: "#contact" },
  ];

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-colors duration-200 border-b border-border ${
        scrolled ? "bg-background" : "bg-background"
      }`}
    >
      <div className="editorial-container h-16 flex items-center justify-between gap-4">
        {/* Typographic Wordmark */}
        <a
          href="#"
          onClick={() => soundFX.playClick(800)}
          className="flex items-baseline gap-3 text-foreground shrink-0 group"
        >
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight">
            {PERSONAL_INFO.name}
          </span>
          <span className="hidden xl:inline font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
            BLR / IN
          </span>
        </a>

        {/* Desktop Text Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                soundFX.playClick(680);
                setMobileMenuOpen(false);
              }}
              className="text-xs font-mono tracking-wide text-foreground-secondary hover:text-foreground transition-colors py-1 border-b border-transparent hover:border-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted ? (isDark ? "Light — switch to light mode" : "Dark — switch to dark mode") : "Theme — toggle color theme"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="h-8 px-2.5 border border-border bg-surface hover:bg-background-secondary text-foreground text-xs font-mono flex items-center gap-1.5 transition-colors rounded-[2px]"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{mounted ? (isDark ? "Light" : "Dark") : "Theme"}</span>
          </button>

          {/* Audio Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "FX On — mute sound effects" : "FX Off — enable sound effects"}
            title={soundEnabled ? "Mute sound effects" : "Enable tactile sound FX"}
            className={`h-8 px-2.5 border text-xs font-mono flex items-center gap-1.5 transition-colors rounded-[2px] ${
              soundEnabled
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-surface hover:bg-background-secondary text-foreground-secondary hover:text-foreground"
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline uppercase tracking-wider text-[11px]">
              {soundEnabled ? "FX On" : "FX Off"}
            </span>
          </button>

          {/* Terminal Modal Trigger */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick(720);
              onOpenTerminal();
            }}
            className="h-8 px-2.5 border border-border bg-surface hover:bg-background-secondary text-foreground text-xs font-mono flex items-center gap-1.5 transition-colors rounded-[2px]"
            title="Open VikasOS Terminal"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CLI</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick(600);
              onOpenCommandPalette();
            }}
            className="h-8 px-2.5 border border-border bg-surface hover:bg-background-secondary text-foreground text-xs font-mono flex items-center gap-1 transition-colors rounded-[2px]"
            title="Command Palette (Cmd+K)"
            aria-label="⌘K — Open Command Palette"
          >
            <kbd className="text-[11px] font-mono">⌘K</kbd>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden h-8 w-8 border border-border bg-surface hover:bg-background-secondary text-foreground flex items-center justify-center transition-colors rounded-[2px]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav aria-label="Mobile" className="editorial-container py-5 flex flex-col divide-y divide-border">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => {
                  soundFX.playClick(680);
                  setMobileMenuOpen(false);
                }}
                className="py-3 flex items-center justify-between text-sm font-mono text-foreground hover:text-foreground-secondary transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="text-[11px] text-foreground-muted">0{idx + 1}</span>
                  <span>{link.label}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-foreground-muted" />
              </a>
            ))}

            <div className="pt-4 mt-2 flex items-center gap-6 text-xs font-mono text-foreground-secondary">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground underline underline-offset-4"
              >
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hover:text-foreground underline underline-offset-4"
              >
                Email
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
