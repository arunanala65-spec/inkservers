"use client";

import { useMemo, useState } from "react";

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="btn btn-ghost" disabled={!text}
      onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); }}>
      {done ? "Copied ✓" : label}
    </button>
  );
}
function Shell({ children }: { children: React.ReactNode }) {
  return <section className="rounded-2xl border border-[#e3ddcd] bg-white p-5 sm:p-6 shadow-sm" aria-label="Tool">{children}</section>;
}
function download(name: string, text: string, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------- DNS Lookup ---------- */
type DnsAnswer = { name: string; type: number; TTL: number; data: string };
async function dnsQuery(name: string, type: string): Promise<DnsAnswer[]> {
  const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
    headers: { accept: "application/dns-json" },
  });
  if (!res.ok) throw new Error("DNS query failed");
  return ((await res.json()).Answer ?? []) as DnsAnswer[];
}
const DNS_TYPES = ["A", "AAAA", "CNAME", "MX", "NS", "TXT"] as const;
function DnsTool() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | { domain: string; records: Record<string, DnsAnswer[]> }>(null);
  const lookup = async () => {
    const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(clean)) { setError("Enter a valid domain, for example example.com"); setResult(null); return; }
    setLoading(true); setError("");
    try {
      const entries = await Promise.all(DNS_TYPES.map(async (t) => [t, await dnsQuery(clean, t)] as const));
      setResult({ domain: clean, records: Object.fromEntries(entries) });
    } catch {
      setError("Could not query DNS right now. Check your connection and try again.");
      setResult(null);
    } finally { setLoading(false); }
  };
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="dns-in">Domain name</label>
      <div className="mt-2 flex flex-wrap gap-3">
        <input id="dns-in" className="field font-mono flex-1 min-w-[220px]" value={domain}
          onChange={(e) => setDomain(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") lookup(); }}
          placeholder="example.com" autoComplete="off" spellCheck={false} />
        <button type="button" className="btn" onClick={lookup} disabled={loading}>{loading ? "Looking up…" : "Look Up DNS"}</button>
      </div>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      {result && (
        <div className="mt-6 space-y-5">
          {DNS_TYPES.map((t) => {
            const recs = result.records[t] ?? [];
            return (
              <div key={t}>
                <h3 className="font-bold text-sm">{t} records {recs.length > 0 && <span className="text-[#55534c] font-semibold">({recs.length})</span>}</h3>
                {recs.length === 0 ? (
                  <p className="mt-1 text-sm text-[#55534c]">No {t} records found.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {recs.map((r, i) => (
                      <li key={i} className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2">
                        <span className="break-all flex-1">{r.data.replace(/^"|"$/g, "")}</span>
                        <span className="text-[#55534c]">TTL {r.TTL}s</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Shell>
  );
}

/* ---------- IP Lookup ---------- */
type IpInfo = { ip: string; city?: string; region?: string; country_name?: string; org?: string; asn?: string; timezone?: string; latitude?: number; longitude?: number };
function IpTool() {
  const [info, setInfo] = useState<IpInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fetchInfo = async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch("https://ipapi.co/json/");
      if (!res.ok) throw new Error("lookup failed");
      setInfo(await res.json());
    } catch {
      setError("Could not look up your IP right now. Check your connection and try again.");
    } finally { setLoading(false); }
  };
  return (
    <Shell>
      <p className="text-sm text-[#55534c]">Your public IP address and what it reveals — detected automatically, nothing is stored.</p>
      <button type="button" className="btn mt-4" onClick={fetchInfo} disabled={loading}>
        {loading ? "Looking up…" : info ? "Refresh" : "Detect My IP"}
      </button>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      {info && (
        <dl className="mt-6 grid sm:grid-cols-2 gap-3">
          {[
            ["IP address", info.ip],
            ["Location", [info.city, info.region, info.country_name].filter(Boolean).join(", ") || "—"],
            ["ISP / Org", info.org || "—"],
            ["ASN", info.asn || "—"],
            ["Timezone", info.timezone || "—"],
            ["Coordinates", info.latitude !== undefined ? `${info.latitude}, ${info.longitude}` : "—"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[#faf8f3] border border-[#e3ddcd] p-3">
              <dt className="text-xs font-semibold text-[#55534c]">{k}</dt>
              <dd className="font-bold break-all mt-0.5">{v}</dd>
            </div>
          ))}
          <div className="sm:col-span-2 flex gap-2 mt-1">
            <CopyButton text={info.ip} label="Copy IP" />
            {info.latitude !== undefined && (
              <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer"
                href={`https://www.openstreetmap.org/?mlat=${info.latitude}&mlon=${info.longitude}#map=8/${info.latitude}/${info.longitude}`}>
                View on map ↗
              </a>
            )}
          </div>
        </dl>
      )}
    </Shell>
  );
}

/* ---------- Lorem Ipsum ---------- */
const LOREM_WORDS = ("Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum").split(" ");
function makeLorem(kind: string, count: number, startClassic: boolean): string {
  const pick = (n: number) => Array.from({ length: n }, (_, i) => LOREM_WORDS[i % LOREM_WORDS.length]).join(" ");
  const sentence = () => {
    const w = pick(8 + Math.floor(Math.random() * 8));
    return w.charAt(0).toUpperCase() + w.slice(1) + ".";
  };
  const paragraph = () => Array.from({ length: 4 + Math.floor(Math.random() * 3) }, sentence).join(" ");
  let text = "";
  if (kind === "paragraphs") text = Array.from({ length: count }, paragraph).join("\n\n");
  else if (kind === "sentences") text = Array.from({ length: count }, sentence).join(" ");
  else text = pick(count);
  if (startClassic && !text.startsWith("Lorem ipsum")) text = "Lorem ipsum dolor sit amet, " + text.charAt(0).toLowerCase() + text.slice(1);
  return text;
}
function LoremTool() {
  const [kind, setKind] = useState("paragraphs");
  const [count, setCount] = useState(3);
  const [classic, setClassic] = useState(true);
  const [text, setText] = useState("");
  return (
    <Shell>
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="lorem-kind">Generate</label>
          <select id="lorem-kind" className="field !w-auto" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="paragraphs">Paragraphs</option><option value="sentences">Sentences</option><option value="words">Words</option>
          </select>
        </div>
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="lorem-count">Count</label>
          <input id="lorem-count" type="number" min={1} max={50} className="field !w-24" value={count} onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))} />
        </div>
        <label className="flex items-center gap-2 text-sm font-medium pb-3">
          <input type="checkbox" checked={classic} onChange={(e) => setClassic(e.target.checked)} /> Start with “Lorem ipsum”
        </label>
        <button type="button" className="btn" onClick={() => setText(makeLorem(kind, count, classic))}>Generate</button>
      </div>
      <textarea className="field mt-5" rows={10} value={text} readOnly placeholder="Generated text appears here…" />
      <div className="mt-3 flex gap-2">
        <CopyButton text={text} label="Copy text" />
        <button type="button" className="btn btn-ghost" disabled={!text} onClick={() => download("lorem-ipsum.txt", text)}>Download .txt</button>
      </div>
    </Shell>
  );
}

/* ---------- Slug Generator ---------- */
function SlugTool() {
  const [input, setInput] = useState("");
  const [separator, setSeparator] = useState("-");
  const [maxLen, setMaxLen] = useState(60);
  const slug = useMemo(() => {
    const s = input.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, separator).replace(new RegExp(`^${separator}+|${separator}+$`, "g"), "");
    return s.slice(0, maxLen).replace(new RegExp(`${separator}+$`), "");
  }, [input, separator, maxLen]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="slug-in">Title or page name</label>
      <input id="slug-in" className="field mt-2" value={input} onChange={(e) => setInput(e.target.value)} placeholder="10 Free Tools You Need in 2026!" />
      <div className="flex flex-wrap items-end gap-4 mt-4">
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="slug-sep">Separator</label>
          <select id="slug-sep" className="field !w-auto" value={separator} onChange={(e) => setSeparator(e.target.value)}>
            <option value="-">Hyphen (-)</option><option value="_">Underscore (_)</option>
          </select>
        </div>
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="slug-len">Max length: {maxLen}</label>
          <input id="slug-len" type="range" min={20} max={100} value={maxLen} onChange={(e) => setMaxLen(Number(e.target.value))} />
        </div>
      </div>
      <label className="font-semibold text-sm block mt-5" htmlFor="slug-out">Slug</label>
      <div className="mt-2 flex flex-wrap gap-3">
        <code id="slug-out" className="font-mono text-sm break-all flex-1 min-w-[220px] bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2.5">{slug || "—"}</code>
        <CopyButton text={slug} />
      </div>
    </Shell>
  );
}

/* ---------- Diff Checker ---------- */
type DiffLine = { kind: "same" | "add" | "del"; text: string };
function computeDiff(a: string[], b: string[]): DiffLine[] {
  const n = a.length, m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: DiffLine[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ kind: "same", text: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ kind: "del", text: a[i] }); i++; }
    else { out.push({ kind: "add", text: b[j] }); j++; }
  }
  while (i < n) { out.push({ kind: "del", text: a[i++] }); }
  while (j < m) { out.push({ kind: "add", text: b[j++] }); }
  return out;
}
function DiffTool() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const diff = useMemo(() => (a || b ? computeDiff(a.split("\n"), b.split("\n")) : []), [a, b]);
  const added = diff.filter((d) => d.kind === "add").length;
  const removed = diff.filter((d) => d.kind === "del").length;
  return (
    <Shell>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-sm" htmlFor="diff-a">Original text</label>
          <textarea id="diff-a" className="field mt-2" rows={8} value={a} onChange={(e) => setA(e.target.value)} placeholder="Line one&#10;Line two" />
        </div>
        <div>
          <label className="font-semibold text-sm" htmlFor="diff-b">New text</label>
          <textarea id="diff-b" className="field mt-2" rows={8} value={b} onChange={(e) => setB(e.target.value)} placeholder="Line one&#10;Line two, edited" />
        </div>
      </div>
      {(a || b) && (
        <p className="mt-4 text-sm font-semibold">
          <span className="text-green-700">+{added} added</span> · <span className="text-red-700">−{removed} removed</span> · {diff.length - added - removed} unchanged
        </p>
      )}
      <div className="mt-3 font-mono text-sm rounded-xl overflow-hidden border border-[#e3ddcd]">
        {diff.map((d, i) => (
          <div key={i} className={`px-3 py-1.5 whitespace-pre-wrap break-all ${d.kind === "add" ? "bg-green-100" : d.kind === "del" ? "bg-red-100" : "bg-white"}`}>
            {d.kind === "add" ? "+ " : d.kind === "del" ? "− " : "  "}{d.text || " "}
          </div>
        ))}
        {diff.length === 0 && <p className="px-3 py-3 text-[#55534c] bg-white">The diff appears here.</p>}
      </div>
    </Shell>
  );
}

/* ---------- Cron Generator ---------- */
const CRON_OPTS: { label: string; value: string }[] = [
  { label: "Every minute", value: "*" },
  { label: "Every 5 minutes", value: "*/5" },
  { label: "Every 15 minutes", value: "*/15" },
  { label: "Every 30 minutes", value: "*/30" },
  { label: "Every hour", value: "0" },
];
function fieldMatches(expr: string, val: number, min: number, max: number): boolean {
  if (expr === "*") return true;
  if (expr.startsWith("*/")) return val % Number(expr.slice(2)) === 0;
  if (expr.includes(",")) return expr.split(",").some((p) => fieldMatches(p, val, min, max));
  if (expr.includes("-")) {
    const [lo, hi] = expr.split("-").map(Number);
    return val >= lo && val <= hi;
  }
  return val === Number(expr);
}
function nextRuns(expr: string): Date[] {
  const [mi, ho, dom, mo, dow] = expr.split(" ");
  const out: Date[] = [];
  const t = new Date(Date.now() + 60000);
  t.setSeconds(0, 0);
  for (let step = 0; step < 60 * 24 * 14 && out.length < 3; step++) {
    const d = new Date(t.getTime() + step * 60000);
    if (
      fieldMatches(mi, d.getMinutes(), 0, 59) &&
      fieldMatches(ho, d.getHours(), 0, 23) &&
      fieldMatches(dom, d.getDate(), 1, 31) &&
      fieldMatches(mo, d.getMonth() + 1, 1, 12) &&
      fieldMatches(dow, d.getDay(), 0, 7)
    ) out.push(d);
  }
  return out;
}
function describeCron(min: string, hour: string, dom: string, mon: string, dow: string): string {
  const time = hour === "*" ? (min === "*" ? "every minute" : `at minute ${min} of every hour`) : `at ${hour.padStart(2, "0")}:${min === "*" ? "00" : min.padStart(2, "0")}`;
  const days = dow === "*" ? "" : dow === "1-5" ? ", Monday through Friday" : dow === "0" || dow === "7" ? ", on Sundays" : `, on weekday ${dow}`;
  const date = dom === "*" ? "" : `, on day ${dom} of the month`;
  const month = mon === "*" ? "" : `, in month ${mon}`;
  return `Runs ${time}${days}${date}${month}.`;
}
function CronTool() {
  const [minute, setMinute] = useState("0");
  const [hour, setHour] = useState("9");
  const [dom, setDom] = useState("*");
  const [month, setMonth] = useState("*");
  const [dow, setDow] = useState("1-5");
  const expr = `${minute} ${hour} ${dom} ${month} ${dow}`;
  const runs = useMemo(() => nextRuns(expr), [expr]);
  const numOpts = (max: number) => Array.from({ length: max + 1 }, (_, i) => i);
  const sel = (label: string, value: string, set: (v: string) => void, opts: { label: string; value: string }[]) => (
    <div>
      <label className="font-semibold text-sm block mb-2">{label}</label>
      <select className="field !w-auto" value={value} onChange={(e) => set(e.target.value)}>
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
  return (
    <Shell>
      <div className="flex flex-wrap gap-4">
        {sel("Minute", minute, setMinute, [
          { label: "0", value: "0" }, { label: "15", value: "15" }, { label: "30", value: "30" }, { label: "45", value: "45" },
          { label: "Every minute (*)", value: "*" }, { label: "Every 5 min (*/5)", value: "*/5" }, { label: "Every 15 min (*/15)", value: "*/15" },
        ])}
        {sel("Hour", hour, setHour, [
          { label: "Every hour (*)", value: "*" },
          ...numOpts(23).map((h) => ({ label: String(h).padStart(2, "0"), value: String(h) })),
        ])}
        {sel("Day of month", dom, setDom, [
          { label: "Every day (*)", value: "*" },
          ...numOpts(31).slice(1).map((d) => ({ label: String(d), value: String(d) })),
        ])}
        {sel("Month", month, setMonth, [
          { label: "Every month (*)", value: "*" },
          ...numOpts(12).slice(1).map((m) => ({ label: String(m), value: String(m) })),
        ])}
        {sel("Weekday", dow, setDow, [
          { label: "Every day (*)", value: "*" },
          { label: "Monday–Friday (1-5)", value: "1-5" },
          { label: "Monday (1)", value: "1" }, { label: "Tuesday (2)", value: "2" },
          { label: "Wednesday (3)", value: "3" }, { label: "Thursday (4)", value: "4" },
          { label: "Friday (5)", value: "5" }, { label: "Saturday (6)", value: "6" },
          { label: "Sunday (0)", value: "0" },
        ])}
      </div>
      <div className="mt-6 rounded-xl bg-[#14161a] text-[#f3f0e6] px-4 py-3 flex flex-wrap items-center gap-3">
        <code className="font-mono text-lg font-bold flex-1">{expr}</code>
        <CopyButton text={expr} />
      </div>
      <p className="mt-3 text-sm">{describeCron(minute, hour, dom, month, dow)}</p>
      <h3 className="font-bold text-sm mt-5">Next runs (your local time)</h3>
      <ul className="mt-2 space-y-1 text-sm">
        {runs.length === 0 && <li className="text-[#55534c]">No run in the next 14 days — check the expression.</li>}
        {runs.map((d) => <li key={d.toISOString()} className="font-mono">{d.toLocaleString()}</li>)}
      </ul>
    </Shell>
  );
}

/* ---------- Percentage Calculator ---------- */
function PctTool() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [e, setE] = useState("");
  const [f, setF] = useState("");
  const n = (s: string) => Number(s);
  const pctOf = a !== "" && b !== "" ? (n(a) / 100) * n(b) : null;
  const change = c !== "" && d !== "" && n(c) !== 0 ? ((n(d) - n(c)) / Math.abs(n(c))) * 100 : null;
  const asPct = e !== "" && f !== "" && n(f) !== 0 ? (n(e) / n(f)) * 100 : null;
  const row = (title: string, children: React.ReactNode, result: string | null) => (
    <div className="rounded-xl border border-[#e3ddcd] bg-[#faf8f3] p-4">
      <h3 className="font-bold text-sm">{title}</h3>
      <div className="mt-3 flex flex-wrap items-center gap-2">{children}</div>
      {result !== null && <p className="mt-3 text-lg font-black">{result}</p>}
    </div>
  );
  const num = (v: string, set: (s: string) => void, ph: string) => (
    <input className="field !w-28" type="number" value={v} onChange={(ev) => set(ev.target.value)} placeholder={ph} inputMode="decimal" />
  );
  return (
    <Shell>
      <div className="space-y-4">
        {row("What is X% of Y?", (<>{num(a, setA, "15")} <span>% of</span> {num(b, setB, "240")}</>), pctOf !== null ? `${pctOf.toLocaleString()}` : null)}
        {row("Percentage change from X to Y", (<>{num(c, setC, "80")} <span>→</span> {num(d, setD, "100")}</>), change !== null ? `${change > 0 ? "+" : ""}${change.toFixed(2)}%` : null)}
        {row("X is what % of Y?", (<>{num(e, setE, "30")} <span>is what % of</span> {num(f, setF, "120")}</>), asPct !== null ? `${asPct.toFixed(2)}%` : null)}
      </div>
    </Shell>
  );
}

/* ---------- Age Calculator ---------- */
function AgeTool() {
  const [dob, setDob] = useState("");
  const result = useMemo(() => {
    if (!dob) return null;
    const birth = new Date(dob + "T00:00:00");
    const now = new Date();
    if (isNaN(birth.getTime()) || birth > now) return { error: "Pick a date in the past." };
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) { months--; const prev = new Date(now.getFullYear(), now.getMonth(), 0); days += prev.getDate(); }
    if (months < 0) { years--; months += 12; }
    const totalDays = Math.floor((now.getTime() - birth.getTime()) / 86400000);
    const next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (next < now) next.setFullYear(next.getFullYear() + 1);
    const untilNext = Math.ceil((next.getTime() - now.getTime()) / 86400000);
    return { years, months, days, totalDays, untilNext };
  }, [dob]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="age-dob">Date of birth</label>
      <input id="age-dob" type="date" className="field mt-2 !w-auto" value={dob} onChange={(e) => setDob(e.target.value)} max={new Date().toISOString().slice(0, 10)} />
      {result && "error" in result && <p className="mt-3 text-sm text-red-700">{result.error}</p>}
      {result && !("error" in result) && (
        <div className="mt-6">
          <p className="text-3xl font-black">{result.years} years, {result.months} months, {result.days} days</p>
          <dl className="mt-4 grid sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#faf8f3] border border-[#e3ddcd] p-3"><dt className="text-xs font-semibold text-[#55534c]">Total days lived</dt><dd className="font-bold text-lg mt-0.5">{result.totalDays.toLocaleString()} days</dd></div>
            <div className="rounded-xl bg-[#faf8f3] border border-[#e3ddcd] p-3"><dt className="text-xs font-semibold text-[#55534c]">Next birthday</dt><dd className="font-bold text-lg mt-0.5">in {result.untilNext} day{result.untilNext === 1 ? "" : "s"}</dd></div>
          </dl>
        </div>
      )}
    </Shell>
  );
}

/* ---------- Base64 Image ---------- */
function B64ImageTool() {
  const [mode, setMode] = useState("encode");
  const [dataUri, setDataUri] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError("Please choose an image file."); return; }
    const reader = new FileReader();
    reader.onload = () => { setDataUri(String(reader.result)); setFileName(file.name); setError(""); };
    reader.readAsDataURL(file);
  };
  const downloadImage = () => {
    const a = document.createElement("a");
    a.href = dataUri;
    a.download = fileName || "image.png";
    a.click();
  };
  return (
    <Shell>
      <div className="flex gap-2 mb-4 flex-wrap" role="group" aria-label="Mode">
        {(["encode", "decode"] as const).map((m) => (
          <button key={m} type="button" className="btn btn-ghost capitalize" aria-pressed={mode === m} onClick={() => { setMode(m); setDataUri(""); setError(""); }}>{m === "encode" ? "Image → Base64" : "Base64 → Image"}</button>
        ))}
      </div>
      {mode === "encode" ? (
        <>
          <label className="font-semibold text-sm" htmlFor="b64img-file">Choose an image</label>
          <input id="b64img-file" type="file" accept="image/*" className="field mt-2" onChange={(e) => onFile(e.target.files?.[0])} />
        </>
      ) : (
        <>
          <label className="font-semibold text-sm" htmlFor="b64img-in">Paste a data URI</label>
          <textarea id="b64img-in" className="field mt-2" rows={5} value={dataUri} onChange={(e) => setDataUri(e.target.value)} placeholder="data:image/png;base64,iVBORw0KGgo…" />
        </>
      )}
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      {dataUri && (
        <div className="mt-5">
          <p className="font-semibold text-sm">Preview</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUri} alt="Preview" className="mt-2 max-h-64 rounded-xl border border-[#e3ddcd] bg-[#faf8f3]" />
          <label className="font-semibold text-sm block mt-5" htmlFor="b64img-out">Base64 data URI</label>
          <textarea id="b64img-out" className="field mt-2" rows={5} value={dataUri} readOnly />
          <div className="mt-3 flex flex-wrap gap-2 items-center">
            <CopyButton text={dataUri} label="Copy Base64" />
            <button type="button" className="btn btn-ghost" onClick={downloadImage}>Download image</button>
            <span className="text-sm text-[#55534c]">{(dataUri.length / 1024).toFixed(1)} KB as text</span>
          </div>
        </div>
      )}
    </Shell>
  );
}

export default function ToolWidget3({ slug }: { slug: string }) {
  switch (slug) {
    case "dns-lookup": return <DnsTool />;
    case "ip-lookup": return <IpTool />;
    case "lorem-ipsum-generator": return <LoremTool />;
    case "slug-generator": return <SlugTool />;
    case "diff-checker": return <DiffTool />;
    case "cron-expression-generator": return <CronTool />;
    case "percentage-calculator": return <PctTool />;
    case "age-calculator": return <AgeTool />;
    case "base64-image": return <B64ImageTool />;
    default: return null;
  }
}
