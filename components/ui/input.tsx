import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn("w-full bg-transparent text-sm text-[#1d1d1f] outline-none placeholder:text-[#707070] disabled:cursor-not-allowed disabled:opacity-50", className)}
      {...props}
    />
  );
}
