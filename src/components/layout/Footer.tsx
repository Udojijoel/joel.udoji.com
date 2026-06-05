import { siteConfig } from "@/lib/data";
import Link from "next/link";

const links = ["About", "Projects", "Journey", "Contact"];

export function Footer() {
  return (
    <footer className="relative bg-ink text-white py-11 px-8 overflow-hidden">
      {/* dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-6 relative z-10">
        <p className="font-serif text-lg">{siteConfig.name}</p>
        <ul className="flex gap-7 list-none">
          {links.map((l) => (
            <li key={l}>
              <Link
                href={`#${l.toLowerCase()}`}
                className="text-white/40 text-sm hover:text-white transition-colors"
              >
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-mono text-[0.72rem] text-white/28">
          © {new Date().getFullYear()} Dev Joel
        </p>
      </div>
    </footer>
  );
}
