export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.68rem] text-ink-4 tracking-[0.12em] uppercase mb-2.5">
      {children}
    </p>
  );
}
