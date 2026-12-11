import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./Button.module.css";

type Variant = "primary" | "accent" | "outline" | "ghost" | "soft" | "danger" | "inverse";
type Size = "sm" | "md" | "lg" | "icon" | "icon-sm";

interface SharedProps {
  variant?: Variant;
  size?: Size;
  full?: boolean;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
}

export type ButtonProps = SharedProps & ButtonHTMLAttributes<HTMLButtonElement>;

const classesFor = ({ variant = "primary", size = "md", full, className }: SharedProps) =>
  cn(styles.button, styles[variant], styles[size], full && styles.full, className);

export function Button({
  variant,
  size,
  full,
  loading,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={classesFor({ variant, size, full, className })}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <LoaderCircle size={16} className="spin" aria-hidden /> : null}
      <span>{children}</span>
    </button>
  );
}

export type ButtonLinkProps = SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function ButtonLink({
  href,
  variant,
  size,
  full,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link href={href} className={classesFor({ variant, size, full, className })} {...props}>
      {children}
    </Link>
  );
}
