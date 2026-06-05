"use client";
import { siteConfig, stats } from "@/lib/data";
import { BadgeGreen } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useEffect, useState } from "react";

const roles = [
  "Full-Stack Developer",
  "AI Systems Engineer",
  "Blockchain Developer",
  "Backend Architect",
  "React / Next.js Dev",
];

function useTyping(words: string[]) {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wi];
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next.length === word.length) setTimeout(() => setDeleting(true), 1800);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next.length === 0) { setDeleting(false); setWi((p) => (p + 1) % words.length); }
      }
    }, deleting ? 55 : 90);
    return () => clearTimeout(timeout);
  }, [text, deleting, wi, words]);

  return text;
}

export function Hero() {
  const typed = useTyping(roles);

  return (
    <section id="home" className="relative min-h-screen flex items-center px-8 pt-28 pb-20 overflow-hidden" style={{ backgroundColor: "var(--surface)" }}>
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(100,90,80,0.18) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "radial-gradient(ellipse 85% 75% at 50% 50%, black 30%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 50%, black 30%, transparent 100%)" }} />
      {/* Blobs */}
      <div className="absolute -top-24 -right-16 w-[560px] h-[560px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(210,185,155,0.38) 0%, transparent 65%)" }} />
      <div className="absolute -bottom-20 -left-16 w-[440px] h-[440px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(180,160,135,0.25) 0%, transparent 65%)" }} />
      {/* Hatch corner */}
      <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(-45deg, rgba(150,130,110,0.07) 0px, rgba(150,130,110,0.07) 1px, transparent 1px, transparent 14px)", maskImage: "radial-gradient(circle at top right, black 0%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle at top right, black 0%, transparent 70%)" }} />

      <div className="max-w-5xl mx-auto w-full grid md:grid-cols-[1fr_340px] gap-16 items-center relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-7">
            <span className="w-[7px] h-[7px] rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono text-[0.78rem] tracking-[0.05em]" style={{ color: "var(--ink-3)" }}>Available for new projects</span>
          </div>

          <h1 className="font-serif leading-[1.02] tracking-[-0.02em]" style={{ fontSize: "clamp(3.5rem,7vw,5.5rem)", color: "var(--ink)" }}>
            Joel<br /><em style={{ color: "var(--ink-3)" }}>Udoji</em>
          </h1>

          <p className="text-[1.05rem] font-light mt-3.5 tracking-[-0.01em]" style={{ color: "var(--ink-3)" }}>
            <span className="font-medium" style={{ color: "var(--ink)" }}>{typed}</span>
            <span className="inline-block w-[2px] h-[1em] align-middle ml-0.5 animate-pulse" style={{ backgroundColor: "var(--ink-3)" }} />
          </p>

          <p className="text-[0.975rem] leading-[1.85] max-w-[480px] mt-5" style={{ color: "var(--ink-3)" }}>{siteConfig.tagline}</p>

          <div className="flex gap-3 mt-9 flex-wrap">
            <Button href="#projects">View projects ↗</Button>
            <Button href="#contact" variant="outline">Get in touch</Button>
            <Button href={siteConfig.resumeUrl} variant="outline" external>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Résumé
            </Button>
          </div>
        </div>

        {/* Card */}
        <div className="hidden md:block rounded-2xl p-7 relative overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
          <div className="w-14 h-14 rounded-[14px] flex items-center justify-center mb-5 font-serif text-[1.4rem] text-white" style={{ backgroundColor: "var(--ink)" }}>JU</div>
          <p className="font-serif text-[1.2rem]" style={{ color: "var(--ink)" }}>Joel Udoji</p>
          <p className="text-[0.78rem] mt-0.5 mb-5" style={{ color: "var(--ink-3)" }}>Software Engineer</p>

          {[
            { label: "Status", value: <BadgeGreen>Available</BadgeGreen> },
            { label: "Location", value: siteConfig.location },
            { label: "Specialty", value: "Full-Stack · AI · Web3" },
            { label: "Email", value: siteConfig.email },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2.5" style={{ borderTop: "1px solid var(--border)" }}>
              <span className="text-[0.75rem]" style={{ color: "var(--ink-4)" }}>{label}</span>
              <span className="text-[0.8rem] font-medium" style={{ color: "var(--ink)" }}>{value}</span>
            </div>
          ))}

          <div className="flex mt-5 pt-5" style={{ borderTop: "1px solid var(--border)" }}>
            {stats.map((s, i) => (
              <div key={s.label} className={`flex-1 text-center ${i > 0 ? "border-l" : ""}`} style={{ borderColor: "var(--border)" }}>
                <p className="font-serif text-[1.85rem] leading-none" style={{ color: "var(--ink)" }}>{s.value}</p>
                <p className="font-mono text-[0.68rem] mt-1 tracking-[0.04em]" style={{ color: "var(--ink-4)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
