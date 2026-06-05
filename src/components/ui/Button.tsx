import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "outline";
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export function Button({
  href,
  onClick,
  variant = "dark",
  children,
  className,
  external,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer";
  const styles = {
    dark: "bg-ink text-white hover:opacity-80",
    outline:
      "bg-transparent text-ink border border-border-2 hover:bg-bg-warm hover:border-ink",
  };
  const cn = clsx(base, styles[variant], className);

  if (href) {
    return (
      <Link
        href={href}
        className={cn}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }
  return (
    <button onClick={onClick} className={cn}>
      {children}
    </button>
  );
}
