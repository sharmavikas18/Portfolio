"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { Terminal as TerminalIcon, RefreshCw, X } from "lucide-react";
import { soundFX } from "@/lib/sound";
import { PERSONAL_INFO, PROJECTS, OSS_CONTRIBUTIONS } from "@/lib/data";

interface TerminalProps {
  isModal?: boolean;
  onClose?: () => void;
}

export default function TerminalContact({ isModal, onClose }: TerminalProps) {
  const [history, setHistory] = useState<
    { sender: "user" | "system"; text: string; link?: string }[]
  >([
    { sender: "system", text: "VikasOS [Version 2.4.0-release]" },
    { sender: "system", text: "(c) 2026 Vikas Sharma. Type 'help' to inspect available system commands." },
    { sender: "system", text: "Pro tip: Try 'projects', 'oss', 'raasta', 'matrix', or 'contact'." },
  ]);

  const [input, setInput] = useState("");
  const [matrixMode, setMatrixMode] = useState(false);
  const [accentColor, setAccentColor] = useState<"teal" | "amber" | "cyan" | "purple">("teal");
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Only scroll internal terminal box when user runs commands, NEVER scroll the browser window
    if (history.length > 3 && terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (!isModal || !onClose) return;
    const handleEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isModal, onClose]);

  const handleCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    soundFX.playKeypress();
    const newLines: { sender: "user" | "system"; text: string; link?: string }[] = [
      { sender: "user", text: `vikas@universe:~$ ${rawCommand}` },
    ];

    switch (cmd) {
      case "help":
        newLines.push(
          { sender: "system", text: "Available VikasOS commands:" },
          { sender: "system", text: "  about     - Identity, engineering values & background" },
          { sender: "system", text: "  projects  - Flagship product breakdown" },
          { sender: "system", text: "  raasta    - Deep dive on the RAASTA goal engine" },
          { sender: "system", text: "  7thhour   - CodeDay Bangalore 1st place hackathon winner" },
          { sender: "system", text: "  oss       - Open source contributions (FOSSASIA, Apache)" },
          { sender: "system", text: "  devforge  - Leadership role & community impact at NST" },
          { sender: "system", text: "  skills    - Full technical stack summary" },
          { sender: "system", text: "  contact   - Direct email & social coordinates" },
          { sender: "system", text: "  github    - Launch GitHub profile" },
          { sender: "system", text: "  resume    - View credentials & resume info" },
          { sender: "system", text: "  theme     - Cycle terminal color themes" },
          { sender: "system", text: "  matrix    - Toggle digital rain Easter egg" },
          { sender: "system", text: "  whoami    - System user identity" },
          { sender: "system", text: "  sudo      - Execute privileged supervisor command" },
          { sender: "system", text: "  clear     - Wipe terminal screen history" }
        );
        break;

      case "about":
        newLines.push(
          { sender: "system", text: `Name: ${PERSONAL_INFO.name}` },
          { sender: "system", text: `Role: ${PERSONAL_INFO.title}` },
          { sender: "system", text: `Education: ${PERSONAL_INFO.currentRole} at ${PERSONAL_INFO.institution}` },
          { sender: "system", text: `DevForge: ${PERSONAL_INFO.clubRole}` },
          { sender: "system", text: "Focus: Intelligent goal engines, distributed systems, open-source software." }
        );
        break;

      case "projects":
        newLines.push({ sender: "system", text: "Featured Projects:" });
        PROJECTS.forEach((p) => {
          newLines.push({
            sender: "system",
            text: `• [${p.title}] - ${p.tagline} (${p.techStack.slice(0, 3).join(", ")})`,
          });
        });
        break;

      case "raasta":
        newLines.push(
          { sender: "system", text: "RAASTA // Real-world Awareness, Action, Sequencing & Timing Assistant" },
          { sender: "system", text: "Category: Intelligent Goal & Dependency Engine" },
          { sender: "system", text: "Stack: Next.js, TypeScript, AWS, Tailwind CSS, Supabase" },
          { sender: "system", text: "Live: https://raasta-fawn.vercel.app/", link: "https://raasta-fawn.vercel.app/" },
          { sender: "system", text: "Repo: https://github.com/sharmavikas18/raasta", link: "https://github.com/sharmavikas18/raasta" }
        );
        break;

      case "7thhour":
        newLines.push(
          { sender: "system", text: "7th Hour // CodeDay Bangalore 1st Place Champion" },
          { sender: "system", text: "Duration: 12-Hour Continuous Hackathon Sprint (Team of 4)" },
          { sender: "system", text: "Stack: React, Node.js, WebSockets, Tailwind CSS" },
          { sender: "system", text: "Live: https://7th-hour.vercel.app/", link: "https://7th-hour.vercel.app/" },
          { sender: "system", text: "Repo: https://github.com/sharmavikas18/7th-hour", link: "https://github.com/sharmavikas18/7th-hour" }
        );
        break;

      case "budgetbuddy":
        newLines.push(
          { sender: "system", text: "Budget Buddy // Personal Expense Analytics & Financial Decision Companion" },
          { sender: "system", text: "Live: https://budget-buddy-liard-one.vercel.app/", link: "https://budget-buddy-liard-one.vercel.app/" },
          { sender: "system", text: "Repo: https://github.com/sharmavikas18/BudgetBuddy", link: "https://github.com/sharmavikas18/BudgetBuddy" }
        );
        break;

      case "gamecraft":
        newLines.push(
          { sender: "system", text: "Gamecraft // Interactive Gaming & Community Showcase Platform" },
          { sender: "system", text: "Live: https://meenakshi-marketing.vercel.app/", link: "https://meenakshi-marketing.vercel.app/" },
          { sender: "system", text: "Repo: https://github.com/sharmavikas18/Gamecraft", link: "https://github.com/sharmavikas18/Gamecraft" }
        );
        break;

      case "nstnotes":
        newLines.push(
          { sender: "system", text: "NST Notes // Centralized Academic Knowledge Base for NST Students" },
          { sender: "system", text: "Live: https://nst-notes.vercel.app/", link: "https://nst-notes.vercel.app/" },
          { sender: "system", text: "Repo: https://github.com/sharmavikas18/NST_Notes", link: "https://github.com/sharmavikas18/NST_Notes" }
        );
        break;

      case "flight":
        newLines.push(
          { sender: "system", text: "Flight Management System // Airline Scheduling & Booking Architecture" },
          { sender: "system", text: "Repo: https://github.com/sharmavikas18/flight_management_system", link: "https://github.com/sharmavikas18/flight_management_system" }
        );
        break;

      case "oss":
        newLines.push({ sender: "system", text: "Upstream Open Source Contributions:" });
        OSS_CONTRIBUTIONS.forEach((c) => {
          newLines.push({
            sender: "system",
            text: `• ${c.organization} (${c.repository}): ${c.prTitle}`,
          });
        });
        break;

      case "devforge":
        newLines.push(
          { sender: "system", text: "DevForge at Newton School of Technology (NST)" },
          { sender: "system", text: "Role: Vice President" },
          { sender: "system", text: "Mission: Transitioning students from toy projects to upstream production code." },
          { sender: "system", text: "Activities: Hackathons, open-source contributor drives, Git masterclasses." }
        );
        break;

      case "skills":
        newLines.push(
          { sender: "system", text: "Languages: Python, TypeScript, JavaScript, SQL, HTML/CSS, C" },
          { sender: "system", text: "Frontend: Next.js (App Router), React, Tailwind CSS, Three.js, Framer Motion" },
          { sender: "system", text: "Backend: Node.js, Express, FastAPI, REST APIs, WebSockets" },
          { sender: "system", text: "Data & Cloud: PostgreSQL, Supabase, MongoDB, AWS, Firebase, Docker" }
        );
        break;

      case "contact":
        newLines.push(
          { sender: "system", text: `Email: ${PERSONAL_INFO.email}` },
          { sender: "system", text: `LinkedIn: ${PERSONAL_INFO.linkedin}`, link: PERSONAL_INFO.linkedin },
          { sender: "system", text: `GitHub: ${PERSONAL_INFO.github}`, link: PERSONAL_INFO.github }
        );
        break;

      case "github":
        newLines.push({ sender: "system", text: "Opening GitHub in a new tab..." });
        window.open(PERSONAL_INFO.github, "_blank", "noopener,noreferrer");
        break;

      case "resume":
        newLines.push({
          sender: "system",
          text: `Contact ${PERSONAL_INFO.email} for current resume or view credentials on LinkedIn.`,
        });
        break;

      case "whoami":
        newLines.push({
          sender: "system",
          text: "guest@vikassharma-digital-universe (Permissions: read-only)",
        });
        break;

      case "theme": {
        const themes: ("teal" | "amber" | "cyan" | "purple")[] = ["teal", "amber", "cyan", "purple"];
        const nextTheme = themes[(themes.indexOf(accentColor) + 1) % themes.length];
        setAccentColor(nextTheme);
        newLines.push({ sender: "system", text: `Accent theme updated to: ${nextTheme}` });
        soundFX.playSuccess();
        break;
      }

      case "matrix":
        setMatrixMode((prev) => !prev);
        newLines.push({
          sender: "system",
          text: matrixMode ? "Exited Matrix mode." : "Entering Matrix mode... Wake up, Neo.",
        });
        soundFX.playSuccess();
        break;

      case "sudo":
        newLines.push({
          sender: "system",
          text: "Permission denied: Vikas holds root privileges. This incident has been logged.",
        });
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        newLines.push({
          sender: "system",
          text: `Command not recognized: '${cmd}'. Type 'help' for valid commands.`,
        });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  const accentHex = {
    teal: "#5eead4",
    amber: "#f59e0b",
    cyan: "#38bdf8",
    purple: "#c084fc",
  }[accentColor];

  const quickCommands = ["help", "projects", "raasta", "7thhour", "oss", "skills", "theme", "clear"];
  const inputId = isModal ? "vikasos-modal-input" : "vikasos-inline-input";

  const content = (
    <div className="w-full bg-[#141414] text-[#F0EFEB] border border-border rounded-[2px] overflow-hidden">
      {/* Minimal Terminal Header */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#1C1C1C] border-b border-[#333333]">
        <div className="flex items-center gap-2.5 text-xs font-mono text-[#B0B0AA]">
          <TerminalIcon className="w-3.5 h-3.5 text-[#F0EFEB]" />
          <span>vikas@universe:~ · VikasOS v2.4</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCommand("clear")}
            className="text-[11px] font-mono text-[#B0B0AA] hover:text-[#F0EFEB] px-2.5 py-1 border border-[#333333] bg-[#222222] inline-flex items-center gap-1.5 transition-colors rounded-[2px]"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Clear</span>
          </button>
          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close VikasOS terminal"
              className="p-1 text-[#B0B0AA] hover:text-[#F0EFEB] border border-[#333333] bg-[#222222] rounded-[2px] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Terminal Output Viewport */}
      <div
        ref={terminalBodyRef}
        className={`p-4 sm:p-6 h-[320px] sm:h-[360px] overflow-y-auto font-mono text-xs sm:text-sm cursor-text ${
          matrixMode ? "text-emerald-400 bg-[#0B0F0C]" : "text-[#D9D8D4] bg-[#141414]"
        }`}
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((line, i) => (
          <div
            key={i}
            className={`mb-1.5 leading-relaxed ${
              line.sender === "user"
                ? "font-semibold"
                : matrixMode
                  ? "text-emerald-400"
                  : "text-[#D9D8D4]"
            }`}
            style={{
              color: line.sender === "user" ? accentHex : undefined,
            }}
          >
            {line.link ? (
              <a
                href={line.link}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition-colors"
              >
                {line.text}
              </a>
            ) : (
              line.text
            )}
          </div>
        ))}

        {/* Prompt Input Line */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#2A2A2A]">
          <label htmlFor={inputId} className="sr-only">
            VikasOS terminal command input
          </label>
          <span style={{ color: accentHex }} className="font-semibold shrink-0">
            vikas@universe:~$
          </span>
          <input
            id={inputId}
            name="terminalCommand"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type command (help, projects, oss, clear)..."
            className="w-full bg-transparent border-none outline-none text-[#F0EFEB] placeholder-[#737373] font-mono text-xs sm:text-sm"
            autoFocus={!!isModal}
            spellCheck="false"
            autoComplete="off"
          />
        </div>
      </div>

      {/* Quick Command Strip */}
      <div className="px-4 py-2.5 bg-[#1C1C1C] border-t border-[#333333] flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] font-mono text-[#969690] uppercase tracking-wider shrink-0">
          Commands:
        </span>
        {quickCommands.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => handleCommand(c)}
            className="px-2.5 py-1 bg-[#222222] hover:bg-[#333333] text-[11px] font-mono text-[#D9D8D4] hover:text-white border border-[#333333] shrink-0 transition-colors rounded-[2px]"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div
        className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60"
        role="dialog"
        aria-modal="true"
        aria-label="VikasOS Terminal"
      >
        <div className="w-full max-w-2xl shadow-2xl">
          {content}
        </div>
      </div>
    );
  }

  return (
    <section id="terminal" className="py-20 lg:py-28 bg-background-secondary text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-4 space-y-4">
            <span className="section-label block">08 / Interactive Console</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.08]">
              VikasOS Shell
            </h2>
            <p className="text-sm text-foreground-secondary leading-relaxed">
              Prefer keyboard-first exploration? Query projects, open-source history, skills, and contact coordinates through a working CLI shell.
            </p>
            <div className="pt-4 border-t border-border text-xs font-mono text-foreground-muted space-y-1">
              <span className="block">Try: help · projects · raasta · 7thhour</span>
              <span className="block">Modes: theme · matrix · clear</span>
            </div>
          </div>

          {/* Right Terminal Column */}
          <div className="lg:col-span-8">
            {content}
          </div>
        </div>
      </div>
    </section>
  );
}
