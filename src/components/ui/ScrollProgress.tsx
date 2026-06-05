"use client";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      className="fixed top-0 left-0 h-[1.5px] bg-ink z-[9998] transition-[width] duration-75"
      style={{ width: `${progress}%` }}
    />
  );
}
