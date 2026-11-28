import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "light" | "outline-dark" | "outline-light" | "ghost";

const variants: Record<Variant, string> = {
  // Near-black pill.
  primary: "bg-night text-white",
  // White pill with dark text, for dark backgrounds.
  light: "bg-surface text-ink",
  // Transparent with a pale border, for dark backgrounds.
  "outline-dark": "border border-line-soft text-white",
  // White with a grey border, for light backgrounds.
  "outline-light": "border border-line bg-surface text-night",
  // Text only, used for nav links over the hero.
  ghost: "text-white",
};

type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

/**
 * Pill link-button. On hover a band sweeps across with a difference blend,
 * which inverts whatever is underneath, so it works on every variant.
 */
export function Button({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const sizes = size === "lg" ? "h-14 px-7" : "h-[45px] px-5";
  return (
    <Link
      href={href}
      className={`group rounded-pill t-small relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap ${sizes} ${variants[variant]} ${className}`}
      {...rest}
    >
      <span className="relative z-0">{children}</span>
      {arrow && <ArrowRight aria-hidden className="relative z-0 size-4" />}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[3%] -left-[3px] z-10 h-[108%] w-0 bg-white mix-blend-difference transition-[width] duration-500 ease-out group-hover:w-[108%] motion-reduce:transition-none"
      />
    </Link>
  );
}
