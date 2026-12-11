"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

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
function ModeTabs({ mode, setMode, modes = ["encode", "decode"] }: { mode: string; setMode: (m: string) => void; modes?: string[] }) {
  return (
    <div className="flex gap-2 mb-4 flex-wrap" role="group" aria-label="Mode">
      {modes.map((m) => (
        <button key={m} type="button" className="btn btn-ghost capitalize" aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</button>
      ))}
    </div>
  );
}
function download(name: string, text: string, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------- Word Counter ---------- */
function WordCounterTool() {
  const [input, setInput] = useState("");
  const stats = useMemo(() => {
    const words = input.trim() ? input.trim().split(/\s+/).length : 0;
    return {
      Words: words,
      Characters: input.length,
      "Characters (no spaces)": input.replace(/\s/g, "").length,
      Sentences: (input.match(/[^.!?]+[.!?]+/g) || []).length,
      Paragraphs: input.trim() ? input.trim().split(/\n\s*\n/).length : 0,
      "Reading time": words ? `${Math.max(1, Math.round(words / 200))} min` : "0 min",
    };
  }, [input]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="wc-in">Your text</label>
      <textarea id="wc-in" className="field mt-2" rows={8} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Start typing or paste your text…" />
      <dl className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="rounded-xl bg-[#faf8f3] border border-[#e3ddcd] p-3 text-center">
            <dd className="text-2xl font-black">{v}</dd><dt className="text-xs font-semibold text-[#55534c] mt-0.5">{k}</dt>
          </div>
        ))}
      </dl>
    </Shell>
  );
}

