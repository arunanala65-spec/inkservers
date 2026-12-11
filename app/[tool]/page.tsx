import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ToolCard from "@/components/ToolCard";
import ToolWidget from "@/components/ToolWidget";
import { categoryBySlug, SITE, toolBySlug, tools } from "@/lib/tools";

export function generateStaticParams() {
  return tools.map((t) => ({ tool: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} — Free Online Tool`,
    description: tool.short,
    keywords: tool.keywords,
    alternates: { canonical: `/${tool.slug}/` },
    openGraph: { title: `${tool.name} | InkServers`, description: tool.short, url: `${SITE}/${tool.slug}/`, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: `${tool.name} | InkServers`, description: tool.short, images: ["/opengraph-image"] },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool: slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();
  const cat = categoryBySlug(tool.category);
  const related = tools.filter((t) => t.slug !== tool.slug && t.category === tool.category);
  const more = related.length >= 3 ? related.slice(0, 3) : [...related, ...tools.filter((t) => t.slug !== tool.slug && t.category !== tool.category)].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${SITE}/${tool.slug}/`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: tool.short,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <nav className="text-sm text-[#55534c]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#1d4ed8]">Home</Link> <span aria-hidden>›</span>{" "}
        {cat && <><Link href={`/tools/${cat.slug}/`} className="hover:text-[#1d4ed8]">{cat.name}</Link> <span aria-hidden>›</span>{" "}</>}
        <span className="font-semibold text-[#14161a]">{tool.name}</span>
      </nav>
      <h1 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight">{tool.name}</h1>
      <p className="mt-3 text-[#55534c] leading-relaxed">{tool.intro}</p>

      <div className="mt-7">
        <ToolWidget slug={tool.slug} />
      </div>
      <p className="mt-3 text-sm text-[#55534c]">Free · No registration · Runs entirely in your browser — your data is never uploaded.</p>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-tight">How to use</h2>
        <ol className="mt-3 list-decimal ml-6 space-y-1.5 leading-relaxed">
          {tool.howTo.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <h3 className="mt-6 font-bold">Example</h3>
        <div className="mt-2 grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-[#e3ddcd] bg-white p-4">
            <p className="font-bold text-xs uppercase tracking-widest text-[#55534c]">Input</p>
            <p className="mt-1.5 font-mono break-words">{tool.example.input}</p>
          </div>
          <div className="rounded-xl border border-[#e3ddcd] bg-white p-4">
            <p className="font-bold text-xs uppercase tracking-widest text-[#55534c]">Output</p>
            <p className="mt-1.5 font-mono break-words">{tool.example.output}</p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-tight">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {tool.faq.map((f) => (
            <div key={f.q} className="rounded-xl border border-[#e3ddcd] bg-white p-4">
              <h3 className="font-bold">{f.q}</h3>
              <p className="mt-1 text-[#3f3d37] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-tight">Related tools</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {more.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>
    </div>
  );
}
