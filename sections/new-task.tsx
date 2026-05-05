import { GitBranch, Play } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Textarea } from "../components/ui/textarea";
import type { SetActiveProps } from "../wireframe-data";
import { Field, SectionHeading } from "./shared";

export function NewTask({ setActive }: SetActiveProps) {
  return (
    <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
      <Card className="p-5">
        <SectionHeading title="Task Configuration" />
        <div className="mt-5 space-y-4">
          <Field label="Repository" placeholder="fastapi-auth-app" />
          <Field label="Target Branch" placeholder="main" icon={<GitBranch size={16} />} />
          <Field label="Setup Command Override" placeholder="Optional" />
          <Field label="Test Command Override" placeholder="uv run pytest" />
          <Field label="Lint Command Override" placeholder="uv run ruff check ." />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex min-h-14 items-center justify-between gap-3 border-b border-[#e8e8ed] px-5">
          <SectionHeading title="Instruction" />
          <Badge>draft</Badge>
        </div>
        <Textarea
          className="h-[360px] w-full resize-none bg-white p-5 text-base leading-7 tracking-[-0.006em] text-[#1d1d1f] outline-none placeholder:text-[#707070]"
          defaultValue={"Tambahkan unit test untuk endpoint login. Pastikan test dapat dijalankan dengan pytest. Jangan ubah logic utama jika tidak perlu."}
        />
        <div className="flex justify-end gap-3 border-t border-[#e8e8ed] bg-[#f5f5f7] px-5 py-4">
          <Button variant="secondary" onClick={() => setActive("dashboard")}>Save Draft</Button>
          <Button onClick={() => setActive("run")}>
            <Play size={15} />
            Create Agent Run
          </Button>
        </div>
      </Card>
    </div>
  );
}
