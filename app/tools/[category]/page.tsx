import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ToolCard from "@/components/ToolCard";
import { categories, categoryBySlug, toolsInCategory } from "@/lib/tools";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) return {};
  return {
    title: `${cat.name} — Free Online`,
    description: `${cat.blurb} Free, no registration, everything runs in your browser.`,
    alternates: { canonical: `/tools/${cat.slug}/` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categoryBySlug(category);
  if (!cat) notFound();
  const list = toolsInCategory(cat.slug);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-sm text-[#55534c]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#1d4ed8]">Home</Link> <span aria-hidden>›</span>{" "}
        <span className="font-semibold text-[#14161a]">{cat.name}</span>
      </nav>
      <h1 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">{cat.name}</h1>
      <p className="mt-3 text-[#55534c] max-w-2xl">{cat.blurb} Every tool is free, needs no registration, and runs in your browser.</p>
      {list.length ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      ) : (
        <p className="mt-7 text-[#55534c]">Tools in this category are coming soon.</p>
      )}
      <h2 className="mt-12 text-xl font-extrabold">Other categories</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {categories.filter((c) => c.slug !== cat.slug).map((c) => (
          <li key={c.slug}>
            <Link href={`/tools/${c.slug}/`} className="inline-block rounded-full border border-[#d6d0c2] bg-white px-3.5 py-1.5 text-sm font-semibold hover:border-[#1d4ed8]">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
