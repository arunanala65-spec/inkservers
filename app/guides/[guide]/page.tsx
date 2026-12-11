import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideBySlug, guides } from "@/lib/guides";
import { SITE } from "@/lib/tools";

export function generateStaticParams() {
  return guides.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const { guide: slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} | InkServers`,
    description: guide.short,
    keywords: guide.keywords,
    alternates: { canonical: `${SITE}/guides/${guide.slug}/` },
    openGraph: {
      title: `${guide.title} | InkServers`,
      description: guide.short,
      url: `${SITE}/guides/${guide.slug}/`,
      type: "article",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: `${guide.title} | InkServers`, description: guide.short, images: ["/opengraph-image"] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ guide: string }> }) {
  const { guide: slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.short,
    author: { "@type": "Organization", name: "InkServers", url: SITE },
    publisher: { "@type": "Organization", name: "InkServers", url: SITE },
    mainEntityOfPage: `${SITE}/guides/${guide.slug}/`,
  };
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <p className="text-sm font-bold text-[#1d4ed8] uppercase tracking-wide">
        <Link href="/guides/" className="hover:underline">Guides</Link>
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">{guide.title}</h1>
      <p className="mt-4 text-lg text-[#55534c] leading-relaxed">{guide.intro}</p>
      <div className="mt-6 rounded-2xl border border-[#1d4ed8]/30 bg-[#1d4ed8]/5 p-5 flex flex-wrap items-center gap-4">
        <p className="font-semibold flex-1 min-w-[220px]">Try it yourself — no sign-up, runs in your browser.</p>
        <Link href={`/${guide.toolSlug}/`} className="btn">Open the {guide.toolName} →</Link>
      </div>
      {guide.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-2xl font-black tracking-tight">{s.heading}</h2>
          <div className="mt-3 space-y-3 text-[#33322e] leading-relaxed">
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      ))}
      <section className="mt-12 rounded-2xl border border-[#e3ddcd] bg-white p-5">
        <h2 className="font-black text-lg">More guides</h2>
        <ul className="mt-3 space-y-2">
          {guides.filter((g) => g.slug !== guide.slug).map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`} className="font-semibold text-[#1d4ed8] hover:underline">{g.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
