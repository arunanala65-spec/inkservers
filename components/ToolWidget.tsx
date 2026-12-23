"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { md5 } from "js-md5";
import ToolWidget2 from "./ToolWidget2";
import dynamic from "next/dynamic";

const AiImageDetector = dynamic(() => import("./AiImageDetector"), {
  ssr: false,
  loading: () => (
    <section className="rounded-2xl border border-[#e3ddcd] bg-white p-5 sm:p-6 shadow-sm" aria-label="Tool">
      <p className="text-[#55534c]">Loading detector…</p>
    </section>
  ),
});

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-ghost"
      disabled={!text}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? "Copied ✓" : label}
    </button>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#e3ddcd] bg-white p-5 sm:p-6 shadow-sm" aria-label="Tool">
      {children}
    </section>
  );
}

function ModeTabs({ mode, setMode }: { mode: string; setMode: (m: string) => void }) {
  return (
    <div className="flex gap-2 mb-4" role="group" aria-label="Mode">
      {["encode", "decode"].map((m) => (
        <button key={m} type="button" className="btn btn-ghost capitalize" aria-pressed={mode === m} onClick={() => setMode(m)}>
          {m}
        </button>
      ))}
    </div>
  );
}

/* ---------- Base64 ---------- */
function Base64Tool() {
  const [mode, setMode] = useState("encode");
  const [input, setInput] = useState("");
  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      if (mode === "encode") {
        const bytes = new TextEncoder().encode(input);
        let bin = "";
        bytes.forEach((b) => (bin += String.fromCharCode(b)));
        return { output: btoa(bin), error: "" };
      }
      const bin = atob(input.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return { output: new TextDecoder().decode(bytes), error: "" };
    } catch {
      return { output: "", error: "That input is not valid Base64." };
    }
  }, [input, mode]);
  return (
    <Shell>
      <ModeTabs mode={mode} setMode={setMode} />
      <label className="font-semibold text-sm" htmlFor="b64-in">{mode === "encode" ? "Text to encode" : "Base64 to decode"}</label>
      <textarea id="b64-in" className="field mt-2" rows={5} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type or paste here…" />
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      <label className="font-semibold text-sm block mt-5" htmlFor="b64-out">Result</label>
      <textarea id="b64-out" className="field mt-2" rows={5} value={output} readOnly placeholder="Result appears here…" />
      <div className="mt-3 flex gap-2"><CopyButton text={output} /><button type="button" className="btn btn-ghost" onClick={() => setInput("")}>Clear</button></div>
    </Shell>
  );
}

/* ---------- URL ---------- */
function UrlTool() {
  const [mode, setMode] = useState("encode");
  const [component, setComponent] = useState(true);
  const [input, setInput] = useState("");
  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      if (mode === "encode") return { output: component ? encodeURIComponent(input) : encodeURI(input), error: "" };
      return { output: component ? decodeURIComponent(input) : decodeURI(input), error: "" };
    } catch {
      return { output: "", error: "That input could not be decoded — check for stray % characters." };
    }
  }, [input, mode, component]);
  return (
    <Shell>
      <ModeTabs mode={mode} setMode={setMode} />
      <label className="flex items-center gap-2 text-sm font-medium mb-4">
        <input type="checkbox" checked={component} onChange={(e) => setComponent(e.target.checked)} />
        Component mode (for a single query-string value)
      </label>
      <label className="font-semibold text-sm" htmlFor="url-in">Input</label>
      <textarea id="url-in" className="field mt-2" rows={4} value={input} onChange={(e) => setInput(e.target.value)} placeholder="https://example.com/search?q=hello world" />
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      <label className="font-semibold text-sm block mt-5" htmlFor="url-out">Result</label>
      <textarea id="url-out" className="field mt-2" rows={4} value={output} readOnly placeholder="Result appears here…" />
      <div className="mt-3 flex gap-2"><CopyButton text={output} /><button type="button" className="btn btn-ghost" onClick={() => setInput("")}>Clear</button></div>
    </Shell>
  );
}

