import type { ReactNode } from "react";
import { FileCode2 } from "lucide-react";
import { Input } from "../components/ui/input";

type SectionHeadingProps = {
  title: string;
  action?: ReactNode;
};

export function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xl font-semibold leading-tight tracking-[-0.36px] text-[#1d1d1f]">{title}</h2>
      {action}
    </div>
  );
}

type StatusLineProps = {
  label: string;
  value: string;
  tone?: "light" | "dark";
};

export function StatusLine({ label, value, tone = "light" }: StatusLineProps) {
  const styles =
    tone === "dark"
      ? "border border-white/10 bg-white/10 text-white"
      : "border border-[#e8e8ed] bg-[#f5f5f7] text-[#1d1d1f]";

  return (
    <div className={`flex items-center justify-between gap-3 rounded-[18px] px-3 py-2 text-sm ${styles}`}>
      <span className="text-inherit opacity-70">{label}</span>
      <span className="font-semibold text-inherit">{value}</span>
    </div>
  );
}

type FieldProps = {
  label: string;
  placeholder: string;
  icon?: ReactNode;
  secure?: boolean;
};

export function Field({ label, placeholder, icon, secure = false }: FieldProps) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-semibold tracking-[-0.003em] text-[#1d1d1f]">{label}</div>
      <div className="flex min-h-11 items-center gap-2 rounded-[16px] border border-[#e8e8ed] bg-[#f5f5f7] px-3 transition focus-within:border-[#1d1d1f]">
        {icon && <span className="text-[#474747]">{icon}</span>}
        <Input type={secure ? "password" : "text"} placeholder={placeholder} />
      </div>
    </label>
  );
}

type FileRowProps = {
  path: string;
  additions: string;
  deletions: string;
};

export function FileRow({ path, additions, deletions }: FileRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[18px] border border-[#e8e8ed] bg-[#f5f5f7] p-3">
      <div className="flex min-w-0 items-center gap-2">
        <FileCode2 size={16} className="shrink-0 text-[#474747]" />
        <span className="truncate font-medium text-[#1d1d1f]">{path}</span>
      </div>
      <div className="flex shrink-0 gap-2 text-xs font-semibold text-[#1d1d1f]">
        <span>{additions}</span>
        <span>{deletions}</span>
      </div>
    </div>
  );
}
