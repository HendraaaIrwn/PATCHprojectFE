import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/utils";

type CardSurface = "white" | "fog" | "dark";

type CardProps = ComponentProps<"section"> & {
  children: ReactNode;
  surface?: CardSurface;
};

const surfaces: Record<CardSurface, string> = {
  white: "border-[#e8e8ed] bg-white text-[#1d1d1f]",
  fog: "border-[#e8e8ed] bg-[#f5f5f7] text-[#1d1d1f]",
  dark: "border-[#1d1d1f] bg-[#1d1d1f] text-white",
};

export function Card({ children, surface = "white", className, ...props }: CardProps) {
  return (
    <section className={cn("rounded-[28px] border", surfaces[surface], className)} {...props}>
      {children}
    </section>
  );
}

export function CardContent({ children, className, ...props }: ComponentProps<"div"> & { children: ReactNode }) {
  return (
    <div className={cn("p-5", className)} {...props}>
      {children}
    </div>
  );
}
