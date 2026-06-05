import { projects } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";

export function Projects() {
  return (
    <section id="projects" className="relative px-8 py-24" style={{ backgroundColor: "var(--surface-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      {/* Crosshatch */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(130,110,90,0.055) 0px, rgba(130,110,90,0.055) 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, rgba(130,110,90,0.055) 0px, rgba(130,110,90,0.055) 1px, transparent 1px, transparent 32px)" }} />
      <div className="max-w-5xl mx-auto relative z-10">
        <Reveal><SectionLabel>Projects</SectionLabel></Reveal>
        <Reveal delay={50}><h2 className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.1] tracking-[-0.02em] mb-0" style={{ color: "var(--ink)" }}>Selected work</h2></Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col">
            {projects.map((p) => (
              <div key={p.num} className="group grid md:grid-cols-[1fr_auto] items-start gap-8 py-8" style={{ borderTop: "1px solid var(--border)" }}>
                <div>
                  <p className="font-mono text-[0.7rem] mb-2" style={{ color: "var(--ink-4)" }}>{p.num}</p>
                  <h3 className="font-serif text-[1.3rem] mb-2 tracking-[-0.01em]" style={{ color: "var(--ink)" }}>{p.title}</h3>
                  <p className="text-[0.875rem] leading-[1.75] max-w-[520px] mb-3.5" style={{ color: "var(--ink-3)" }}>{p.description}</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono text-[0.67rem] rounded px-2 py-0.5" style={{ color: "var(--ink-3)", backgroundColor: "rgba(0,0,0,0.04)", border: "1px solid var(--border)" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2 items-end shrink-0">
                  <Link href={p.github} target="_blank" className="flex items-center gap-1 text-[0.78rem] transition-colors hover:text-ink whitespace-nowrap" style={{ color: "var(--ink-3)" }}>
                    GitHub <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform inline-block">↗</span>
                  </Link>
                  <Link href={p.demo} target="_blank" className="flex items-center gap-1 text-[0.78rem] transition-colors hover:text-ink whitespace-nowrap" style={{ color: "var(--ink-3)" }}>
                    Live demo <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform inline-block">↗</span>
                  </Link>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
