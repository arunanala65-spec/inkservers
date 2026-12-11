import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "InkServers is a free online tools portal: simple, fast utilities that run entirely in your browser, with no registration.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-ink">
      <h1>About InkServers</h1>
      <p>
        InkServers is a collection of free online tools for developers, creators, and everyone who
        needs a quick utility without the hassle. Encode Base64, test a regex, generate a QR code,
        convert an image — in seconds, with no sign-up and no uploads.
      </p>
      <h2>Our principles</h2>
      <ul>
        <li><strong>Free tools.</strong> The core tools are free to use, with no account required.</li>
        <li><strong>Privacy friendly.</strong> Tools run in your browser. Your input never reaches our servers.</li>
        <li><strong>No registration.</strong> Open a tool and use it. That is the whole flow.</li>
        <li><strong>Browser based.</strong> Nothing to install, on any device with a modern browser.</li>
      </ul>
      <h2>What is here</h2>
      <p>
        Start with our <Link href="/tools/encoding/">encoding tools</Link>,{" "}
        <Link href="/tools/developer/">developer tools</Link>,{" "}
        <Link href="/tools/generator/">generators</Link>, <Link href="/tools/text/">text tools</Link>, and{" "}
        <Link href="/tools/image/">image tools</Link>. New tools are added regularly based on what
        people actually search for and use.
      </p>
      <p>Questions or a tool request? Reach us at <a href="mailto:hello@inkservers.xyz">hello@inkservers.xyz</a>.</p>
    </div>
  );
}
