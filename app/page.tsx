import type { Metadata } from "next";
import Link from "next/link";
import HomeSearch from "@/components/HomeSearch";
import { categories, toolsInCategory } from "@/lib/tools";
import { SITE } from "@/lib/tools";


export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: `${SITE}/`, type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "InkServers",
      description: "Simple, fast, and free online tools for developers, creators, and everyone. No registration, privacy friendly, everything runs in your browser.",
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "InkServers",
      url: `${SITE}/`,
      logo: `${SITE}/icon.svg`,
    },
  ],
};

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="py-14 sm:py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#1d4ed8]">Free Online Utilities</p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight">Your Everyday Toolkit.</h1>
        <p className="mt-4 text-lg text-[#55534c] max-w-2xl mx-auto">
          Simple, powerful and free online tools for developers, creators, and everyone.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold">
          {["Free tools", "Privacy friendly", "No registration", "Browser based"].map((b) => (
            <li key={b} className="rounded-full border border-[#d6d0c2] bg-white px-3.5 py-1.5">{b}</li>
          ))}
        </ul>
        <div className="mt-9 max-w-xl mx-auto text-left">
          <HomeSearch />
        </div>
      </section>

      <section className="pb-6">
        <h2 className="text-2xl font-extrabold tracking-tight">Browse by Category</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.slug} href={`/tools/${c.slug}/`} className="rounded-2xl border border-[#e3ddcd] bg-white p-5 hover:border-[#1d4ed8] transition">
              <h3 className="font-bold text-lg">{c.name}</h3>
              <p className="mt-1 text-sm text-[#55534c]">{c.blurb}</p>
              <p className="mt-3 text-sm font-semibold text-[#1d4ed8]">
                {toolsInCategory(c.slug).length} tool{toolsInCategory(c.slug).length === 1 ? "" : "s"} →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-10 max-w-3xl">
        <h2 className="text-2xl font-extrabold tracking-tight">Why InkServers?</h2>
        <p className="mt-3 leading-relaxed text-[#3f3d37]">
          Most online tools make you sign up, sit through pop-ups, or upload your files to a server you
          know nothing about. InkServers does the opposite: every tool runs entirely in your browser,
          works instantly, and asks for nothing. Your text, images, and data never leave your device.
        </p>
        <p className="mt-3 leading-relaxed text-[#3f3d37]">
          From Base64 and URL encoding to JSON formatting, JWT decoding, password generation, and image
          conversion and MX record checks — everyday tools, each on its own page, with more added regularly.
        </p>
      </section>
    </div>
  );
}
