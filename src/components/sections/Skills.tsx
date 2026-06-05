import { skills } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Skills() {
  return (
    <section id="skills" className="relative px-8 py-24" style={{ backgroundColor: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      {/* Hatch lines */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(60deg, rgba(140,120,100,0.055) 0px, rgba(140,120,100,0.055) 1px, transparent 1px, transparent 18px)" }} />
      <div className="max-w-5xl mx-auto relative z-10">
        <Reveal><SectionLabel>Skills</SectionLabel></Reveal>
        <Reveal delay={50}><h2 className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.1] tracking-[-0.02em] mb-12" style={{ color: "var(--ink)" }}>Technical stack</h2></Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col gap-7">
            {skills.map((row) => (
              <div key={row.label} className="flex gap-6 items-baseline">
                <span className="font-mono text-[0.68rem] tracking-[0.08em] uppercase w-[88px] shrink-0 pt-0.5" style={{ color: "var(--ink-4)" }}>{row.label}</span>
                <div className="flex flex-wrap gap-1.5">
                  {row.items.map((item) => {
                    const isHi = row.highlight.includes(item);
                    return (
                      <span key={item} className="rounded-full px-3 py-1 text-[0.8rem] transition-all duration-150 cursor-default hover:!bg-ink hover:!text-white hover:!border-ink"
                        style={{ backgroundColor: isHi ? "var(--ink)" : "var(--card)", color: isHi ? "#fff" : "var(--ink-2)", border: `1px solid ${isHi ? "var(--ink)" : "var(--border)"}` }}>
                        {item}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
