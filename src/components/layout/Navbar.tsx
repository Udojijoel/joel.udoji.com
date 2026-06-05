"use client";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(242,237,230,0.88)] backdrop-blur-xl border-b border-border">
      <div className="max-w-5xl mx-auto px-8 h-14 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl text-ink">
          {siteConfig.name}
        </Link>

        <ul className="hidden md:flex items-center list-none">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-ink-3 text-sm px-3.5 py-1.5 rounded-md transition-all hover:text-ink hover:bg-black/5"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className="text-sm font-medium text-white bg-ink px-4 py-2 rounded-lg hover:opacity-80 transition-opacity"
        >
          Get in touch
        </Link>
      </div>
    </nav>
  );
}
