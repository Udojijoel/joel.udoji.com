import { journey } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Journey() {
  return (
    <section id="journey" className="relative px-8 py-24" style={{ backgroundColor: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(100,90,80,0.13) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
      <div className="max-w-5xl mx-auto relative z-10">
        <Reveal><SectionLabel>Journey</SectionLabel></Reveal>
        <Reveal delay={50}><h2 className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.1] tracking-[-0.02em] mb-0" style={{ color: "var(--ink)" }}>How I got here</h2></Reveal>
        <Reveal delay={100}>
          <div className="flex flex-col">
            {journey.map((item) => (
              <div key={item.title} className="grid md:grid-cols-[120px_1fr] gap-8 py-8" style={{ borderTop: "1px solid var(--border)" }}>
                <p className="font-mono text-[0.72rem] pt-0.5" style={{ color: "var(--ink-4)" }}>{item.period}</p>
                <div>
                  <p className="font-semibold text-[0.95rem] mb-1" style={{ color: "var(--ink)" }}>{item.title}</p>
                  <p className="text-[0.8rem] mb-2.5" style={{ color: "#2563eb" }}>{item.org}</p>
                  <p className="text-[0.86rem] leading-[1.78]" style={{ color: "var(--ink-3)" }}>{item.description}</p>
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
