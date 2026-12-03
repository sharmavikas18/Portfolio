"use client";

import { useState } from "react";
import { Cpu, Layers, Music, Trophy, CheckCircle2, Play, Volume2 } from "lucide-react";
import { soundFX } from "@/lib/sound";

export default function WorkbenchSection() {
  const [activeTab, setActiveTab] = useState<string>("architecture");
  const [simulating, setSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedSprintHour, setSelectedSprintHour] = useState(12);

  const handleSimulateTrace = () => {
    if (simulating) return;
    setSimulating(true);
    setActiveStep(1);
    soundFX.playClick(600);

    setTimeout(() => {
      setActiveStep(2);
      soundFX.playClick(750);
    }, 600);

    setTimeout(() => {
      setActiveStep(3);
      soundFX.playClick(900);
    }, 1200);

    setTimeout(() => {
      setActiveStep(4);
      soundFX.playSuccess();
      setSimulating(false);
    }, 1800);
  };

  const sprintHours = [
    {
      hour: 0,
      title: "Kickoff & Problem Definition",
      desc: "CodeDay Bangalore begins. Brainstormed core pain points around fragmented team collaboration under high-stress hackathons.",
      tag: "Hour 00:00",
      status: "Ideation",
    },
    {
      hour: 3,
      title: "Architecture & Data Schemas",
      desc: "Mapped out WebSocket message broker, client state synchronization, and low-latency event bus.",
      tag: "Hour 03:00",
      status: "Systems Design",
    },
    {
      hour: 7,
      title: "Real-Time Engine Build",
      desc: "Overcame race conditions and concurrent state updates. Implemented optimistic UI updates on the React frontend.",
      tag: "Hour 07:00",
      status: "Deep Coding",
    },
    {
      hour: 10,
      title: "Stress Testing & UI Polish",
      desc: "Simulated multiple client nodes, handled edge reconnections, refined typography, responsive layout, and demo narrative.",
      tag: "Hour 10:00",
      status: "QA & Hardening",
    },
    {
      hour: 12,
      title: "Pitch & 1st Place Victory",
      desc: "Presented live working product to the judging panel. Secured 1st Place overall at CodeDay Bangalore out of all teams!",
      tag: "Hour 12:00",
      status: "1st Place Winner",
    },
  ];

  const tabs = [
    { id: "architecture", label: "Architecture Flow Matrix", icon: Layers, freq: 600 },
    { id: "warroom", label: "CodeDay War Room", icon: Trophy, freq: 650 },
    { id: "specs", label: "Workstation Specs", icon: Cpu, freq: 700 },
    { id: "synth", label: "Audio Synth Pad", icon: Music, freq: 750 },
  ];

  const architectureNodes = [
    {
      step: 1,
      code: "Node 01 / Client Edge",
      title: "Next.js Edge Runtime",
      desc: "Server-rendered components, optimistic dispatch, dynamic hydration.",
      meta: "Payload: Intent DAG Spec",
    },
    {
      step: 2,
      code: "Node 02 / API & Routing",
      title: "FastAPI / Node Engine",
      desc: "Token validation, rate-limiting, dependency topological sorting.",
      meta: "Compute: Sub-12ms DAG Sort",
    },
    {
      step: 3,
      code: "Node 03 / Persistence",
      title: "PostgreSQL / Supabase",
      desc: "ACID transactions, Row-Level Security, relational integrity indexing.",
      meta: "Query: Indexed Foreign Keys",
    },
    {
      step: 4,
      code: "Node 04 / Cloud Delivery",
      title: "AWS Infrastructure",
      desc: "S3 CDN asset caching, serverless event triggers, zero-downtime deploy.",
      meta: "Status: 200 OK — 18ms Roundtrip",
    },
  ];

  const synthPads = [
    { note: "C4", name: "Alpha" },
    { note: "D4", name: "Beta" },
    { note: "E4", name: "Gamma" },
    { note: "G4", name: "Delta" },
    { note: "A4", name: "Epsilon" },
    { note: "C5", name: "Zeta" },
    { note: "D5", name: "Eta" },
    { note: "E5", name: "Theta" },
  ];

  return (
    <section id="workbench" className="py-20 lg:py-28 bg-background-secondary text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">02 / Engineering Lab</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.02]">
              Developer Workbench
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            Interactive engineering instruments: trace distributed request pipelines, inspect sprint logs, review tooling specs, or trigger Web Audio tones.
          </p>
        </div>

        {/* Hairline Tab Bar */}
        <div className="flex items-center gap-6 overflow-x-auto border-b border-border mb-8" role="tablist" aria-label="Workbench Modules">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  soundFX.playClick(tab.freq);
                  setActiveTab(tab.id);
                }}
                className={`py-4 text-xs font-mono whitespace-nowrap inline-flex items-center gap-2 border-b-2 transition-colors ${
                  isActive
                    ? "border-foreground text-foreground font-semibold"
                    : "border-transparent text-foreground-secondary hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workbench Instrument Panel */}
        <div className="bg-surface border border-border p-6 sm:p-8 rounded-[2px]">
          {/* TAB 1: ARCHITECTURE MATRIX */}
          {activeTab === "architecture" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Live Distributed Flow Simulation
                    </h3>
                    <span className="text-[11px] px-2 py-0.5 border border-border bg-background-secondary text-foreground-secondary font-mono rounded-[2px]">
                      Interactive Trace
                    </span>
                  </div>
                  <p className="text-xs font-mono text-foreground-secondary mt-1.5">
                    Simulate a live request traveling through the full-stack architecture.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateTrace}
                  disabled={simulating}
                  className="px-5 py-2.5 bg-foreground text-background font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 hover:opacity-85 transition-opacity disabled:opacity-50 rounded-[2px] shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{simulating ? "Tracing Request..." : "Trigger Request Trace"}</span>
                </button>
              </div>

              {/* Pipeline Nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {architectureNodes.map((node) => {
                  const isActive = activeStep >= node.step;
                  return (
                    <div
                      key={node.step}
                      className={`p-5 border transition-colors duration-200 rounded-[2px] flex flex-col justify-between ${
                        isActive
                          ? "bg-foreground text-background border-foreground"
                          : "bg-background-secondary text-foreground border-border"
                      }`}
                    >
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider mb-3 flex items-center justify-between">
                          <span className={isActive ? "opacity-80" : "text-foreground-muted"}>
                            {node.code}
                          </span>
                          {isActive && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <h4 className="font-display text-base font-semibold mb-1.5">
                          {node.title}
                        </h4>
                        <p className={`text-xs leading-relaxed ${isActive ? "opacity-85" : "text-foreground-secondary"}`}>
                          {node.desc}
                        </p>
                      </div>

                      <div
                        className={`mt-4 pt-3 border-t text-[11px] font-mono ${
                          isActive ? "border-background/20 opacity-80" : "border-border text-foreground-muted"
                        }`}
                      >
                        {node.meta}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 bg-background-secondary border border-border flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-foreground-secondary rounded-[2px]">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activeStep === 4
                        ? "bg-emerald-600 dark:bg-emerald-400"
                        : simulating
                          ? "bg-amber-600 dark:bg-amber-400"
                          : "bg-foreground-muted"
                    }`}
                  />
                  <span>
                    {simulating
                      ? `Executing Step 0${activeStep} / 04...`
                      : activeStep === 4
                        ? "Trace Complete: Zero Bottleneck Detected"
                        : "Telemetry Idle: Ready to Trace"}
                  </span>
                </div>
                <span className="text-foreground-muted hidden sm:inline">
                  RAASTA &amp; Next Gen Care Standard Stack
                </span>
              </div>
            </div>
          )}

          {/* TAB 2: CODEDAY WAR ROOM */}
          {activeTab === "warroom" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-border">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="px-2.5 py-0.5 border border-border bg-background-secondary text-foreground text-xs font-mono font-medium rounded-[2px]">
                    1st Place — CodeDay Bangalore
                  </span>
                  <span className="text-xs font-mono text-foreground-muted">
                    12-Hour Continuous Hackathon
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Inside the 12-Hour Winning Sprint: 7th Hour
                </h3>
                <p className="text-xs font-mono text-foreground-secondary mt-1">
                  Select a sprint checkpoint below to inspect architectural decisions under time constraints.
                </p>
              </div>

              {/* Timeline Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {sprintHours.map((item) => {
                  const isSelected = selectedSprintHour === item.hour;
                  return (
                    <button
                      key={item.hour}
                      type="button"
                      onClick={() => {
                        soundFX.playClick(600 + item.hour * 30);
                        setSelectedSprintHour(item.hour);
                      }}
                      className={`p-3 border text-left transition-colors rounded-[2px] ${
                        isSelected
                          ? "bg-foreground text-background border-foreground"
                          : "bg-background-secondary text-foreground border-border hover:border-foreground"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-mono block ${
                          isSelected ? "opacity-75" : "text-foreground-muted"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="text-xs font-mono font-semibold block mt-1 truncate">
                        {item.status}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Milestone Detail */}
              {(() => {
                const current = sprintHours.find((h) => h.hour === selectedSprintHour) || sprintHours[4];
                return (
                  <div className="p-6 bg-background-secondary border border-border rounded-[2px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-mono text-foreground-secondary">
                      <span className="uppercase tracking-wider">
                        Sprint Stage / {current.tag}
                      </span>
                      <span>Team: 4 Engineers</span>
                    </div>
                    <h4 className="font-display text-xl font-semibold text-foreground mb-2">
                      {current.title}
                    </h4>
                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {current.desc}
                    </p>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 3: WORKSTATION SPECS */}
          {activeTab === "specs" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-border">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Engineering Environment &amp; Tooling Philosophy
                </h3>
                <p className="text-xs font-mono text-foreground-secondary mt-1">
                  Tools configured for fast feedback loops and uncluttered deep focus.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border border border-border rounded-[2px]">
                <div className="p-5 bg-background-secondary">
                  <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider block mb-2">
                    Operating System &amp; Shell
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground mb-2">
                    macOS / Linux Shell
                  </h4>
                  <p className="text-xs font-mono text-foreground-secondary leading-relaxed">
                    Zsh, custom aliases, tmux multi-pane multiplexing, Git CLI first.
                  </p>
                </div>

                <div className="p-5 bg-background-secondary">
                  <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider block mb-2">
                    Editor &amp; Typefaces
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground mb-2">
                    VS Code + Neovim Keybindings
                  </h4>
                  <p className="text-xs font-mono text-foreground-secondary leading-relaxed">
                    JetBrains Mono font, minimalist monochrome dark theme, zero clutter status lines.
                  </p>
                </div>

                <div className="p-5 bg-background-secondary">
                  <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider block mb-2">
                    Engineering Philosophy
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground mb-2">
                    Ship Fast, Refine Relentlessly
                  </h4>
                  <p className="text-xs font-mono text-foreground-secondary leading-relaxed">
                    Solve real problems, respect user latency, write self-documenting type-safe code.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: AUDIO SYNTH PAD */}
          {activeTab === "synth" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
                    <span>Tactile Pentatonic Synth Pad</span>
                    <Volume2 className="w-4 h-4 text-foreground-secondary" />
                  </h3>
                  <p className="text-xs font-mono text-foreground-secondary mt-1">
                    Synthesized in-browser via Web Audio API. Click any pad to trigger pentatonic tones.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-foreground-secondary px-3 py-1 border border-border bg-background-secondary rounded-[2px]">
                  Web Audio API Ready
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {synthPads.map((pad, idx) => (
                  <button
                    key={pad.name}
                    type="button"
                    onClick={() => {
                      soundFX.playSynthPad(idx);
                    }}
                    className="aspect-square border border-border bg-background-secondary hover:bg-foreground hover:text-background hover:border-foreground active:opacity-80 p-3 flex flex-col items-start justify-between transition-colors rounded-[2px] group"
                  >
                    <span className="text-[10px] font-mono text-foreground-muted group-hover:text-background/70">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-lg font-semibold">
                      {pad.note}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-foreground-secondary group-hover:text-background/80">
                      {pad.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
