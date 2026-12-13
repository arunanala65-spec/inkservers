import type { Metadata } from "next";
import BugBountyBoard from "@/components/BugBountyBoard";
import { bountyLastUpdated, bountyPrograms } from "@/lib/bug-bounty";
import { SITE } from "@/lib/tools";

const description =
  "A daily radar of bug bounty programs worth checking — Web2 and Web3, with reward ranges, payment methods, and direct links to each official program page. Updated as new programs are spotted.";

export const metadata: Metadata = {
  title: "Bug Bounty Programs — Daily Radar",
  description,
  keywords:
    "bug bounty programs, new bug bounty, bug bounty rewards, web3 bug bounty, security researcher, vulnerability disclosure rewards",
  alternates: { canonical: `${SITE}/bug-bounty/` },
  openGraph: {
    title: "Bug Bounty Programs — Daily Radar",
    description,
    url: `${SITE}/bug-bounty/`,
    images: ["/opengraph-image"],
  },
};

export default function BugBountyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Bug Bounty Programs — Daily Radar",
    description,
    url: `${SITE}/bug-bounty/`,
    numberOfItems: bountyPrograms.length,
    itemListElement: bountyPrograms.slice(0, 30).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${p.name} bug bounty program`,
      url: p.url,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
        Bug Bounty Radar
      </h1>
      <p className="mt-3 text-lg text-[#55534c] max-w-2xl">
        Bug bounty programs worth checking today — Web2 and Web3, with reward
        ranges and a direct link to each official program page. The list is
        refreshed as new programs are spotted; last updated {bountyLastUpdated}.
      </p>
      <p className="mt-2 text-sm text-[#55534c] max-w-2xl">
        &ldquo;Spotted&rdquo; is the date a program appeared on our radar, not
        its launch date — many are long-running programs. Rewards and scope
        can change at any time, so always confirm the current rules on the
        official program page, and only test what is explicitly in scope.
      </p>

      <div className="mt-8">
        <BugBountyBoard programs={bountyPrograms} />
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-2xl font-black tracking-tight">
          How to use this radar
        </h2>
        <div className="mt-4 space-y-4 text-[#55534c] leading-relaxed">
          <p>
            <strong className="text-[#14161a]">Filter by what you hunt.</strong>{" "}
            Use the search and filters to narrow by Web2 or Web3, top reward,
            and payment method — some programs pay by bank transfer or PayPal,
            others in USDC or other crypto.
          </p>
          <p>
            <strong className="text-[#14161a]">Read the scope first.</strong>{" "}
            Every program defines which domains, apps, or contracts you may
            test and which vulnerability types qualify. Testing outside the
            scope can forfeit the reward and create legal risk.
          </p>
          <p>
            <strong className="text-[#14161a]">Verify before you invest time.</strong>{" "}
            Reward figures here are as reported when the program was spotted.
            The official program page is the only source of truth for current
            payouts, severity definitions, and reporting channels.
          </p>
          <p>
            Programs are surfaced from public security-community feeds, with
            the source credited on each card. Listings with dead links or
            doubtful payouts are held back rather than published.
          </p>
        </div>
      </section>
    </div>
  );
}
