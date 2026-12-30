import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonBaseProps {
  variant?: "primary" | "outline" | "dark" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  external?: boolean;
};

const variantClasses: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  primary:
    "bg-ink text-paper border border-ink hover:bg-accent hover:border-accent",
  outline:
    "bg-transparent text-ink border border-rule-strong hover:border-ink hover:bg-ink hover:text-paper",
  dark:
    "bg-paper text-obsidian border border-paper hover:bg-accent hover:text-paper hover:border-accent",
  accent:
    "bg-accent text-paper border border-accent hover:bg-accent-hover hover:border-accent-hover",
  ghost:
    "bg-transparent text-ink border border-transparent hover:text-accent px-0",
};

const sizeClasses: Record<NonNullable<ButtonBaseProps["size"]>, string> = {
  sm: "min-h-10 px-4 py-2 text-xs tracking-[0.06em]",
  md: "min-h-12 px-6 py-3 text-xs tracking-[0.08em]",
  lg: "min-h-14 px-8 py-4 text-sm tracking-[0.06em]",
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    className,
    children,
  } = props;

  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-none font-mono uppercase transition-colors duration-300 ease-out cursor-pointer whitespace-nowrap select-none disabled:opacity-50 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {inner}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    withArrow: _w,
    className: _c,
    children: _ch,
    href: _h,
    ...rest
  } = props;
  void _v; void _s; void _w; void _c; void _ch; void _h;

  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}
