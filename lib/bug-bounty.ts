// Bug bounty radar data.
// Updated by the scheduled #bugbounty hashtag check on X (no X API, and
// the hashtag is the only source): new programs are parsed, deduplicated
// by program URL, link-checked, and prepended here.
// Entries whose link is dead, whose reward looks implausible, or whose
// payout is doubtful are held back instead of published.
// "spotted" is the date the program appeared in the source feed — it does
// NOT mean the program launched that day. Always verify scope and rewards
// on the official program page before testing.

export type BountyProgram = {
  name: string;
  url: string;
  /** Reward ranges as reported, e.g. "Critical up to $5,000 · High $1,000–$3,000" */
  rewards: string;
  /** Highest reported reward in USD, for sorting/filtering. Omit if unknown. */
  maxRewardUsd?: number;
  payment?: string;
  type: "Web2" | "Web3" | "Other";
  /** YYYY-MM-DD the program was spotted in the source feed. */
  spotted: string;
  sourceUrl: string;
  source: string;
};

export const bountyLastUpdated = "2026-12-14";

export const bountyPrograms: BountyProgram[] = [
  {
    name: "Urban Company",
    url: "https://hackerone.com/urbancompany",
    rewards: "Critical $4,000 · Medium $600 · Low $200 (via HackerOne)",
    maxRewardUsd: 4000,
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/yakeWeb3/status/2132156773025173587",
    source: "@yakeWeb3",
  },
  {
    name: "UPVED",
    url: "https://www.upved.org/bug-bounty",
    rewards: "Critical $1,000–$2,500 · High $500–$1,000 · Medium $150–$500 · Low $50–$150 · paid within 30 days of validation",
    maxRewardUsd: 2500,
    payment: "Bank transfer / PayPal",
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2132115574864105842",
    source: "@masarifQ",
  },
  {
    name: "GroveX",
    url: "https://www.grovex.io/bug-bounty",
    rewards: "Critical up to $5,000 · High $1,000–$3,000 · Medium $250–$1,000 · Low $50–$250",
    maxRewardUsd: 5000,
    type: "Web3",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2132084809887543709",
    source: "@masarifQ",
  },
  {
    name: "Espressif",
    url: "https://www.espressif.com/en/solutions/product-security",
    rewards: "$200–$3,600",
    maxRewardUsd: 3600,
    payment: "Bank transfer",
    type: "Other",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2132084809887543709",
    source: "@masarifQ",
  },
  {
    name: "Mozilla Client",
    url: "https://www.mozilla.org/en-US/security/client-bug-bounty/",
    rewards: "Highest Impact up to $20,000 · Higher Impact up to $10,000 · High Impact up to $3,000",
    maxRewardUsd: 20000,
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2132038164856614959",
    source: "@masarifQ",
  },
  {
    name: "Microsoft Copilot",
    url: "https://www.microsoft.com/en-us/msrc/bounty-ai",
    rewards: "$250–$20,000",
    maxRewardUsd: 20000,
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2132038164856614959",
    source: "@masarifQ",
  },
  {
    name: "Tori Finance",
    url: "https://docs.tori.finance/security/audits",
    rewards: "Critical up to $1,000,000 · High $10,000–$50,000 · Medium $1,000–$10,000 · Low up to $1,000",
    maxRewardUsd: 1000000,
    type: "Web3",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2132014582172619126",
    source: "@masarifQ",
  },
  {
    name: "National Compute",
    url: "https://docs.nationalcompute.com/bug-bounty/",
    rewards: "Critical $10,000 minimum · High $1,000 · Medium $250 · Low no reward",
    maxRewardUsd: 10000,
    payment: "PayPal",
    type: "Other",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2131985450789470466",
    source: "@masarifQ",
  },
  {
    name: "Telegram",
    url: "https://core.telegram.org/bug-bounty",
    rewards: "$100–$100,000 or more",
    maxRewardUsd: 100000,
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2131920185502380330",
    source: "@masarifQ",
  },
  {
    name: "Swisscom",
    url: "https://www.swisscom.ch/en/about/security/bug-bounty.html",
    rewards: "CHF 100–CHF 10,000",
    payment: "Bank transfer",
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2131920185502380330",
    source: "@masarifQ",
  },
  {
    name: "CDN77",
    url: "https://client.cdn77.com/bug-bounty",
    rewards: "P1 $1,000–$2,000 · P2 $800–$1,000 · P3 $400–$800 · P4 $200–$400 · P5 $100–$200",
    maxRewardUsd: 2000,
    type: "Web2",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2131920190158057553",
    source: "@masarifQ",
  },
  {
    name: "Flexa",
    url: "https://flexa.co/security/bug-bounty-program",
    rewards: "$500–$150,000",
    maxRewardUsd: 150000,
    type: "Web3",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/masarifQ/status/2131902118923817223",
    source: "@masarifQ",
  },
  {
    name: "Tari (Minotari)",
    url: "https://github.com/tari-project/tari/blob/development/SECURITY.md",
    rewards: "Critical 200,000–250,000 XTM · High 150,000 XTM · Medium 60,000 XTM · Low 15,000 XTM",
    payment: "XTM token",
    type: "Web3",
    spotted: "2026-12-13",
    sourceUrl: "https://x.com/W3B_AI_SR/status/2131856466638405861",
    source: "@W3B_AI_SR",
  },
  {
    name: "Aurasell",
    url: "https://aurasell.ai/bug-bounty",
    rewards: "Critical $1,000 · High $500 · Medium $200 · Low $5",
    maxRewardUsd: 1000,
    type: "Web2",
    spotted: "2026-12-12",
    sourceUrl: "https://x.com/masarifQ/status/2131745039714058268",
    source: "@masarifQ",
  },
  {
    name: "Nozbe",
    url: "https://nozbe.com/bug-bounty/",
    rewards: "Critical $800 or more · High $300 or more · Medium $100 or more · Low $30 or more",
    maxRewardUsd: 800,
    payment: "PayPal",
    type: "Web2",
    spotted: "2026-12-12",
    sourceUrl: "https://x.com/masarifQ/status/2131745039714058268",
    source: "@masarifQ",
  },
  {
    name: "Pharmafist",
    url: "https://www.pharmafist.com/bug-bounty",
    rewards: "Critical ₹600 · High ₹300 · Medium ₹150 · Low ₹15",
    payment: "Bank transfer",
    type: "Web2",
    spotted: "2026-12-12",
    sourceUrl: "https://x.com/masarifQ/status/2131745045267251584",
    source: "@masarifQ",
  },
  {
    name: "BlancVPN",
    url: "https://blancvpn.com/bug-bounty",
    rewards: "Critical $15,000–$50,000 · High $2,000–$15,000 · Medium $500–$2,000 · Low up to $500",
    maxRewardUsd: 50000,
    type: "Web2",
    spotted: "2026-12-12",
    sourceUrl: "https://x.com/masarifQ/status/2131713619108954597",
    source: "@masarifQ",
  },

];
