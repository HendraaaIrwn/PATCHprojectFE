import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn("resize-none bg-transparent text-base leading-6 text-[#1d1d1f] outline-none placeholder:text-[#707070] disabled:cursor-not-allowed disabled:opacity-50", className)}
      {...props}
    />
  );
}
