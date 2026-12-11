import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the free InkServers online tools.",
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose-ink">
      <h1>Terms of Use</h1>
      <p><em>Last updated: December 10, 2026</em></p>
      <h2>The service</h2>
      <p>
        InkServers provides free browser-based utilities. By using the site you agree to these terms.
        If you do not agree, please do not use the site.
      </p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Use the tools only for lawful purposes.</li>
        <li>Do not attempt to disrupt, overload, or gain unauthorized access to the site.</li>
        <li>You are responsible for how you use generated output (for example, hashes, codes, and converted files).</li>
      </ul>
      <h2>No warranty</h2>
      <p>
        The tools are provided “as is”, without warranty of any kind. We work to keep them accurate
        and available, but we do not guarantee that output is error-free or fit for a particular
        purpose. Verify important results independently.
      </p>
      <h2>Liability</h2>
      <p>
        To the maximum extent permitted by law, InkServers is not liable for damages arising from
        use of, or inability to use, the site or its tools.
      </p>
      <h2>Changes and contact</h2>
      <p>
        We may update these terms as the site evolves. Questions:{" "}
        <a href="mailto:hello@inkservers.xyz">hello@inkservers.xyz</a>.
      </p>
    </div>
  );
}
