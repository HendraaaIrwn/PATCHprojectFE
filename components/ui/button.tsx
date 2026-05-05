import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "secondary" | "chip" | "danger" | "ghost";
type ButtonSize = "default" | "icon" | "sm";

type ButtonProps = ComponentProps<"button"> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variants: Record<ButtonVariant, string> = {
  primary: "border border-[#0071e3] bg-[#0071e3] text-white hover:bg-[#0077ed] focus-visible:outline-[#0071e3]",
  secondary: "border border-[#d2d2d7] bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] focus-visible:outline-[#1d1d1f]",
  chip: "bg-[rgba(210,210,215,0.64)] text-[#1d1d1f] backdrop-blur-[20px] hover:bg-[#dcdce1] focus-visible:outline-[#1d1d1f]",
  danger: "border border-[#d2d2d7] bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] focus-visible:outline-[#1d1d1f]",
  ghost: "text-[#1d1d1f] hover:bg-white/70 focus-visible:outline-[#1d1d1f]",
};

const sizes: Record<ButtonSize, string> = {
  default: "min-h-9 px-4 py-2",
  icon: "h-10 w-10 p-0",
  sm: "min-h-8 px-3 py-1.5",
};

export function Button({ children, variant = "primary", size = "default", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium tracking-[-0.003em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
