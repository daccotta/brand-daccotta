"use client";

import { useEffect, useState } from "react";

type Row = { id: number; agent: string; task: string; status: "done" | "running" | "review"; saved: string };

const POOL: Omit<Row, "id">[] = [
  { agent: "intake-01", task: "Classified 48 inbound support tickets", status: "done", saved: "2h 10m" },
  { agent: "finance-03", task: "Matched invoices to POs in the ERP", status: "done", saved: "3h 40m" },
  { agent: "sales-02", task: "Researched 25 accounts, updated CRM", status: "running", saved: "1h 55m" },
  { agent: "ops-07", task: "Rerouted 12 delayed shipments", status: "done", saved: "1h 20m" },
  { agent: "legal-01", task: "Flagged 3 non-standard clauses", status: "review", saved: "2h 30m" },
  { agent: "people-02", task: "Screened 64 applications", status: "done", saved: "4h 05m" },
  { agent: "mkt-04", task: "Drafted campaign report for 6 regions", status: "running", saved: "1h 45m" },
  { agent: "support-05", task: "Answered policy question with citations", status: "done", saved: "0h 25m" },
  { agent: "data-01", task: "Synced orders across 12 systems", status: "done", saved: "2h 50m" },
];

const STATUS = {
  done: { label: "Done", cls: "text-ok", dot: "bg-ok" },
  running: { label: "Running", cls: "text-signal", dot: "bg-signal pulse-dot" },
  review: { label: "Needs review", cls: "text-amber-600", dot: "bg-amber-500" },
};

export function OpsFeed() {
  const [rows, setRows] = useState<Row[]>(() => POOL.slice(0, 5).map((r, i) => ({ ...r, id: i })));
  const [hours, setHours] = useState(1284);
  const [runs, setRuns] = useState(9412);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 5;
    const t = setInterval(() => {
      const next = { ...POOL[n % POOL.length], id: n };
      n += 1;
      setRows((prev) => [next, ...prev].slice(0, 5));
      setHours((h) => h + 2);
      setRuns((r) => r + 7);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_80px_-30px_rgba(14,14,12,0.35)]">
      <div className="flex items-center justify-between border-b border-line bg-paper-2/60 px-4 py-3">
        <div className="label flex items-center gap-2 text-ink">
          <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
          Agent console
        </div>
        <div className="label text-muted">demo · this week</div>
      </div>
      <div className="grid grid-cols-3 border-b border-line">
        <Stat value={hours.toLocaleString("en-US")} label="Hours returned" />
        <Stat value={runs.toLocaleString("en-US")} label="Agent runs" border />
        <Stat value="99.4%" label="Success rate" border />
      </div>
      <ul className="divide-y divide-line" aria-live="off">
        {rows.map((r) => {
          const s = STATUS[r.status];
          return (
            <li key={r.id} className="feed-in grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3.5">
              <span className="label rounded-md bg-ink px-2 py-1 text-[0.62rem] text-paper">{r.agent}</span>
              <span className="truncate text-sm">{r.task}</span>
              <span className={`label flex items-center gap-1.5 text-[0.62rem] ${s.cls}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                {s.label}
                <span className="hidden text-muted sm:inline">· {r.saved}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Stat({ value, label, border }: { value: string; label: string; border?: boolean }) {
  return (
    <div className={`px-4 py-4 ${border ? "border-l border-line" : ""}`}>
      <div className="text-2xl font-medium tabular-nums tracking-tight">{value}</div>
      <div className="label mt-1 text-[0.6rem] text-muted">{label}</div>
    </div>
  );
}
