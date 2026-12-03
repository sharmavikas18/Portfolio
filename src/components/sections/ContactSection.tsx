"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, Send, Copy, Check, ArrowUpRight, Terminal } from "lucide-react";
import { soundFX } from "@/lib/sound";
import { PERSONAL_INFO } from "@/lib/data";

interface ContactSectionProps {
  onOpenTerminal: () => void;
}

export default function ContactSection({ onOpenTerminal }: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(PERSONAL_INFO.email);
    } catch {
      // fallback
    }
    soundFX.playSuccess();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    soundFX.playClick(700);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "cd2e4673-b5cf-40a3-a93b-c3accfa67749",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Message from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        soundFX.playSuccess();
        setFormData({ name: "", email: "", message: "" });
      } else {
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=Message from ${formData.name}&body=${encodeURIComponent(formData.message)}`;
      }
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=Message from ${formData.name}&body=${encodeURIComponent(formData.message)}`;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-background text-foreground border-t border-border scroll-mt-16">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Closing Statement & Direct Channels */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="section-label block mb-4">09 / Contact</span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06]">
                Have something interesting to build? Let&apos;s make it happen.
              </h2>
            </div>

            <p className="text-base text-foreground-secondary leading-relaxed max-w-lg">
              Whether you are looking for a dedicated full-stack engineer, collaborating on open-source systems, or building a focused product, my inbox is open.
            </p>

            {/* Direct Email Row */}
            <div className="p-4 bg-surface border border-border flex flex-wrap items-center justify-between gap-4 rounded-[2px]">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-foreground shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-foreground-muted uppercase tracking-wider block">
                    Direct Email
                  </span>
                  <span className="text-sm font-mono text-foreground select-all break-all">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-2 border border-border bg-background-secondary hover:border-foreground text-xs font-mono text-foreground inline-flex items-center gap-1.5 transition-colors rounded-[2px] shrink-0"
                title="Copy email address"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* External Channels & Terminal Trigger */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick(650)}
                className="px-4 py-2.5 bg-surface border border-border hover:border-foreground text-xs font-mono text-foreground inline-flex items-center gap-2 transition-colors rounded-[2px]"
              >
                <Github className="w-4 h-4" />
                <span>github.com/sharmavikas18</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-foreground-muted" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFX.playClick(650)}
                className="px-4 py-2.5 bg-surface border border-border hover:border-foreground text-xs font-mono text-foreground inline-flex items-center gap-2 transition-colors rounded-[2px]"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-foreground-muted" />
              </a>

              <button
                type="button"
                onClick={() => {
                  soundFX.playClick(700);
                  onOpenTerminal();
                }}
                className="px-4 py-2.5 bg-surface border border-border hover:border-foreground text-xs font-mono text-foreground-secondary hover:text-foreground inline-flex items-center gap-2 transition-colors rounded-[2px]"
              >
                <Terminal className="w-4 h-4" />
                <span>Open VikasOS</span>
              </button>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-6">
            <div className="bg-surface border border-border p-6 sm:p-8 rounded-[2px]">
              <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                Send a Message
              </h3>
              <p className="text-xs font-mono text-foreground-secondary mb-6 pb-6 border-b border-border">
                Delivered directly to my personal inbox. Typical response within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 bg-background-secondary border border-border text-center space-y-3 rounded-[2px]">
                  <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center mx-auto rounded-[2px]">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-foreground">
                    Message Received
                  </h4>
                  <p className="text-xs font-mono text-foreground-secondary">
                    Thank you for reaching out. I will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-mono text-foreground underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-foreground-secondary mb-2 uppercase tracking-wider"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ada Lovelace"
                      className="w-full px-4 py-3 bg-background-secondary border border-border focus:border-foreground text-sm text-foreground placeholder-foreground-muted outline-none font-mono transition-colors rounded-[2px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-foreground-secondary mb-2 uppercase tracking-wider"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ada@computing.org"
                      className="w-full px-4 py-3 bg-background-secondary border border-border focus:border-foreground text-sm text-foreground placeholder-foreground-muted outline-none font-mono transition-colors rounded-[2px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-foreground-secondary mb-2 uppercase tracking-wider"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Vikas, I'd love to collaborate on..."
                      className="w-full px-4 py-3 bg-background-secondary border border-border focus:border-foreground text-sm text-foreground placeholder-foreground-muted outline-none font-mono transition-colors resize-none rounded-[2px]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-foreground text-background font-mono text-xs uppercase tracking-[0.12em] font-semibold flex items-center justify-center gap-2 hover:opacity-85 transition-opacity disabled:opacity-50 rounded-[2px]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