/* ---------- Case Converter ---------- */
function CaseTool() {
  const [input, setInput] = useState("");
  const words = input.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
  const formats: [string, string][] = [
    ["UPPERCASE", input.toUpperCase()],
    ["lowercase", input.toLowerCase()],
    ["Title Case", input.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())],
    ["Sentence case", input.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())],
    ["camelCase", words.map((w, i) => (i === 0 ? w : cap(w))).join("")],
    ["PascalCase", words.map(cap).join("")],
    ["snake_case", words.join("_")],
    ["kebab-case", words.join("-")],
    ["CONSTANT_CASE", words.join("_").toUpperCase()],
  ];
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="case-in">Your text</label>
      <textarea id="case-in" className="field mt-2" rows={4} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type or paste text…" />
      <div className="mt-5 space-y-2.5">
        {formats.map(([name, value]) => (
          <div key={name} className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-sm w-32">{name}</span>
            <code className="font-mono text-sm break-all flex-1 min-w-[200px] bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2">{value || "—"}</code>
            <CopyButton text={value} />
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- HTML Entities ---------- */
function HtmlEntityTool() {
  const [mode, setMode] = useState("encode");
  const [numeric, setNumeric] = useState(false);
  const [input, setInput] = useState("");
  const output = useMemo(() => {
    if (!input) return "";
    if (mode === "decode") {
      const ta = document.createElement("textarea");
      ta.innerHTML = input;
      return ta.value;
    }
    const named: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return input.replace(/[&<>"']/g, (c) => (numeric ? `&#${c.charCodeAt(0)};` : named[c]))
      .replace(/[^\x00-\x7F]/g, (c) => `&#${c.codePointAt(0)};`);
  }, [input, mode, numeric]);
  return (
    <Shell>
      <ModeTabs mode={mode} setMode={setMode} />
      {mode === "encode" && (
        <label className="flex items-center gap-2 text-sm font-medium mb-4">
          <input type="checkbox" checked={numeric} onChange={(e) => setNumeric(e.target.checked)} /> Numeric entities (&#60; instead of &amp;lt;)
        </label>
      )}
      <label className="font-semibold text-sm" htmlFor="he-in">Input</label>
      <textarea id="he-in" className="field mt-2" rows={5} value={input} onChange={(e) => setInput(e.target.value)} placeholder="<p>Tom & Jerry</p>" />
      <label className="font-semibold text-sm block mt-5" htmlFor="he-out">Result</label>
      <textarea id="he-out" className="field mt-2" rows={5} value={output} readOnly placeholder="Result appears here…" />
      <div className="mt-3"><CopyButton text={output} /></div>
    </Shell>
  );
}

/* ---------- HTML Formatter ---------- */
function formatHtml(src: string): string {
  const voidTags = new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]);
  const tokens = src.replace(/>\s+</g, "><").split(/(<[^>]+>)/g).filter((t) => t.trim() !== "");
  const lines: string[] = [];
  let depth = 0;
  for (const tok of tokens) {
    if (/^<\//.test(tok)) {
      depth = Math.max(0, depth - 1);
      lines.push("  ".repeat(depth) + tok.trim());
    } else if (/^</.test(tok)) {
      lines.push("  ".repeat(depth) + tok.trim());
      const name = (tok.match(/^<([a-zA-Z0-9-]+)/) || [])[1]?.toLowerCase();
      if (name && !voidTags.has(name) && !/\/>$/.test(tok) && !/^<!/.test(tok)) depth++;
    } else {
      lines.push("  ".repeat(depth) + tok.trim());
    }
  }
  return lines.join("\n");
}
function HtmlFormatterTool() {
  const [input, setInput] = useState("");
  const output = useMemo(() => (input.trim() ? formatHtml(input) : ""), [input]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="hf-in">Messy HTML</label>
      <textarea id="hf-in" className="field mt-2" rows={7} value={input} onChange={(e) => setInput(e.target.value)} placeholder="<div><p>Hello</p><ul><li>One</li></ul></div>" />
      <label className="font-semibold text-sm block mt-5" htmlFor="hf-out">Formatted HTML</label>
      <textarea id="hf-out" className="field mt-2" rows={10} value={output} readOnly placeholder="Formatted output appears here…" />
      <div className="mt-3"><CopyButton text={output} /></div>
    </Shell>
  );
}

/* ---------- CSS Minifier ---------- */
function minifyCss(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~+])\s*/g, "$1")
    .replace(/;}/g, "}")
    .replace(/#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3\b/g, "#$1$2$3")
    .replace(/\b0(px|em|rem|%|vh|vw|s|ms)\b/g, "0")
    .trim();
}
function CssMinifierTool() {
  const [input, setInput] = useState("");
  const output = useMemo(() => (input.trim() ? minifyCss(input) : ""), [input]);
  const saved = input.length && output ? Math.round((1 - output.length / input.length) * 100) : 0;
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="css-in">Your CSS</label>
      <textarea id="css-in" className="field mt-2" rows={8} value={input} onChange={(e) => setInput(e.target.value)} placeholder={"/* styles */\nbody {\n  color: #ffffff;\n  margin: 0px;\n}"} />
      <label className="font-semibold text-sm block mt-5" htmlFor="css-out">Minified CSS</label>
      <textarea id="css-out" className="field mt-2" rows={5} value={output} readOnly placeholder="Minified output appears here…" />
      <div className="mt-3 flex flex-wrap gap-2 items-center">
        <CopyButton text={output} />
        <button type="button" className="btn btn-ghost" disabled={!output} onClick={() => download("styles.min.css", output, "text/css")}>Download .css</button>
        {output && <span className="text-sm text-[#55534c]">{input.length} → {output.length} bytes ({saved}% smaller)</span>}
      </div>
    </Shell>
  );
}

/* ---------- JS Minifier ---------- */
function minifyJs(src: string): string {
  let out = "";
  let i = 0;
  let lastSignificant = "";
  while (i < src.length) {
    const c = src[i], next = src[i + 1] || "";
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) { if (src[j] === "\\") j++; j++; }
      const str = src.slice(i, j + 1);
      out += str; lastSignificant = c; i = j + 1; continue;
    }
    if (c === "/" && next === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === "/" && next === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    if (/\s/.test(c)) {
      let j = i;
      while (j < src.length && /\s/.test(src[j])) j++;
      const nextChar = src[j] || "";
      if (out && /[\w$]/.test(lastSignificant) && /[\w$]/.test(nextChar)) out += " ";
      i = j; continue;
    }
    out += c; lastSignificant = c; i++;
  }
  return out.trim();
}
function JsMinifierTool() {
  const [input, setInput] = useState("");
  const output = useMemo(() => (input.trim() ? minifyJs(input) : ""), [input]);
  const saved = input.length && output ? Math.round((1 - output.length / input.length) * 100) : 0;
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="js-in">Your JavaScript</label>
      <textarea id="js-in" className="field mt-2" rows={8} value={input} onChange={(e) => setInput(e.target.value)} placeholder={"// greet the user\nfunction hello(name) {\n  return 'Hello, ' + name;\n}"} />
      <label className="font-semibold text-sm block mt-5" htmlFor="js-out">Minified JavaScript</label>
      <textarea id="js-out" className="field mt-2" rows={5} value={output} readOnly placeholder="Minified output appears here…" />
      <div className="mt-3 flex flex-wrap gap-2 items-center">
        <CopyButton text={output} />
        <button type="button" className="btn btn-ghost" disabled={!output} onClick={() => download("script.min.js", output, "text/javascript")}>Download .js</button>
        {output && <span className="text-sm text-[#55534c]">{input.length} → {output.length} bytes ({saved}% smaller). Test before deploying.</span>}
      </div>
    </Shell>
  );
}

