import React, { type ReactElement, type ReactNode, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock3,
  ExternalLink,
  FileCode2,
  FolderGit,
  GitBranch,
  GitPullRequest,
  Menu,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Terminal,
  XCircle,
  type LucideProps,
} from "lucide-react";

const screens = [
  { id: "dashboard", label: "Dashboard" },
  { id: "repo", label: "Repository" },
  { id: "task", label: "New Task" },
  { id: "run", label: "Agent Run" },
  { id: "diff", label: "Diff Review" },
  { id: "pr", label: "PR Result" },
] as const;

type ScreenId = (typeof screens)[number]["id"];
type SetActive = (screen: ScreenId) => void;
type BadgeTone = "default" | "inverse" | "muted";
type ButtonVariant = "primary" | "secondary" | "chip" | "danger";

const repoRows = [
  { name: "fastapi-auth-app", branch: "main", status: "Ready", lang: "Python" },
  { name: "patch-web", branch: "develop", status: "Indexed", lang: "React" },
  { name: "mini-ecommerce-api", branch: "main", status: "Ready", lang: "FastAPI" },
];

const recentRuns = [
  { task: "Add unit tests for login endpoint", repo: "fastapi-auth-app", status: "review_required" },
  { task: "Fix navbar responsive bug", repo: "patch-web", status: "verifying" },
  { task: "Refactor product service", repo: "mini-ecommerce-api", status: "pr_created" },
];

const statusSteps = [
  "queued",
  "cloning_repo",
  "indexing",
  "planning",
  "executing",
  "verifying",
  "review_required",
] as const;

const screenMeta: Record<ScreenId, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Operations",
    subtitle: "Repository, run, diff, and PR state in one dense desktop workspace.",
  },
  repo: {
    title: "Repository Setup",
    subtitle: "Connect GitHub repository, branch, credential reference, and verification commands.",
  },
  task: {
    title: "New Coding Task",
    subtitle: "Choose target context and describe the change request.",
  },
  run: {
    title: "Agent Run",
    subtitle: "Track queue, execution, command logs, changed files, and verification.",
  },
  diff: {
    title: "Diff Review",
    subtitle: "Approve or reject generated changes before a pull request is created.",
  },
  pr: {
    title: "PR Result",
    subtitle: "Final branch, verification, and pull request output.",
  },
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
};

function Badge({ children, tone = "default" }: BadgeProps) {
  const styles: Record<BadgeTone, string> = {
    default: "bg-[#efefef] text-black",
    inverse: "bg-black text-white",
    muted: "bg-white text-[#4b4b4b] shadow-[inset_0_0_0_1px_#000]",
  };

  return <span className={`inline-flex min-h-8 items-center rounded-full px-3 text-xs font-medium ${styles[tone]}`}>{children}</span>;
}

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

