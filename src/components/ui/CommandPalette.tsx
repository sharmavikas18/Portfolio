"use client";

import { useState, useEffect } from "react";
import { Search, FolderGit2, Terminal, User, Code2, Users, Mail, ExternalLink, Layers, X } from "lucide-react";
import { soundFX } from "@/lib/sound";
import { PERSONAL_INFO } from "@/lib/data";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
}

export default function CommandPalette({ isOpen, onClose, onOpenTerminal }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const commands = [
    {
      id: "projects",
      name: "Explore Selected Works",
      category: "Navigation",
      icon: FolderGit2,
      action: () => {
        window.location.hash = "#projects";
        onClose();
      },
    },
    {
      id: "workbench",
      name: "Developer Workbench & Lab",
      category: "Navigation",
      icon: Layers,
      action: () => {
        window.location.hash = "#workbench";
        onClose();
      },
    },
    {
      id: "opensource",
      name: "Open Source Contributions (FOSSASIA, Apache)",
      category: "Navigation",
      icon: Code2,
      action: () => {
        window.location.hash = "#open-source";
        onClose();
      },
    },
    {
      id: "devforge",
      name: "DevForge NST Leadership",
      category: "Navigation",
      icon: Users,
      action: () => {
        window.location.hash = "#devforge";
        onClose();
      },
    },
    {
      id: "terminal",
      name: "Launch VikasOS Terminal",
      category: "Interactive",
      icon: Terminal,
      action: () => {
        onClose();
        onOpenTerminal();
      },
    },
    {
      id: "about",
      name: "About Vikas Sharma (Bio & Philosophy)",
      category: "Navigation",
      icon: User,
      action: () => {
        window.location.hash = "#about";
        onClose();
      },
    },
    {
      id: "copy-email",
      name: `Copy Email Address (${PERSONAL_INFO.email})`,
      category: "Action",
      icon: Mail,
      action: () => {
        try {
          navigator.clipboard.writeText(PERSONAL_INFO.email);
        } catch {
          // safe fallback
        }
        soundFX.playSuccess();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
    },
    {
      id: "github",
      name: "Visit GitHub (@sharmavikas18)",
      category: "External",
      icon: ExternalLink,
      action: () => {
        window.open(PERSONAL_INFO.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.name.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDownInList = (e: React.KeyboardEvent) => {
    if (filteredCommands.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      soundFX.playKeypress();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      soundFX.playKeypress();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        soundFX.playClick(750);
        filteredCommands[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50"
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-xl bg-surface border border-border rounded-[2px] shadow-xl overflow-hidden z-10">
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-background-secondary">
          <Search className="w-4 h-4 text-foreground-secondary shrink-0" />
          <label htmlFor="command-palette-search" className="sr-only">
            Search sections, actions, and tools
          </label>
          <input
            id="command-palette-search"
            name="commandSearch"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDownInList}
            placeholder="Search sections, actions, tools (Esc to close)..."
            className="w-full bg-transparent text-sm text-foreground placeholder-foreground-muted outline-none font-mono"
          />
          {copied && (
            <span className="text-[11px] font-mono bg-foreground text-background px-2 py-0.5 rounded-[2px] shrink-0">
              Copied
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-foreground-secondary hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto divide-y divide-border">
          {filteredCommands.length === 0 ? (
            <div className="p-6 text-center text-xs font-mono text-foreground-muted">
              No commands matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick(750);
                    cmd.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left text-xs font-mono transition-colors ${
                    isSelected
                      ? "bg-foreground text-background"
                      : "bg-surface text-foreground hover:bg-background-secondary"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0 opacity-80" />
                    <div className="min-w-0">
                      <span className="block font-medium truncate">{cmd.name}</span>
                      <span
                        className={`text-[10px] uppercase tracking-wider ${
                          isSelected ? "opacity-75" : "text-foreground-muted"
                        }`}
                      >
                        {cmd.category}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="text-[11px] font-mono shrink-0 ml-3">↵</span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer Bar */}
        <div className="px-4 py-2.5 border-t border-border bg-background-secondary flex items-center justify-between text-[11px] font-mono text-foreground-secondary">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span>Index</span>
        </div>
      </div>
    </div>
  );
}
