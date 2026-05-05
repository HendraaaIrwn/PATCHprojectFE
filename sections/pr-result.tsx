import { ExternalLink, GitPullRequest } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { SectionHeading, StatusLine } from "./shared";

export function PRResult() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
      <Card className="p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#1d1d1f] text-white">
              <GitPullRequest size={26} />
            </div>
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.6px] text-[#1d1d1f]">PR berhasil dibuat</h2>
            <p className="mt-3 max-w-xl text-base leading-6 tracking-[-0.006em] text-[#474747]">
              Branch <strong>patch/task-102</strong> sudah dibuat dan pull request siap ditinjau di GitHub.
            </p>
          </div>
          <Badge tone="inverse">ready</Badge>
        </div>

        <div className="mt-6 rounded-[22px] border border-[#e8e8ed] bg-[#f5f5f7] p-4">
          <div className="text-sm font-semibold text-[#1d1d1f]">PR URL</div>
          <div className="mt-2 flex items-center justify-between gap-3 rounded-full border border-[#e8e8ed] bg-white px-4 py-3 text-sm text-[#1d1d1f]">
            <span className="truncate">github.com/user/fastapi-auth-app/pull/42</span>
            <ExternalLink size={16} />
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <SectionHeading title="Verification" />
        <div className="mt-5 space-y-3">
          <StatusLine label="pytest" value="passed" />
          <StatusLine label="ruff" value="passed" />
          <StatusLine label="Langfuse trace" value="saved" />
        </div>
      </Card>
    </div>
  );
}
