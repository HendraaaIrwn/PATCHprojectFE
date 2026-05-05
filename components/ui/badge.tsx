import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/utils";

type BadgeVariant = "default" | "inverse" | "muted";

type BadgeProps = ComponentProps<"span"> & {
  children: ReactNode;
  variant?: BadgeVariant;
  tone?: BadgeVariant;
};

const variants: Record<BadgeVariant, string> = {
  default: "border border-[#e8e8ed] bg-[#f5f5f7] text-[#1d1d1f]",
  inverse: "bg-[#1d1d1f] text-white",
  muted: "border border-[#e8e8ed] bg-white/80 text-[#707070]",
};

export function Badge({ children, variant, tone, className, ...props }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold tracking-[-0.003em]", variants[variant ?? tone ?? "default"], className)}
      {...props}
    >
      {children}
    </span>
  );
}