/* ---------- UUID ---------- */
function UuidTool() {
  const [count, setCount] = useState(5);
  const [upper, setUpper] = useState(false);
  const [list, setList] = useState<string[]>([]);
  const generate = useCallback(() => {
    setList(Array.from({ length: count }, () => crypto.randomUUID()));
  }, [count]);
  useEffect(() => { generate(); }, [generate]);
  const shown = list.map((u) => (upper ? u.toUpperCase() : u));
  return (
    <Shell>
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="uuid-count">How many?</label>
          <select id="uuid-count" className="field !w-auto" value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {[1, 5, 10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium pb-3">
          <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> Uppercase
        </label>
        <button type="button" className="btn" onClick={generate}>Generate new</button>
        <CopyButton text={shown.join("\n")} label="Copy all" />
      </div>
      <ul className="mt-5 font-mono text-sm space-y-1.5 break-all">
        {shown.map((u) => <li key={u} className="bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2">{u}</li>)}
      </ul>
    </Shell>
  );
}

/* ---------- Hash ---------- */
function HashTool() {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!input) { setHashes({}); return; }
      const data = new TextEncoder().encode(input);
      const out: Record<string, string> = { MD5: md5(input) };
      for (const algo of ["SHA-1", "SHA-256", "SHA-384", "SHA-512"]) {
        const buf = await crypto.subtle.digest(algo, data);
        out[algo] = Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
      }
      if (!cancelled) setHashes(out);
    })();
    return () => { cancelled = true; };
  }, [input]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="hash-in">Text to hash</label>
      <textarea id="hash-in" className="field mt-2" rows={4} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type or paste here…" />
      <div className="mt-5 space-y-3">
        {["MD5", "SHA-1", "SHA-256", "SHA-384", "SHA-512"].map((algo) => (
          <div key={algo} className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-sm w-20">{algo}</span>
            <code className="font-mono text-xs break-all flex-1 min-w-[220px] bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2">
              {hashes[algo] ?? "—"}
            </code>
            <CopyButton text={hashes[algo] ?? ""} />
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- Regex ---------- */
function RegexTool() {
  const [pattern, setPattern] = useState("\\b\\w+@\\w+\\.\\w+\\b");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("Contact us at hello@inkservers.xyz or support@example.com for help.");
  const result = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      const matches: { value: string; index: number; groups: string[] }[] = [];
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(text)) !== null && guard++ < 500) {
        matches.push({ value: m[0], index: m.index, groups: m.slice(1).map((g) => g ?? "") });
        if (m[0] === "") re.lastIndex++;
      }
      return { matches, error: "" };
    } catch (e) {
      return { matches: [], error: e instanceof Error ? e.message : "Invalid pattern" };
    }
  }, [pattern, flags, text]);

  const highlighted = useMemo(() => {
    const parts: React.ReactNode[] = [];
    let last = 0;
    result.matches.forEach((m, i) => {
      if (m.index < last) return;
      parts.push(text.slice(last, m.index));
      parts.push(<mark key={i} className="bg-[#fde68a] rounded px-0.5">{m.value || "∅"}</mark>);
      last = m.index + m.value.length;
    });
    parts.push(text.slice(last));
    return parts;
  }, [result.matches, text]);

  return (
    <Shell>
      <div className="grid sm:grid-cols-[1fr_110px] gap-3">
        <div>
          <label className="font-semibold text-sm" htmlFor="re-pattern">Pattern</label>
          <input id="re-pattern" className="field mt-2 font-mono" value={pattern} onChange={(e) => setPattern(e.target.value)} />
        </div>
        <div>
          <label className="font-semibold text-sm" htmlFor="re-flags">Flags</label>
          <input id="re-flags" className="field mt-2 font-mono" value={flags} onChange={(e) => setFlags(e.target.value.replace(/[^gimsuy]/g, ""))} placeholder="gims" />
        </div>
      </div>
      {result.error && <p className="mt-2 text-sm text-red-700">{result.error}</p>}
      <label className="font-semibold text-sm block mt-5" htmlFor="re-text">Test text</label>
      <textarea id="re-text" className="field mt-2" rows={5} value={text} onChange={(e) => setText(e.target.value)} />
      <p className="mt-4 text-sm font-semibold">{result.matches.length} match{result.matches.length === 1 ? "" : "es"}</p>
      <div className="mt-2 whitespace-pre-wrap break-words bg-[#faf8f3] border border-[#e3ddcd] rounded-lg px-3 py-2.5 text-sm leading-relaxed">{highlighted}</div>
      {result.matches.some((m) => m.groups.length > 0) && (
        <ul className="mt-3 text-sm font-mono space-y-1">
          {result.matches.map((m, i) => (
            <li key={i}>#{i + 1} “{m.value}”{m.groups.map((g, j) => ` · group ${j + 1}: “${g}”`).join("")}</li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

/* ---------- QR ---------- */
function QrTool() {
  const [input, setInput] = useState("https://inkservers.xyz");
  const [size, setSize] = useState(512);
  const [level, setLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!input.trim()) { setDataUrl(""); setError(""); return; }
    QRCode.toDataURL(input, { width: size, margin: 2, errorCorrectionLevel: level })
      .then((url) => { setDataUrl(url); setError(""); })
      .catch(() => { setDataUrl(""); setError("That text is too long for a QR code at this error-correction level."); });
  }, [input, size, level]);
  return (
    <Shell>
      <label className="font-semibold text-sm" htmlFor="qr-in">URL or text</label>
      <textarea id="qr-in" className="field mt-2" rows={3} value={input} onChange={(e) => setInput(e.target.value)} placeholder="https://example.com" />
      <div className="mt-4 flex flex-wrap gap-4 items-end">
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="qr-size">Size (px)</label>
          <select id="qr-size" className="field !w-auto" value={size} onChange={(e) => setSize(Number(e.target.value))}>
            {[256, 512, 1024].map((n) => <option key={n} value={n}>{n}×{n}</option>)}
          </select>
        </div>
        <div>
          <label className="font-semibold text-sm block mb-2" htmlFor="qr-level">Error correction</label>
          <select id="qr-level" className="field !w-auto" value={level} onChange={(e) => setLevel(e.target.value as "L" | "M" | "Q" | "H")}>
            <option value="L">L (7%)</option><option value="M">M (15%)</option><option value="Q">Q (25%)</option><option value="H">H (30%)</option>
          </select>
        </div>
        {dataUrl && <a className="btn" href={dataUrl} download="inkservers-qr.png">Download PNG</a>}
      </div>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      {dataUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={dataUrl} alt="Generated QR code" width={256} height={256} className="mt-5 border border-[#e3ddcd] rounded-xl bg-white" />
      )}
    </Shell>
  );
}

/* ---------- Markdown ---------- */
function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function inlineMd(s: string) {
  return escapeHtml(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2">')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
}
function renderMarkdown(src: string): string {
  const lines = src.split("\n");
  const html: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      html.push(`<pre><code>${escapeHtml(buf.join("\n"))}</code></pre>`);
    } else if (/^\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const cells = (r: string) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
      html.push(
        `<table><thead><tr>${head.map((h) => `<th>${inlineMd(h)}</th>`).join("")}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table>`,
      );
    } else if (/^(#{1,6})\s+/.test(line)) {
      const level = line.match(/^(#{1,6})/)![1].length;
      html.push(`<h${level}>${inlineMd(line.replace(/^#{1,6}\s+/, ""))}</h${level}>`);
      i++;
    } else if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      html.push("<hr>"); i++;
    } else if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      html.push(`<blockquote>${buf.map((b) => `<p>${inlineMd(b)}</p>`).join("")}</blockquote>`);
    } else if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      html.push(`<ul>${items.map((it) => `<li>${inlineMd(it)}</li>`).join("")}</ul>`);
    } else if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\.\s+/, ""));
      html.push(`<ol>${items.map((it) => `<li>${inlineMd(it)}</li>`).join("")}</ol>`);
    } else if (line.trim() === "") {
      i++;
    } else {
      const buf = [line];
      i++;
      while (i < lines.length && lines[i].trim() !== "" && !/^(#{1,6}\s|```|>\s?|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) buf.push(lines[i++]);
      html.push(`<p>${inlineMd(buf.join(" "))}</p>`);
    }
  }
  return html.join("\n");
}

const MD_SAMPLE = `# Hello, InkServers

Write **Markdown** on the left and see the *preview* update live.

## Features
- Headings, lists, and [links](https://inkservers.xyz)
- \`inline code\` and code blocks
- Tables and blockquotes

| Tool | Free |
| --- | --- |
| Base64 | Yes |
| QR Code | Yes |

> Everything runs in your browser.
`;

function MarkdownTool() {
  const [src, setSrc] = useState(MD_SAMPLE);
  const html = useMemo(() => renderMarkdown(src), [src]);
  const words = src.trim() ? src.trim().split(/\s+/).length : 0;
  return (
    <Shell>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="font-semibold text-sm" htmlFor="md-in">Markdown</label>
          <textarea id="md-in" className="field mt-2" rows={16} value={src} onChange={(e) => setSrc(e.target.value)} />
        </div>
        <div>
          <p className="font-semibold text-sm">Preview</p>
          <div className="prose-ink mt-2 border border-[#e3ddcd] rounded-xl px-4 py-2 min-h-[24rem] bg-[#faf8f3]" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2 items-center">
        <CopyButton text={html} label="Copy HTML" />
        <a className="btn btn-ghost" href={`data:text/markdown;charset=utf-8,${encodeURIComponent(src)}`} download="inkservers-document.md">Download .md</a>
        <span className="text-sm text-[#55534c]">{words} words · {src.length} characters</span>
      </div>
    </Shell>
  );
}

/* ---------- Image converter ---------- */
function ImageTool() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [format, setFormat] = useState("image/webp");
  const [quality, setQuality] = useState(0.85);
  const [width, setWidth] = useState("");
  const [result, setResult] = useState<{ url: string; size: number; name: string } | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = (f: File | undefined) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) { setError("Please choose an image file."); return; }
    setError(""); setFile(f); setResult(null);
    setPreview(URL.createObjectURL(f));
  };

  const convert = async () => {
    if (!file) return;
    try {
      const bmp = await createImageBitmap(file);
      const targetW = width ? Math.max(1, Math.min(Number(width), 10000)) : bmp.width;
      const targetH = Math.round((bmp.height * targetW) / bmp.width);
      const canvas = document.createElement("canvas");
      canvas.width = targetW; canvas.height = targetH;
      const ctx = canvas.getContext("2d")!;
      if (format === "image/jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, targetW, targetH); }
      ctx.drawImage(bmp, 0, 0, targetW, targetH);
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, format, quality));
      if (!blob) throw new Error("conversion failed");
      const ext = format.split("/")[1].replace("jpeg", "jpg");
      setResult({ url: URL.createObjectURL(blob), size: blob.size, name: `${file.name.replace(/\.[^.]+$/, "")}.${ext}` });
      setError("");
    } catch {
      setError("This image could not be converted in your browser. Try PNG, JPG, or WebP input.");
    }
  };

  const fmtSize = (n: number) => (n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1024 / 1024).toFixed(2)} MB`);

  return (
    <Shell>
      <div
        className="border-2 border-dashed border-[#d6d0c2] rounded-2xl p-8 text-center cursor-pointer hover:border-[#1d4ed8]"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
        role="button" tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        aria-label="Choose an image to convert"
      >
        <p className="font-semibold">Drop an image here, or click to choose</p>
        <p className="text-sm text-[#55534c] mt-1">PNG, JPG, WebP, GIF, BMP — converted locally, never uploaded.</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
      {file && (
        <div className="mt-5">
          <div className="flex flex-wrap gap-5 items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Original image preview" className="max-w-[220px] max-h-[220px] rounded-xl border border-[#e3ddcd] object-contain bg-white" />
            <div className="space-y-3 text-sm">
              <p><strong>{file.name}</strong> · {fmtSize(file.size)}</p>
              <div className="flex flex-wrap gap-4 items-end">
                <div>
                  <label className="font-semibold block mb-1.5" htmlFor="img-format">Convert to</label>
                  <select id="img-format" className="field !w-auto" value={format} onChange={(e) => setFormat(e.target.value)}>
                    <option value="image/webp">WebP</option>
                    <option value="image/jpeg">JPEG</option>
                    <option value="image/png">PNG</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold block mb-1.5" htmlFor="img-width">Width (px, optional)</label>
                  <input id="img-width" className="field !w-32" type="number" min={1} value={width} onChange={(e) => setWidth(e.target.value)} placeholder="Original" />
                </div>
                {format !== "image/png" && (
                  <div>
                    <label className="font-semibold block mb-1.5" htmlFor="img-quality">Quality {Math.round(quality * 100)}%</label>
                    <input id="img-quality" type="range" min={0.1} max={1} step={0.05} value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
                  </div>
                )}
              </div>
              <button type="button" className="btn" onClick={convert}>Convert image</button>
              {result && (
                <p className="flex items-center gap-3 flex-wrap">
                  <span>Result: <strong>{result.name}</strong> · {fmtSize(result.size)}</span>
                  <a className="btn" href={result.url} download={result.name}>Download</a>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

export default function ToolWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "base64-encoder": return <Base64Tool />;
    case "url-encoder": return <UrlTool />;
    case "uuid-generator": return <UuidTool />;
    case "hash-generator": return <HashTool />;
    case "regex-tester": return <RegexTool />;
    case "qr-code-generator": return <QrTool />;
    case "markdown-editor": return <MarkdownTool />;
    case "image-converter": return <ImageTool />;
    case "ai-image-detector": return <AiImageDetector />;
    default: return <ToolWidget2 slug={slug} />;
  }
}
