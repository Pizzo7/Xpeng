import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "solid";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-mist text-white hover:opacity-85 border border-mist",
  secondary:
    "bg-transparent text-mist border border-mist hover:bg-mist hover:text-white",
  ghost: "bg-transparent text-mist hover:bg-surface-hover border border-transparent",
  solid: "bg-mist text-white border border-white hover:opacity-90",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

interface SharedProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

interface ButtonAsButton
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: undefined;
}

interface ButtonAsLink extends SharedProps {
  href: string;
}

/** Site button. Grows a little on hover and shrinks when pressed (.press in globals.css). */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold tracking-[0.04em] transition-colors duration-300 ease-premium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist disabled:opacity-50 disabled:pointer-events-none",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(" ");

  if (props.href !== undefined) {
    return (
      <div className="press inline-flex">
        <Link href={props.href} className={classes}>
          {children}
        </Link>
      </div>
    );
  }

  const { type = "button", ...rest } = props as ButtonAsButton;
  return (
    <div className={`inline-flex ${rest.disabled ? "" : "press"}`}>
      <button type={type} className={classes} {...rest}>
        {children}
      </button>
    </div>
  );
}