/* ---------- JSON Formatter ---------- */
function JsonTool() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState("2");
  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: "" };
    try {
      const parsed = JSON.parse(input);
      const space = indent === "tab" ? "\t" : indent === "0" ? 0 : Number(indent);
      return { output: JSON.stringify(parsed, null, space), error: "" };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [input, indent]);
  return (
    <Shell>
      <div className="flex flex-wrap items-end gap-4 mb-4">
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="json-indent">Indent</label>
          <select id="json-indent" className="field !w-auto" value={indent} onChange={(e) => setIndent(e.target.value)}>
            <option value="2">2 spaces</option><option value="4">4 spaces</option><option value="tab">Tab</option><option value="0">Minified</option>
          </select>
        </div>
        {input.trim() && !error && <p className="pb-2.5 text-sm font-semibold text-green-700">✓ Valid JSON</p>}
      </div>
      <label className="font-semibold text-sm" htmlFor="json-in">Your JSON</label>
      <textarea id="json-in" className="field mt-2" rows={7} value={input} onChange={(e) => setInput(e.target.value)} placeholder='{"name":"InkServers","free":true}' />
      {error && <p className="mt-2 text-sm text-red-700">Invalid JSON: {error}</p>}
      <label className="font-semibold text-sm block mt-5" htmlFor="json-out">Formatted JSON</label>
      <textarea id="json-out" className="field mt-2" rows={10} value={output} readOnly placeholder="Formatted output appears here…" />
      <div className="mt-3 flex gap-2">
        <CopyButton text={output} />
        <button type="button" className="btn btn-ghost" disabled={!output} onClick={() => download("data.json", output, "application/json")}>Download .json</button>
      </div>
    </Shell>
  );
}

/* ---------- JSON to CSV ---------- */
function JsonCsvTool() {
  const [input, setInput] = useState("");
  const { csv, error, rows } = useMemo(() => {
    if (!input.trim()) return { csv: "", error: "", rows: 0 };
    try {
      const parsed = JSON.parse(input);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      if (!arr.length || arr.some((r) => typeof r !== "object" || r === null)) throw new Error("Expected a JSON array of objects.");
      const headers = Array.from(new Set(arr.flatMap((r) => Object.keys(r))));
      const esc = (v: unknown) => {
        const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      };
      const lines = [headers.join(","), ...arr.map((r) => headers.map((h) => esc(r[h])).join(","))];
      return { csv: lines.join("\n"), error: "", rows: arr.length };
    } catch (e) {
      return { csv: "", error: e instanceof Error ? e.message : "Invalid JSON", rows: 0 };
    }
  }, [input]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="csv-in">JSON array of objects</label>
      <textarea id="csv-in" className="field mt-2" rows={7} value={input} onChange={(e) => setInput(e.target.value)} placeholder='[{"name":"Ana","age":30},{"name":"Ben","age":25}]' />
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      <label className="font-semibold text-sm block mt-5" htmlFor="csv-out">CSV preview</label>
      <textarea id="csv-out" className="field mt-2" rows={7} value={csv} readOnly placeholder="CSV appears here…" />
      <div className="mt-3 flex flex-wrap gap-2 items-center">
        <CopyButton text={csv} label="Copy CSV" />
        <button type="button" className="btn" disabled={!csv} onClick={() => download("data.csv", csv, "text/csv")}>Download .csv</button>
        {csv && <span className="text-sm text-[#55534c]">{rows} row{rows === 1 ? "" : "s"}</span>}
      </div>
    </Shell>
  );
}

