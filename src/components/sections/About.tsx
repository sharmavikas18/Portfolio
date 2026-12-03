"use client";

import Image from "next/image";
import { PERSONAL_INFO } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background-secondary text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-border items-end">
          <div className="lg:col-span-7">
            <span className="section-label block mb-3">06 / Profile</span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.02]">
              Behind the Terminal
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-foreground-secondary leading-relaxed">
            Second-year undergraduate at Newton School of Technology, Bangalore. Builder, systems thinker, and teammate.
          </p>
        </div>

        {/* Magazine-Style Asymmetric Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-5 space-y-4">
            <figure className="bg-surface border border-border p-3 rounded-[2px] group">
              <div className="relative aspect-[4/5] overflow-hidden bg-background-secondary">
                <Image
                  src="/profile.png"
                  alt="Vikas Sharma — Software Developer"
                  fill
                  priority
                  className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-300"
                  sizes="(max-width: 768px) 100vw, 440px"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-center justify-between text-xs font-mono text-foreground-secondary">
                <span className="font-medium text-foreground">{PERSONAL_INFO.name}</span>
                <span>{PERSONAL_INFO.location} · NST CSE &apos;27</span>
              </figcaption>
            </figure>

            {/* Quick Verified Strip */}
            <div className="grid grid-cols-2 border border-border divide-x divide-border bg-surface rounded-[2px]">
              <div className="p-4">
                <span className="font-display text-2xl font-semibold text-foreground block">1st</span>
                <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                  CodeDay Bangalore
                </span>
              </div>
              <div className="p-4">
                <span className="font-display text-2xl font-semibold text-foreground block">VP</span>
                <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider mt-1 block">
                  DevForge NST Club
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.18] text-foreground pb-8 border-b border-border">
              &ldquo;I build software because I love taking vague ideas and turning them into systems that work.&rdquo;
            </blockquote>

            <div className="space-y-5 text-base text-foreground-secondary leading-relaxed">
              <p>
                I am a second-year B.Tech Computer Science student at{" "}
                <span className="text-foreground font-medium">Newton School of Technology, Bangalore</span>. My fascination with software started from the realization that with a text editor and an internet connection, you can engineer solutions that touch real human lives.
              </p>

              <p>
                Rather than specializing exclusively in either frontend or backend, I operate across the entire surface area of a product: designing database schemas in PostgreSQL, writing typed services in Next.js and FastAPI, and obsessing over micro-interactions and tactile visual performance.
              </p>

              <p>
                As Vice President of <span className="text-foreground font-medium">DevForge</span>, I spend considerable time demystifying open source for junior engineers—running hands-on Git workshops, coordinating hackathon teams, and pushing people to ship their first pull requests to global repositories.
              </p>
            </div>

            {/* Beyond the Screen */}
            <div className="pt-8 border-t border-border">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-muted mb-5">
                Life Outside The Terminal
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 bg-surface border border-border rounded-[2px]">
                  <h4 className="font-display text-base font-semibold text-foreground mb-1.5">
                    Competitive Basketball
                  </h4>
                  <p className="text-sm text-foreground-secondary leading-relaxed">
                    Court awareness, fast decisions under physical pressure, and team synchronization.
                  </p>
                </div>
                <div className="p-5 bg-surface border border-border rounded-[2px]">
                  <h4 className="font-display text-base font-semibold text-foreground mb-1.5">
                    Avid Traveler
                  </h4>
                  <p className="text-sm text-foreground-secondary leading-relaxed">
                    Curious about how different places operate and finding inspiration in unexpected spaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
