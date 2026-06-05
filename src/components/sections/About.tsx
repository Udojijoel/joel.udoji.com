import { about } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BadgeGreen } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <section id="about" className="relative px-8 py-24" style={{ backgroundColor: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(100,90,80,0.14) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="max-w-5xl mx-auto relative z-10">
        <Reveal><SectionLabel>About</SectionLabel></Reveal>
        <Reveal delay={50}>
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.1] tracking-[-0.02em] mb-5" style={{ color: "var(--ink)" }}>
                {about.heading.split("founder's mindset").map((part, i) =>
                  i === 0 ? <span key={i}>{part}<em>founder&apos;s mindset</em></span> : <span key={i}>{part}</span>
                )}
              </h2>
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-[0.95rem] leading-[1.85] mb-5" style={{ color: "var(--ink-2)" }} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              <div className="flex gap-3 flex-wrap mt-8">
                <Button href="#projects">See my work ↗</Button>
                <Button href="#contact" variant="outline">Let&apos;s talk</Button>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {about.details.map(({ key, value }) => (
                <div key={key} className="flex items-center justify-between px-4 py-3.5 rounded-xl transition-all hover:border-border-2" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
                  <span className="text-[0.75rem]" style={{ color: "var(--ink-3)" }}>{key}</span>
                  <span className="text-[0.82rem] font-medium" style={{ color: "var(--ink)" }}>
                    {value === "open" ? <BadgeGreen>Open to work</BadgeGreen> : value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
