export function BadgeGreen({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-800 border border-green-200 rounded-full px-2.5 py-0.5 text-[0.7rem] font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
      {children}
    </span>
  );
}
