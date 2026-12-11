import Link from "next/link";
import type { Tool } from "@/lib/tools";
import { categoryBySlug } from "@/lib/tools";

export default function ToolCard({ tool }: { tool: Tool }) {
  const cat = categoryBySlug(tool.category);
  return (
    <Link
      href={`/${tool.slug}/`}
      className="block rounded-2xl border border-[#e3ddcd] bg-white p-5 hover:border-[#1d4ed8] hover:shadow-[0_6px_24px_rgba(20,22,26,0.08)] transition"
    >
      <p className="text-[11px] font-bold uppercase tracking-widest text-[#1d4ed8]">{cat?.name}</p>
      <h3 className="mt-1.5 font-bold text-lg leading-snug">{tool.name}</h3>
      <p className="mt-1.5 text-sm text-[#55534c] leading-relaxed">{tool.short}</p>
      <p className="mt-3 text-sm font-semibold">Open tool →</p>
    </Link>
  );
}
