"use client";
import { siteConfig } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useState } from "react";

const socials = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: (
      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/Udojijoel",
    href: siteConfig.github,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/Joel-Udoji",
    href: siteConfig.linkedin,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    value: "@joel_udoji",
    href: siteConfig.twitter,
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  const inputStyle = {
    width: "100%",
    backgroundColor: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "0.7rem 0.9rem",
    color: "var(--ink)",
    fontFamily: "inherit",
    fontSize: "0.875rem",
    outline: "none",
    resize: "none" as const,
    transition: "border-color 0.15s",
  };

  return (
    <section
      id="contact"
      className="relative px-8 py-24"
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Diagonal hatch */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-55deg, rgba(140,120,100,0.05) 0px, rgba(140,120,100,0.05) 1px, transparent 1px, transparent 20px)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <Reveal><SectionLabel>Contact</SectionLabel></Reveal>
        <Reveal delay={50}>
          <h2
            className="font-serif leading-[1.1] tracking-[-0.02em] mb-12"
            style={{ fontSize: "clamp(1.9rem,4vw,2.8rem)", color: "var(--ink)" }}
          >
            Let&apos;s build something
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid md:grid-cols-2 gap-20 items-start">
            {/* Left — info */}
            <div>
              <p className="text-[0.95rem] leading-[1.82] mb-8" style={{ color: "var(--ink-2)" }}>
                Whether you have a project in mind, an opportunity to discuss, or just want to talk
                tech — I&apos;m always open to a good conversation. I typically respond within 24 hours.
              </p>
              <div className="flex flex-col gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-xl transition-all"
                    style={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      color: "var(--ink)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                      (e.currentTarget as HTMLElement).style.backgroundColor = "var(--bg-warm)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                      (e.currentTarget as HTMLElement).style.backgroundColor = "var(--card)";
                    }}
                  >
                    <span className="flex items-center gap-3 text-[0.875rem]" style={{ color: "var(--ink-3)" }}>
                      {s.icon}
                      <strong style={{ color: "var(--ink)" }}>{s.label}</strong> · {s.value}
                    </span>
                    <span style={{ color: "var(--ink-4)" }}>↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((f) => (
                <div key={f.id}>
                  <label
                    htmlFor={f.id}
                    className="block font-mono text-[0.67rem] tracking-[0.08em] uppercase mb-1.5"
                    style={{ color: "var(--ink-4)" }}
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id as keyof typeof form]}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--ink)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[0.67rem] tracking-[0.08em] uppercase mb-1.5"
                  style={{ color: "var(--ink-4)" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell me about your project or opportunity…"
                  value={form.message}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "var(--ink)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>

              {/* Error message */}
              {status === "error" && (
                <p className="text-[0.8rem] text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-all duration-150 disabled:opacity-70"
                style={{
                  backgroundColor:
                    status === "sent" ? "#15803d" : "var(--ink)",
                  cursor: status === "sending" ? "wait" : "pointer",
                }}
              >
                {status === "idle" && "Send message →"}
                {status === "sending" && (
                  <>
                    <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                    Sending…
                  </>
                )}
                {status === "sent" && "✓ Message sent!"}
                {status === "error" && "Try again →"}
              </button>

              {status === "sent" && (
                <p className="text-[0.8rem]" style={{ color: "var(--ink-3)" }}>
                  Thanks! I&apos;ll get back to you within 24 hours.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
