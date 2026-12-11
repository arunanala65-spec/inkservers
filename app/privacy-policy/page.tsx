import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How InkServers handles your data: tools run in your browser and your input is never uploaded.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-ink">
      <h1>Privacy Policy</h1>
      <p><em>Last updated: December 10, 2026</em></p>
      <h2>Your tool input stays on your device</h2>
      <p>
        Every InkServers tool runs entirely in your browser using JavaScript. Text you type, files
        you convert, and values you generate are processed locally and are never transmitted to,
        stored on, or accessible by our servers.
      </p>
      <h2>Information we collect</h2>
      <p>
        We do not require accounts and do not collect names, email addresses, or passwords to use
        the tools. Like most websites, our hosting provider may record standard server logs (IP
        address, browser type, pages visited) for security and reliability.
      </p>
      <h2>Cookies, analytics, and advertising</h2>
      <p>
        We may use privacy-respecting analytics to understand which tools are popular, and we may
        display advertising (for example, Google AdSense) to keep the tools free. Advertising
        partners may use cookies to serve and measure ads, subject to their own privacy policies.
        You can control cookies in your browser settings and opt out of personalized advertising
        through your Google account settings.
      </p>
      <h2>Third-party links</h2>
      <p>
        Some pages may link to third-party websites or affiliate offers. We are not responsible for
        the privacy practices of those sites.
      </p>
      <h2>Changes and contact</h2>
      <p>
        We may update this policy as the site grows; the date above will change when we do.
        Questions: <a href="mailto:hello@inkservers.xyz">hello@inkservers.xyz</a>.
      </p>
    </div>
  );
}