/* ---------- Timestamp ---------- */
function TimestampTool() {
  const [now, setNow] = useState(() => Math.floor(Date.now() / 1000));
  const [input, setInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  useEffect(() => {
    const t = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(t);
  }, []);
  const converted = useMemo(() => {
    const n = Number(input.trim());
    if (!input.trim() || !Number.isFinite(n)) return null;
    const ms = Math.abs(n) >= 1e12 ? n : n * 1000;
    const d = new Date(ms);
    return isNaN(d.getTime()) ? null : d;
  }, [input]);
  const fromDate = dateInput ? Math.floor(new Date(dateInput).getTime() / 1000) : null;
  return (
    <Shell>
      <p className="text-sm font-semibold text-[#55534c]">Current Unix timestamp</p>
      <p className="text-3xl font-black font-mono mt-1">{now}</p>
      <div className="grid sm:grid-cols-2 gap-6 mt-7">
        <div>
          <label className="font-semibold text-sm" htmlFor="ts-in">Timestamp → date</label>
          <input id="ts-in" className="field mt-2 font-mono" value={input} onChange={(e) => setInput(e.target.value)} placeholder="1700000000" inputMode="numeric" />
          {converted && (
            <dl className="mt-3 text-sm space-y-1.5">
              <div><dt className="font-bold inline">UTC: </dt><dd className="inline font-mono">{converted.toISOString()}</dd></div>
              <div><dt className="font-bold inline">Local: </dt><dd className="inline">{converted.toLocaleString()}</dd></div>
            </dl>
          )}
          {input.trim() && !converted && <p className="mt-2 text-sm text-red-700">That is not a valid timestamp.</p>}
        </div>
        <div>
          <label className="font-semibold text-sm" htmlFor="ts-date">Date → timestamp</label>
          <input id="ts-date" type="datetime-local" className="field mt-2" value={dateInput} onChange={(e) => setDateInput(e.target.value)} />
          {fromDate !== null && !isNaN(fromDate) && (
            <p className="mt-3 text-sm">Unix: <strong className="font-mono">{fromDate}</strong> · Milliseconds: <strong className="font-mono">{fromDate * 1000}</strong></p>
          )}
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Color Picker ---------- */
function hexToRgb(hex: string) {
  const m = hex.replace("#", "").match(/^([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}
function hslToHex(h: number, s: number, l: number) {
  s /= 100; l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))));
  return "#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join("");
}
function ColorTool() {
  const [hex, setHex] = useState("#1d4ed8");
  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
  const shades = hsl ? [95, 85, 75, 65, 55, 45, 35, 25, 15].map((l) => hslToHex(hsl.h, hsl.s, l)) : [];
  const values: [string, string][] = rgb && hsl ? [
    ["HEX", hex.toLowerCase()],
    ["RGB", `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`],
    ["HSL", `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`],
  ] : [];
  return (
    <Shell>
      <div className="flex flex-wrap items-center gap-5">
        <input type="color" aria-label="Pick a color" className="w-24 h-24 rounded-2xl border border-[#e3ddcd] cursor-pointer bg-white p-1"
          value={rgb ? hex : "#1d4ed8"} onChange={(e) => setHex(e.target.value)} />
        <div>
          <label className="font-semibold text-sm" htmlFor="color-hex">HEX value</label>
          <input id="color-hex" className="field mt-2 font-mono !w-40" value={hex} onChange={(e) => setHex(e.target.value)} placeholder="#1d4ed8" />
          {!rgb && <p className="mt-2 text-sm text-red-700">Enter a 6-digit HEX color.</p>}
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        {values.map(([name, value]) => (
          <div key={name} className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-sm w-14">{name}</span>
            <code className="font-mono text-sm flex-1 min-w-[180px] bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2">{value}</code>
            <CopyButton text={value} />
          </div>
        ))}
      </div>
      {shades.length > 0 && (
        <>
          <p className="mt-6 font-semibold text-sm">Shades (click to copy)</p>
          <div className="mt-2 grid grid-cols-9 rounded-xl overflow-hidden border border-[#e3ddcd]">
            {shades.map((s) => (
              <button key={s} type="button" title={s} aria-label={`Copy shade ${s}`} className="h-12 cursor-pointer"
                style={{ background: s }} onClick={() => navigator.clipboard.writeText(s)} />
            ))}
          </div>
        </>
      )}
    </Shell>
  );
}

/* ---------- Password Generator ---------- */
function PasswordTool() {
  const [length, setLength] = useState(16);
  const [sets, setSets] = useState({ lower: true, upper: true, digits: true, symbols: true });
  const [list, setList] = useState<string[]>([]);
  const charset = (sets.lower ? "abcdefghijkmnopqrstuvwxyz" : "") + (sets.upper ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "") +
    (sets.digits ? "23456789" : "") + (sets.symbols ? "!@#$%^&*()-_=+[]{}<>?" : "");
  const generate = useCallback(() => {
    if (!charset) { setList([]); return; }
    const make = () => {
      const buf = new Uint32Array(length);
      crypto.getRandomValues(buf);
      return Array.from(buf, (n) => charset[n % charset.length]).join("");
    };
    setList(Array.from({ length: 5 }, make));
  }, [charset, length]);
  useEffect(() => { generate(); }, [generate]);
  const entropy = charset ? Math.round(length * Math.log2(charset.length)) : 0;
  const strength = entropy >= 100 ? "Excellent" : entropy >= 75 ? "Strong" : entropy >= 50 ? "Fair" : "Weak";
  return (
    <Shell>
      <div className="flex flex-wrap items-end gap-6">
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="pw-length">Length: {length}</label>
          <input id="pw-length" type="range" min={8} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} />
        </div>
        <div className="flex flex-wrap gap-4 pb-1">
          {(Object.keys(sets) as (keyof typeof sets)[]).map((k) => (
            <label key={k} className="flex items-center gap-2 text-sm font-medium capitalize">
              <input type="checkbox" checked={sets[k]} onChange={(e) => setSets({ ...sets, [k]: e.target.checked })} /> {k}
            </label>
          ))}
        </div>
        <button type="button" className="btn" onClick={generate} disabled={!charset}>Generate new</button>
      </div>
      {!charset && <p className="mt-3 text-sm text-red-700">Select at least one character type.</p>}
      {charset && <p className="mt-4 text-sm">Strength: <strong>{strength}</strong> · about {entropy} bits of entropy</p>}
      <ul className="mt-4 space-y-2">
        {list.map((p) => (
          <li key={p} className="flex flex-wrap items-center gap-3">
            <code className="font-mono text-sm break-all flex-1 min-w-[220px] bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2">{p}</code>
            <CopyButton text={p} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- JWT Decoder ---------- */
function b64urlDecode(s: string): string {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=");
  const bin = atob(b64);
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function JwtTool() {
  const [input, setInput] = useState("");
  const result = useMemo(() => {
    const token = input.trim();
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 3) return { error: "A JWT has three dot-separated parts: header.payload.signature." };
    try {
      const header = JSON.parse(b64urlDecode(parts[0]));
      const payload = JSON.parse(b64urlDecode(parts[1]));
      return { header, payload };
    } catch {
      return { error: "Could not decode this token — check that it is a valid JWT." };
    }
  }, [input]);
  const exp = result && "payload" in result && typeof result.payload.exp === "number" ? result.payload.exp : null;
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="jwt-in">JSON Web Token</label>
      <textarea id="jwt-in" className="field mt-2" rows={4} value={input} onChange={(e) => setInput(e.target.value)} placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature" />
      <p className="mt-2 text-sm text-[#55534c]">Decoded locally in your browser. The signature is not verified.</p>
      {result && "error" in result && <p className="mt-3 text-sm text-red-700">{result.error}</p>}
      {result && "header" in result && (
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          <div>
            <h3 className="font-bold text-sm">Header</h3>
            <pre className="mt-2 font-mono text-xs bg-[#14161a] text-[#f3f0e6] rounded-xl p-4 overflow-x-auto">{JSON.stringify(result.header, null, 2)}</pre>
          </div>
          <div>
            <h3 className="font-bold text-sm">Payload</h3>
            <pre className="mt-2 font-mono text-xs bg-[#14161a] text-[#f3f0e6] rounded-xl p-4 overflow-x-auto">{JSON.stringify(result.payload, null, 2)}</pre>
          </div>
          {exp !== null && (
            <p className="sm:col-span-2 text-sm">
              Expires: <strong>{new Date(exp * 1000).toLocaleString()}</strong> —{" "}
              {exp * 1000 > Date.now() ? <span className="text-green-700 font-semibold">still valid</span> : <span className="text-red-700 font-semibold">expired</span>}
            </p>
          )}
        </div>
      )}
    </Shell>
  );
}

/* ---------- MX Record Check ---------- */
type DnsAnswer = { name: string; type: number; TTL: number; data: string };
async function dnsQuery(name: string, type: string): Promise<DnsAnswer[]> {
  const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, {
    headers: { accept: "application/dns-json" },
  });
  if (!res.ok) throw new Error("DNS query failed");
  const json = await res.json();
  return (json.Answer ?? []) as DnsAnswer[];
}
function MxTool() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    domain: string;
    mx: { priority: number; host: string; ttl: number }[];
    spf: string | null;
    dmarc: string | null;
  }>(null);
  const check = async () => {
    const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(clean)) { setError("Enter a valid domain, for example gmail.com"); setResult(null); return; }
    setLoading(true); setError("");
    try {
      const [mxAns, txtAns, dmarcAns] = await Promise.all([
        dnsQuery(clean, "MX"),
        dnsQuery(clean, "TXT"),
        dnsQuery(`_dmarc.${clean}`, "TXT"),
      ]);
      const mx = mxAns.filter((a) => a.type === 15).map((a) => {
        const [prio, host] = a.data.split(/\s+/);
        return { priority: Number(prio), host: (host || "").replace(/\.$/, ""), ttl: a.TTL };
      }).sort((a, b) => a.priority - b.priority);
      const unquote = (s: string) => s.replace(/^"|"$/g, "").replace(/"\s+"/g, "");
      const spf = txtAns.map((a) => unquote(a.data)).find((t) => t.toLowerCase().startsWith("v=spf1")) ?? null;
      const dmarc = dmarcAns.map((a) => unquote(a.data)).find((t) => t.toLowerCase().startsWith("v=dmarc1")) ?? null;
      setResult({ domain: clean, mx, spf, dmarc });
    } catch {
      setError("Could not query DNS right now. Check your connection and try again.");
      setResult(null);
    } finally { setLoading(false); }
  };
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="mx-in">Domain name</label>
      <div className="mt-2 flex flex-wrap gap-3">
        <input id="mx-in" className="field font-mono flex-1 min-w-[220px]" value={domain}
          onChange={(e) => setDomain(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") check(); }}
          placeholder="gmail.com" autoComplete="off" spellCheck={false} />
        <button type="button" className="btn" onClick={check} disabled={loading}>
          {loading ? "Checking…" : "Check MX Records"}
        </button>
      </div>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      {result && (
        <div className="mt-6">
          <h3 className="font-bold">MX records for {result.domain}</h3>
          {result.mx.length === 0 ? (
            <p className="mt-2 text-sm text-red-700">No MX records found — this domain cannot receive email, or DNS has not propagated yet.</p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-[#e3ddcd]">
                    <th className="py-2 pr-4">Priority</th><th className="py-2 pr-4">Mail server</th><th className="py-2">TTL</th>
                  </tr>
                </thead>
                <tbody>
                  {result.mx.map((r) => (
                    <tr key={r.host} className="border-b border-[#f0ead9]">
                      <td className="py-2.5 pr-4 font-bold">{r.priority}</td>
                      <td className="py-2.5 pr-4 font-mono break-all">{r.host}</td>
                      <td className="py-2.5">{r.ttl}s</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="mt-5 space-y-3 text-sm">
            <p><strong>SPF:</strong> {result.spf
              ? <code className="font-mono break-all bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-2 py-1">{result.spf}</code>
              : <span className="text-red-700 font-semibold">not found — sending mail may land in spam</span>}</p>
            <p><strong>DMARC:</strong> {result.dmarc
              ? <code className="font-mono break-all bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-2 py-1">{result.dmarc}</code>
              : <span className="text-red-700 font-semibold">not found — consider adding a _dmarc TXT record</span>}</p>
          </div>
        </div>
      )}
    </Shell>
  );
}

import ToolWidget3 from "./ToolWidget3";

export default function ToolWidget2({ slug }: { slug: string }) {
  switch (slug) {
    case "word-counter": return <WordCounterTool />;
    case "text-case-converter": return <CaseTool />;
    case "html-entity-encoder": return <HtmlEntityTool />;
    case "html-formatter": return <HtmlFormatterTool />;
    case "css-minifier": return <CssMinifierTool />;
    case "javascript-minifier": return <JsMinifierTool />;
    case "json-formatter": return <JsonTool />;
    case "json-to-csv": return <JsonCsvTool />;
    case "unix-timestamp-converter": return <TimestampTool />;
    case "color-picker": return <ColorTool />;
    case "password-generator": return <PasswordTool />;
    case "jwt-decoder": return <JwtTool />;
    case "mx-record-check": return <MxTool />;
    default: return <ToolWidget3 slug={slug} />;
  }
}
