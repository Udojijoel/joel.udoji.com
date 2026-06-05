import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joel Udoji — Full-Stack Developer · AI & Blockchain Developer",
  description:
    "I am a full-stack software engineer specialising in web applications, AI systems, and blockchain solutions.",
  openGraph: {
    title: "Joel Udoji — Full-Stack Developer",
    description: "Building scalable web apps, AI systems, and blockchain-powered solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joel Udoji — Full-Stack Developer",
    description: "Building scalable web apps, AI systems, and blockchain-powered solutions.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