function Button({ children, variant = "primary", className = "", onClick }: ButtonProps) {
  const styles: Record<ButtonVariant, string> = {
    primary: "bg-black text-white hover:bg-[#1f1f1f] focus:shadow-[inset_0_0_0_2px_#fff]",
    secondary: "bg-white text-black hover:bg-[#e2e2e2] shadow-[inset_0_0_0_1px_#000]",
    chip: "bg-[#efefef] text-black hover:bg-[#e2e2e2] active:shadow-[inset_0_0_0_999px_rgba(0,0,0,0.08)]",
    danger: "bg-white text-black hover:bg-[#e2e2e2] shadow-[inset_0_0_0_1px_#000]",
  };

  return (
    <button
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

type CardProps = {
  children: ReactNode;
  className?: string;
};

function Card({ children, className = "" }: CardProps) {
  return <section className={`rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] ${className}`}>{children}</section>;
}

type ActiveScreenProps = {
  active: ScreenId;
  setActive: SetActive;
};

function AppShell({ active, setActive, children }: ActiveScreenProps & { children: ReactNode }) {
  const meta = screenMeta[active];

  return (
    <div className="min-h-screen bg-[#efefef] p-0 text-black md:p-4">
      <div className="mx-auto flex min-h-screen w-full max-w-[1360px] flex-col overflow-hidden bg-white shadow-[0_4px_16px_rgba(0,0,0,0.16)] md:min-h-[calc(100vh-32px)] md:rounded-xl">
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-black bg-white px-4">
          <div className="flex items-center gap-3">
            <div className="flex gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-black" />
              <span className="h-3 w-3 rounded-full bg-[#4b4b4b]" />
              <span className="h-3 w-3 rounded-full bg-[#afafaf]" />
            </div>
            <div className="hidden text-sm font-bold md:block">P.A.T.C.H. Desktop</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#efefef] md:hidden">
              <Menu size={18} />
            </button>
            <Button variant="chip" className="hidden md:inline-flex">
              <Search size={16} />
              Search
            </Button>
            <Button onClick={() => setActive("task")}>
              <Plus size={16} />
              New Task
            </Button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-64 shrink-0 border-r border-black bg-white p-4 md:flex md:flex-col">
            <button onClick={() => setActive("dashboard")} className="mb-5 flex items-center gap-3 text-left">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                <Bot size={20} />
              </span>
              <span>
                <span className="block text-xl font-bold leading-tight">P.A.T.C.H.</span>
                <span className="block text-sm text-[#4b4b4b]">AI Coding Agent</span>
              </span>
            </button>

            <nav className="space-y-2">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => setActive(screen.id)}
                  className={`flex min-h-11 w-full items-center justify-between rounded-full px-4 text-sm font-medium transition ${
                    active === screen.id ? "bg-black text-white" : "bg-[#efefef] text-black hover:bg-[#e2e2e2]"
                  }`}
                >
                  <span>{screen.label}</span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </nav>

            <div className="mt-auto rounded-lg bg-black p-4 text-white">
              <div className="flex items-center gap-2 text-sm font-bold">
                <ShieldCheck size={16} />
                Review gate
              </div>
              <p className="mt-2 text-xs leading-5 text-[#afafaf]">PR is created only after diff approval.</p>
            </div>
          </aside>

          <section className="flex min-w-0 flex-1 flex-col bg-[#efefef]">
            <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-black bg-white px-4 py-3 md:hidden">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => setActive(screen.id)}
                  className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-medium ${
                    active === screen.id ? "bg-black text-white" : "bg-[#efefef] text-black"
                  }`}
                >
                  {screen.label}
                </button>
              ))}
            </div>

            <div className="flex shrink-0 flex-col gap-3 border-b border-black bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold leading-tight md:text-4xl">{meta.title}</h1>
                  <Badge tone="muted">{active}</Badge>
                </div>
                <p className="mt-1 max-w-3xl text-sm leading-5 text-[#4b4b4b]">{meta.subtitle}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="chip" onClick={() => setActive("diff")}>
                  <ShieldCheck size={16} />
                  Review
                </Button>
                <Button variant="secondary" onClick={() => setActive("run")}>
                  <Activity size={16} />
                  Active Run
                </Button>
              </div>
            </div>

            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="min-h-0 flex-1 overflow-auto p-4 md:p-6"
            >
              {children}
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
}

type SetActiveProps = {
  setActive: SetActive;
};

function Dashboard({ setActive }: SetActiveProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Metric icon={<FolderGit />} label="Repositories" value="3" />
        <Metric icon={<Activity />} label="Active Runs" value="2" />
        <Metric icon={<FileCode2 />} label="Diff Ready" value="1" />
        <Metric icon={<GitPullRequest />} label="PR Created" value="7" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-5">
          <SectionHeading title="Repository List" action={<Button variant="chip" onClick={() => setActive("repo")}><Plus size={16} />Add Repo</Button>} />
          <div className="mt-4 divide-y divide-black">
            {repoRows.map((repo) => (
              <button key={repo.name} onClick={() => setActive("repo")} className="flex w-full items-center justify-between gap-4 py-4 text-left">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white">
                    <FolderGit size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-base font-bold text-black">{repo.name}</div>
                    <div className="text-sm text-[#4b4b4b]">Branch: {repo.branch} · {repo.lang}</div>
                  </div>
                </div>
                <Badge tone={repo.status === "Indexed" ? "inverse" : "default"}>{repo.status}</Badge>
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Recent Runs" action={<Button variant="chip" onClick={() => setActive("run")}>View all</Button>} />
          <div className="mt-4 space-y-3">
            {recentRuns.map((run) => (
              <button
                key={run.task}
                onClick={() => setActive(run.status === "review_required" ? "diff" : "run")}
                className="flex w-full items-center justify-between gap-4 rounded-lg bg-[#efefef] p-4 text-left transition hover:bg-[#e2e2e2]"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-black">{run.task}</div>
                  <div className="mt-1 text-sm text-[#4b4b4b]">{run.repo}</div>
                </div>
                <Badge tone={run.status === "review_required" ? "inverse" : "default"}>{run.status}</Badge>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <SectionHeading title="Current Route" action={<Badge tone="inverse">verifying</Badge>} />
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <RouteStep label="Repo indexed" value="fastapi-auth-app" active />
          <RouteStep label="Agent verifying" value="pytest + ruff" active />
          <RouteStep label="Review gate" value="diff approval required" />
        </div>
      </Card>
    </div>
  );
}

type MetricProps = {
  icon: ReactElement<LucideProps>;
  label: string;
  value: string;
};

function Metric({ icon, label, value }: MetricProps) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
        {React.cloneElement(icon, { size: 18 })}
      </div>
      <div className="text-3xl font-bold leading-tight text-black">{value}</div>
      <div className="mt-1 text-sm font-medium text-[#4b4b4b]">{label}</div>
    </Card>
  );
}

type RouteStepProps = {
  label: string;
  value: string;
  active?: boolean;
};

function RouteStep({ label, value, active = false }: RouteStepProps) {
  return (
    <div className="rounded-lg bg-[#efefef] p-4">
      <div className="flex items-center gap-2">
        <span className={`h-3 w-3 rounded-full ${active ? "bg-black" : "bg-[#afafaf]"}`} />
        <span className="text-sm font-bold">{label}</span>
      </div>
      <div className="mt-2 text-sm text-[#4b4b4b]">{value}</div>
    </div>
  );
}

type SectionHeadingProps = {
  title: string;
  action?: ReactNode;
};

function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xl font-bold leading-tight text-black">{title}</h2>
      {action}
    </div>
  );
}

function RepositorySetup({ setActive }: SetActiveProps) {
  return (
    <Card className="mx-auto max-w-5xl p-5 md:p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Repository Name" placeholder="fastapi-auth-app" />
        <Field label="Repository URL" placeholder="git@github.com:user/fastapi-auth-app.git" />
        <Field label="Default Branch" placeholder="main" icon={<GitBranch size={16} />} />
        <Field label="Credential Ref" placeholder="github_token_prod_01" secure />
        <Field label="Setup Command" placeholder="uv sync" />
        <Field label="Test Command" placeholder="uv run pytest" />
        <Field label="Lint Command" placeholder="uv run ruff check ." />
        <div className="rounded-lg bg-black p-5 text-white">
          <div className="flex items-center gap-2 text-base font-bold">
            <ShieldCheck size={18} />
            Credential Safety
          </div>
          <p className="mt-3 text-sm leading-6 text-[#afafaf]">Token/private key tidak ditampilkan ulang. UI hanya menyimpan reference credential.</p>
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={() => setActive("dashboard")}>Cancel</Button>
        <Button onClick={() => setActive("task")}><FolderGit size={16} />Save Repository</Button>
      </div>
    </Card>
  );
}

function NewTask({ setActive }: SetActiveProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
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
      <Card className="p-5">
        <SectionHeading title="Instruction" />
        <textarea
          className="mt-5 h-72 w-full resize-none rounded-lg border border-black bg-white p-4 text-base leading-6 text-black outline-none placeholder:text-[#afafaf]"
          defaultValue={"Tambahkan unit test untuk endpoint login. Pastikan test dapat dijalankan dengan pytest. Jangan ubah logic utama jika tidak perlu."}
        />
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setActive("dashboard")}>Save Draft</Button>
          <Button onClick={() => setActive("run")}><Play size={16} />Create Agent Run</Button>
        </div>
      </Card>
    </div>
  );
}

function AgentRun({ setActive }: SetActiveProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
      <Card className="p-5">
        <SectionHeading title="Run Status" action={<Badge tone="inverse">verifying</Badge>} />
        <div className="mt-5 space-y-1">
          {statusSteps.map((step, index) => (
            <div key={step} className="flex gap-3 py-3">
              <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${index <= 5 ? "bg-black text-white" : "bg-[#efefef] text-[#4b4b4b]"}`}>
                {index <= 5 ? <CheckCircle2 size={16} /> : <Clock3 size={16} />}
              </div>
              <div>
                <div className="text-sm font-bold text-black">{step}</div>
                <div className="text-sm text-[#4b4b4b]">{index <= 5 ? "Completed" : "Waiting"}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="space-y-6">
        <Card className="p-5">
          <SectionHeading title="Agent Plan" />
          <ol className="mt-5 space-y-2 text-base leading-6 text-[#4b4b4b]">
            <li>1. Inspect repository structure.</li>
            <li>2. Search files related to authentication and login.</li>
            <li>3. Read existing router and test files.</li>
            <li>4. Add unit tests for login success and invalid password.</li>
            <li>5. Run pytest and ruff check.</li>
            <li>6. Generate git diff for review.</li>
          </ol>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden">
            <div className="flex items-center gap-2 bg-black px-5 py-4 font-bold text-white"><Terminal size={18} />Command Logs</div>
            <pre className="h-52 overflow-auto bg-black p-5 text-xs leading-6 text-white">{`$ uv run pytest\n12 passed in 2.41s\n\n$ uv run ruff check .\nAll checks passed!`}</pre>
          </Card>
          <Card className="p-5">
            <SectionHeading title="Changed Files" />
            <div className="mt-5 space-y-3 text-sm">
              <FileRow path="tests/test_auth.py" additions="+82" deletions="-0" />
              <FileRow path="app/auth/routes.py" additions="+4" deletions="-1" />
            </div>
            <Button className="mt-5 w-full" onClick={() => setActive("diff")}>Open Diff Review</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DiffReview({ setActive }: SetActiveProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
      <div className="space-y-6">
        <Card className="p-5">
          <SectionHeading title="Summary" />
          <p className="mt-4 text-base leading-6 text-[#4b4b4b]">P.A.T.C.H. menambahkan unit test login, memperbaiki sedikit response handling, dan menjalankan verifikasi.</p>
          <div className="mt-5 flex flex-wrap gap-2"><Badge tone="inverse">pytest passed</Badge><Badge tone="inverse">ruff passed</Badge></div>
        </Card>
        <Card className="p-5">
          <SectionHeading title="Changed Files" />
          <div className="mt-5 space-y-3 text-sm">
            <FileRow path="tests/test_auth.py" additions="+82" deletions="-0" />
            <FileRow path="app/auth/routes.py" additions="+4" deletions="-1" />
          </div>
        </Card>
        <div className="grid gap-3">
          <Button onClick={() => setActive("pr")}><CheckCircle2 size={16} />Approve & Create PR</Button>
          <Button variant="danger"><XCircle size={16} />Reject</Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="bg-black px-5 py-4 text-sm font-bold text-white">git diff · tests/test_auth.py</div>
        <pre className="h-[520px] overflow-auto bg-black p-5 text-xs leading-6 text-white">{`diff --git a/tests/test_auth.py b/tests/test_auth.py\nnew file mode 100644\nindex 0000000..a8f4c2b\n--- /dev/null\n+++ b/tests/test_auth.py\n@@ -0,0 +1,82 @@\n+import pytest\n+from httpx import AsyncClient\n+\n+async def test_login_success(client: AsyncClient):\n+    response = await client.post(\"/auth/login\", json={\n+        \"email\": \"demo@patch.dev\",\n+        \"password\": \"secret123\"\n+    })\n+    assert response.status_code == 200\n+    assert \"access_token\" in response.json()\n+\n+async def test_login_invalid_password(client: AsyncClient):\n+    response = await client.post(\"/auth/login\", json={\n+        \"email\": \"demo@patch.dev\",\n+        \"password\": \"wrong-password\"\n+    })\n+    assert response.status_code == 401\n+    assert response.json()[\"detail\"] == \"Invalid credentials\"\n`}</pre>
      </Card>
    </div>
  );
}

function PRResult() {
  return (
    <Card className="mx-auto max-w-3xl p-8 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-black text-white">
        <GitPullRequest size={30} />
      </div>
      <h2 className="text-3xl font-bold leading-tight text-black">PR berhasil dibuat</h2>
      <p className="mx-auto mt-3 max-w-xl text-base leading-6 text-[#4b4b4b]">P.A.T.C.H. sudah membuat branch <strong>patch/task-102</strong> dan membuka Pull Request ke GitHub.</p>
      <div className="mt-6 rounded-lg border border-black bg-white p-4 text-left">
        <div className="text-sm font-bold text-black">PR URL</div>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-full bg-[#efefef] px-4 py-3 text-sm text-black">
          <span className="truncate">github.com/user/fastapi-auth-app/pull/42</span>
          <ExternalLink size={16} />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Badge tone="inverse">pytest passed</Badge>
        <Badge tone="inverse">ruff passed</Badge>
        <Badge>Langfuse trace saved</Badge>
      </div>
    </Card>
  );
}

type FieldProps = {
  label: string;
  placeholder: string;
  icon?: ReactNode;
  secure?: boolean;
};

function Field({ label, placeholder, icon, secure = false }: FieldProps) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-bold text-black">{label}</div>
      <div className="flex min-h-12 items-center gap-2 rounded-lg border border-black bg-white px-3">
        {icon && <span className="text-black">{icon}</span>}
        <input type={secure ? "password" : "text"} placeholder={placeholder} className="w-full bg-transparent text-base text-black outline-none placeholder:text-[#afafaf]" />
      </div>
    </label>
  );
}

type FileRowProps = {
  path: string;
  additions: string;
  deletions: string;
};

function FileRow({ path, additions, deletions }: FileRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-[#efefef] p-3">
      <div className="flex min-w-0 items-center gap-2">
        <FileCode2 size={16} className="shrink-0 text-black" />
        <span className="truncate font-medium text-black">{path}</span>
      </div>
      <div className="flex shrink-0 gap-2 text-xs font-bold text-black">
        <span>{additions}</span>
        <span>{deletions}</span>
      </div>
    </div>
  );
}

export default function PatchWireframeMockup() {
  const [active, setActive] = useState<ScreenId>("dashboard");

  return (
    <AppShell active={active} setActive={setActive}>
      {active === "dashboard" && <Dashboard setActive={setActive} />}
      {active === "repo" && <RepositorySetup setActive={setActive} />}
      {active === "task" && <NewTask setActive={setActive} />}
      {active === "run" && <AgentRun setActive={setActive} />}
      {active === "diff" && <DiffReview setActive={setActive} />}
      {active === "pr" && <PRResult />}
    </AppShell>
  );
}
