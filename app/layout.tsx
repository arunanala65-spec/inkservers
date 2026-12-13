import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { categories, SITE } from "@/lib/tools";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "InkServers — Free Online Tools. No Hassle.", template: "%s | InkServers" },
  description:
    "Simple, fast, and free online tools for developers, creators, and everyone. No registration, privacy friendly, everything runs in your browser.",
  openGraph: {
    siteName: "InkServers",
    type: "website",
    title: "InkServers — Free Online Tools. No Hassle.",
    description: "Simple, fast, and free online tools for developers, creators, and everyone.",
  },
  twitter: {
    card: "summary_large_image",
    title: "InkServers — Free Online Tools. No Hassle.",
    description: "Simple, fast, and free online tools for developers, creators, and everyone.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-[#e3ddcd] bg-[#faf8f3]/95 sticky top-0 z-10">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-6 flex-wrap">
            <Link href="/" className="font-black tracking-tight text-xl">
              INK<span className="text-[#1d4ed8]">SERVERS</span>
            </Link>
            <nav className="flex gap-4 text-sm font-medium flex-wrap" aria-label="Tool categories">
              {categories.map((c) => (
                <Link key={c.slug} href={`/tools/${c.slug}/`} className="hover:text-[#1d4ed8]">
                  {c.name.replace(" Tools", "")}
                </Link>
              ))}
              <Link href="/bug-bounty/" className="hover:text-[#1d4ed8]">Bug Bounty</Link>
              <Link href="/guides/" className="hover:text-[#1d4ed8]">Guides</Link>
              <Link href="/about/" className="hover:text-[#1d4ed8]">About</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full">{children}</main>
        <footer className="border-t border-[#e3ddcd] mt-16">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-[#55534c] flex flex-wrap gap-x-8 gap-y-3 items-center justify-between">
            <p><strong className="text-[#14161a]">InkServers</strong> — Free tools. No hassle. Fast · Free · No registration required.</p>
            <nav className="flex gap-5" aria-label="Footer">
              <Link href="/bug-bounty/" className="hover:text-[#1d4ed8]">Bug Bounty</Link>
              <Link href="/about/" className="hover:text-[#1d4ed8]">About</Link>
              <Link href="/privacy-policy/" className="hover:text-[#1d4ed8]">Privacy Policy</Link>
              <Link href="/terms/" className="hover:text-[#1d4ed8]">Terms</Link>
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
