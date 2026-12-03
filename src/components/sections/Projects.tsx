"use client";

import { useState } from "react";
import {
  ExternalLink,
  Github,
  CheckCircle2,
  Activity,
  Clock,
  Layers,
  DollarSign,
  Gamepad2,
  BookOpen,
  Plane,
} from "lucide-react";
import { soundFX } from "@/lib/sound";
import { PROJECTS } from "@/lib/data";

export default function Projects() {
  // RAASTA Interactive Dependency Graph State
  const [raastaCompletedNodes, setRaastaCompletedNodes] = useState<string[]>(["spec"]);

  const raastaNodes = [
    { id: "spec", label: "01. Intent Specification", desc: "User inputs real-world goal target", unlockedBy: [] as string[] },
    { id: "dag", label: "02. DAG Topological Sort", desc: "Engine resolves task dependencies & critical paths", unlockedBy: ["spec"] },
    { id: "deadline", label: "03. Dynamic Deadline Sync", desc: "Accounts for real-world delays & friction", unlockedBy: ["dag"] },
    { id: "deploy", label: "04. AWS Serverless Execution", desc: "Schedules automated triggers & telemetry", unlockedBy: ["deadline"] },
  ];

  const handleToggleRaastaNode = (nodeId: string) => {
    soundFX.playClick(750);
    if (raastaCompletedNodes.includes(nodeId)) {
      setRaastaCompletedNodes(raastaCompletedNodes.filter((id) => id !== nodeId));
    } else {
      setRaastaCompletedNodes([...raastaCompletedNodes, nodeId]);
      soundFX.playSuccess();
    }
  };

  return (
    <section id="projects" className="py-20 lg:py-28 bg-background text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">01 / Selected Works</span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.02]">
              Featured Products
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            Engineered for practical utility, architectural clarity, and measurable impact. Explore live production deployments, interactive modules, and source repositories.
          </p>
        </div>

        {/* Alternating Editorial Showcase */}
        <div className="divide-y divide-border">
          {PROJECTS.map((project, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");
            const isEven = index % 2 === 0;

            return (
              <article key={project.id} className="py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Narrative Column */}
                  <div className={`lg:col-span-7 flex flex-col justify-between ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div>
                      {/* Index, Category & Award */}
                      <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
                        <span className="text-foreground font-semibold">{indexLabel}</span>
                        <span className="text-border">/</span>
                        <span className="uppercase tracking-wider text-foreground-secondary">
                          {project.category}
                        </span>
                        {project.award && (
                          <span className="px-2.5 py-0.5 border border-border bg-background-secondary text-foreground text-[11px] rounded-[2px]">
                            {project.award}
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base font-mono text-foreground-secondary mb-8">
                        {project.tagline}
                      </p>

                      {/* Problem & Solution */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-t border-b border-border mb-6">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted block mb-2">
                            The Problem
                          </span>
                          <p className="text-sm text-foreground-secondary leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted block mb-2">
                            The Solution
                          </span>
                          <p className="text-sm text-foreground-secondary leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {/* Engineering Contribution */}
                      <div className="mb-6">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted block mb-2">
                          Engineering Contribution
                        </span>
                        <p className="text-sm text-foreground leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>

                      {/* Tech Stack Metadata */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 border border-border bg-background-secondary text-xs font-mono text-foreground-secondary rounded-[2px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Repository & Live Links */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundFX.playClick(750)}
                        className="px-4 py-2 border border-border bg-surface hover:border-foreground text-foreground font-mono text-xs inline-flex items-center gap-2 transition-colors rounded-[2px]"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repository</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => soundFX.playClick(800)}
                          className="px-4 py-2 bg-foreground text-background font-mono text-xs inline-flex items-center gap-2 hover:opacity-85 transition-opacity rounded-[2px]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Deployment</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Interactive / Architectural Showcase Column */}
                  <div className={`lg:col-span-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    {/* 1. RAASTA INTERACTIVE DEPENDENCY GRAPH */}
                    {project.id === "raasta" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <Layers className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              RAASTA DAG Simulator
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-foreground-muted">
                            Click to resolve
                          </span>
                        </div>

                        <div className="space-y-2">
                          {raastaNodes.map((node) => {
                            const isCompleted = raastaCompletedNodes.includes(node.id);
                            const canUnlock = node.unlockedBy.every((dep) =>
                              raastaCompletedNodes.includes(dep)
                            );

                            return (
                              <button
                                key={node.id}
                                type="button"
                                onClick={() => canUnlock && handleToggleRaastaNode(node.id)}
                                disabled={!canUnlock}
                                className={`w-full p-3 border text-left transition-colors rounded-[2px] ${
                                  isCompleted
                                    ? "bg-foreground text-background border-foreground"
                                    : canUnlock
                                      ? "bg-background-secondary border-border hover:border-foreground text-foreground"
                                      : "bg-background border-border opacity-50 cursor-not-allowed text-foreground-muted"
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-mono font-semibold">
                                    {node.label}
                                  </span>
                                  {isCompleted ? (
                                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                                  ) : (
                                    <span className="text-[10px] font-mono uppercase">
                                      {canUnlock ? "Ready" : "Locked"}
                                    </span>
                                  )}
                                </div>
                                <p
                                  className={`text-[11px] font-mono mt-1 ${
                                    isCompleted ? "opacity-80" : "text-foreground-secondary"
                                  }`}
                                >
                                  {node.desc}
                                </p>
                              </button>
                            );
                          })}
                        </div>

                        <div className="p-3 bg-background-secondary border border-border flex items-center justify-between text-[11px] font-mono text-foreground-secondary rounded-[2px]">
                          <span>Milestones: {raastaCompletedNodes.length}/4</span>
                          <span className="text-foreground font-medium">Critical Path Active</span>
                        </div>
                      </div>
                    )}

                    {/* 2. 7TH HOUR CODEDAY WINNING SPRINT */}
                    {project.id === "7th-hour" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              CodeDay Bangalore Sprint
                            </span>
                          </div>
                          <span className="text-xs font-mono text-foreground font-semibold">
                            1st Place
                          </span>
                        </div>

                        <div className="p-4 bg-background-secondary border border-border rounded-[2px]">
                          <div className="text-3xl font-display font-semibold text-foreground tabular-nums mb-0.5">
                            12:00:00
                          </div>
                          <span className="text-xs font-mono text-foreground-secondary">
                            Continuous Hacking Window
                          </span>
                        </div>

                        <div className="divide-y divide-border border border-border text-xs font-mono rounded-[2px]">
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Squad Formation</span>
                            <span className="text-foreground font-medium">4 Developers</span>
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Real-Time Sync Protocol</span>
                            <span className="text-foreground font-medium">WebSockets Broker</span>
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Judging Outcome</span>
                            <span className="text-foreground font-semibold">1st Place Champions</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 3. NEXT GEN CARE HEALTHCARE TRIAGE */}
                    {project.id === "next-gen-care" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              Clinical Triage Simulator
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-foreground-secondary">
                            PostgreSQL ACID
                          </span>
                        </div>

                        <div className="divide-y divide-border border border-border text-xs font-mono rounded-[2px]">
                          {[
                            { patient: "Patient #842", priority: "Urgent", status: "Telemetry Monitored", time: "2m ago" },
                            { patient: "Patient #843", priority: "Scheduled", status: "Cardiology Consult", time: "14m ago" },
                            { patient: "Patient #844", priority: "Resolved", status: "Records Synced", time: "45m ago" },
                          ].map((item) => (
                            <div key={item.patient} className="p-3 flex items-center justify-between gap-3">
                              <div>
                                <span className="font-semibold text-foreground block">{item.patient}</span>
                                <span className="text-[11px] text-foreground-secondary">{item.status}</span>
                              </div>
                              <div className="text-right">
                                <span
                                  className={`text-[10px] px-2 py-0.5 font-semibold border rounded-[2px] ${
                                    item.priority === "Urgent"
                                      ? "bg-red-600/10 text-red-700 dark:text-red-400 border-red-600/30"
                                      : "bg-background-secondary text-foreground border-border"
                                  }`}
                                >
                                  {item.priority}
                                </span>
                                <span className="block text-[10px] text-foreground-muted mt-1">
                                  {item.time}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4. BUDGET BUDDY ANALYTICS */}
                    {project.id === "budget-buddy" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              Financial Health Monitor
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-foreground-secondary">
                            Real-Time Balance
                          </span>
                        </div>

                        <div className="space-y-3 text-xs font-mono">
                          {[
                            { label: "Development Tools & Cloud", target: "28% Target", width: "65%" },
                            { label: "Living & Essentials", target: "50% Target", width: "45%" },
                            { label: "Savings & Emergency Fund", target: "22% Target", width: "80%" },
                          ].map((row) => (
                            <div key={row.label} className="p-3 bg-background-secondary border border-border rounded-[2px]">
                              <div className="flex items-center justify-between text-foreground mb-2">
                                <span>{row.label}</span>
                                <span className="text-foreground-secondary font-medium">{row.target}</span>
                              </div>
                              <div className="w-full h-1.5 bg-border overflow-hidden">
                                <div className="h-full bg-foreground" style={{ width: row.width }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 5. GAMECRAFT SHOWCASE */}
                    {project.id === "gamecraft" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <Gamepad2 className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              Graphics &amp; Frame Pipeline
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-foreground-secondary">
                            60 FPS Fluid
                          </span>
                        </div>

                        <div className="divide-y divide-border border border-border text-xs font-mono rounded-[2px]">
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Render Loop</span>
                            <span className="text-foreground font-semibold">16.6ms / Frame</span>
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Media Optimization</span>
                            <span className="text-foreground font-medium">WebP + Lazy Streaming</span>
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Interactive UI Elements</span>
                            <span className="text-foreground font-medium">GPU-Accelerated</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 6. NST NOTES REPOSITORY */}
                    {project.id === "nst-notes" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              Campus Academic Hub
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-foreground-secondary">
                            Sub-Second Index
                          </span>
                        </div>

                        <div className="divide-y divide-border border border-border text-xs font-mono rounded-[2px]">
                          {[
                            { course: "Operating Systems & Concurrency", sem: "Semester 3", docs: "18 Modules" },
                            { course: "Database Management & SQL", sem: "Semester 3", docs: "24 Modules" },
                            { course: "Data Structures & Algorithms", sem: "Core CS", docs: "32 Problem Sets" },
                          ].map((item) => (
                            <div key={item.course} className="p-3 flex items-center justify-between gap-3">
                              <div>
                                <span className="font-semibold text-foreground block">{item.course}</span>
                                <span className="text-[11px] text-foreground-secondary">{item.sem}</span>
                              </div>
                              <span className="text-[11px] text-foreground-muted shrink-0">{item.docs}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 7. FLIGHT MANAGEMENT SYSTEM */}
                    {project.id === "flight-management" && (
                      <div className="p-5 sm:p-6 bg-surface border border-border rounded-[2px] space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-border">
                          <div className="flex items-center gap-2">
                            <Plane className="w-4 h-4 text-foreground" />
                            <span className="text-xs font-mono font-semibold text-foreground uppercase tracking-wider">
                              Route Dispatch Matrix
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-foreground-secondary">
                            ACID Locks
                          </span>
                        </div>

                        <div className="divide-y divide-border border border-border text-xs font-mono rounded-[2px]">
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">BLR ⇄ DEL Flight #AI-804</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">On Schedule</span>
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Seat Inventory Status</span>
                            <span className="text-foreground font-medium">178 / 180 Reserved</span>
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <span className="text-foreground-secondary">Concurrency Lock Mode</span>
                            <span className="text-foreground font-semibold">Row-Level Isolation</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
