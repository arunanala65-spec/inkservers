export type GuideSection = { heading: string; body: string[] };
export type Guide = {
  slug: string;
  title: string;
  short: string;
  keywords: string;
  toolSlug: string;
  toolName: string;
  intro: string;
  sections: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-decode-a-jwt",
    title: "How to Decode a JWT (JSON Web Token)",
    short: "What a JWT is, how to read its header and payload, and how to check whether it has expired.",
    keywords: "how to decode jwt, jwt decoder, json web token explained, jwt payload",
    toolSlug: "jwt-decoder",
    toolName: "JWT Decoder",
    intro:
      "A JSON Web Token (JWT) is a compact, URL-safe way to pass claims between two parties — most commonly, a server telling your browser who you are after you log in. It looks like three blocks of gibberish separated by dots, but the first two blocks are just Base64-encoded JSON. Anyone can decode them; only the server can verify the signature.",
    sections: [
      {
        heading: "The three parts of a JWT",
        body: [
          "Header — a JSON object naming the signing algorithm (alg, usually HS256 or RS256) and the token type (typ: JWT).",
          "Payload — the claims: who the token is for (sub), who issued it (iss), when it was issued (iat), and when it expires (exp). It can also carry custom claims like roles or permissions.",
          "Signature — a hash of header + payload made with a secret key (HS256) or a private key (RS256). This is what proves the token was not tampered with.",
        ],
      },
      {
        heading: "How to decode a JWT step by step",
        body: [
          "1. Copy the full token — all three dot-separated parts.",
          "2. Paste it into a JWT decoder. The header and payload are decoded locally in your browser.",
          "3. Read the exp claim and convert it from a Unix timestamp to a date. If it is in the past, the token is expired and the server should reject it.",
          "4. Check the alg claim. A token with alg: none is unsigned and must never be trusted in production.",
        ],
      },
      {
        heading: "Decoding is not verifying",
        body: [
          "Decoding only reads the token. Verification re-computes the signature with the secret or public key and rejects tokens that were modified. Your API should always verify; decoding is for debugging.",
          "Never put secrets, passwords, or sensitive personal data in a JWT payload — anyone who holds the token can read it. Treat a JWT like a password: if it leaks, it can be used until it expires, so keep expiry times short and support revocation.",
        ],
      },
      {
        heading: "Common JWT problems",
        body: [
          "“Invalid signature” usually means the secret or key on the server does not match the one used to sign the token, or the token was copied with a missing character.",
          "“Token expired” means exp is in the past. The fix is to log in again and get a fresh token, or use a refresh token flow.",
          "A token that works locally but fails in production often points to a different secret between environments, or to clock skew between servers — check that server clocks are synchronized.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-mx-records",
    title: "How to Check MX Records (and Fix Email Delivery)",
    short: "What MX records are, how to look them up, and what to do when email stops arriving.",
    keywords: "how to check mx records, mx record lookup, email not receiving, mx record explained",
    toolSlug: "mx-record-check",
    toolName: "MX Record Check",
    intro:
      "When someone sends you an email, their mail server looks up your domain's MX (mail exchange) records to find which server should receive it. If those records are missing, wrong, or pointing at a dead server, your email bounces or vanishes. Checking MX records is the first step in almost every “I'm not receiving email” investigation.",
    sections: [
      {
        heading: "What MX records look like",
        body: [
          "Each MX record has a priority (a number) and a mail server hostname. Senders try the lowest priority first — for example, 10 mail.example.com — and fall back to higher numbers like 20 or 30 if that server is unreachable.",
          "A domain can have several MX records for redundancy. Google Workspace, for example, publishes five: aspmx.l.google.com at priority 1 and four alt servers at 5, 10, 10, and 10.",
        ],
      },
      {
        heading: "How to check MX records step by step",
        body: [
          "1. Enter your domain in an MX lookup tool — no @ or email address, just the domain.",
          "2. Confirm at least one MX record exists. None at all means the domain cannot receive email.",
          "3. Check the priorities are what your provider told you to set, and that the hostnames have no typos.",
          "4. Check SPF and DMARC too: SPF lists which servers may send mail for your domain, and DMARC tells receivers what to do when checks fail. Missing SPF is the most common reason legitimate mail lands in spam.",
        ],
      },
      {
        heading: "Common MX problems and fixes",
        body: [
          "No MX records: add them at your DNS provider exactly as your mail provider specifies, then wait for propagation — DNS changes can take minutes to a few hours depending on TTL.",
          "Wrong priority: if a backup server has a lower number than your main server, mail goes to the backup first. Lower numbers win.",
          "Old records left behind after switching providers: remove the previous provider's MX records, or mail may still route to the old inbox.",
          "Email works for some senders but not others: usually a propagation or caching issue. Check the records from a public resolver and compare with what your DNS panel shows.",
        ],
      },
      {
        heading: "MX, SPF, DKIM, and DMARC — the full picture",
        body: [
          "MX controls where incoming mail goes. SPF and DKIM authenticate outgoing mail, and DMARC ties them together with a policy. For reliable delivery you need all four: correct MX records, an SPF record listing your senders, DKIM signing, and a DMARC record (start with p=none to monitor, then move to quarantine or reject).",
        ],
      },
    ],
  },
  {
    slug: "cron-expression-examples",
    title: "Cron Expression Examples: Everyday Schedules Explained",
    short: "Cron syntax explained with practical examples — daily, weekly, monthly, and every few minutes.",
    keywords: "cron expression examples, cron schedule examples, cron syntax explained, crontab examples",
    toolSlug: "cron-expression-generator",
    toolName: "Cron Expression Generator",
    intro:
      "A cron expression is five fields — minute, hour, day of month, month, day of week — that describe when a job runs. Once you can read the five fields, you can read any schedule. This guide explains the syntax and gives copy-paste examples for the schedules people actually use.",
    sections: [
      {
        heading: "The five fields",
        body: [
          "Minute (0–59), hour (0–23), day of month (1–31), month (1–12), day of week (0–7, where 0 and 7 are both Sunday).",
          "An asterisk (*) means “every”. A slash sets a step: */15 in the minute field means every 15 minutes. A comma lists values (1,15), and a hyphen sets a range (1-5 for Monday to Friday).",
          "Read an expression left to right: 0 9 * * 1-5 is “minute 0, hour 9, every day, every month, weekdays 1 to 5” — every weekday at 09:00.",
        ],
      },
      {
        heading: "Copy-paste examples",
        body: [
          "Every day at midnight: 0 0 * * *",
          "Every weekday at 09:00: 0 9 * * 1-5",
          "Every 15 minutes: */15 * * * *",
          "Every hour on the hour: 0 * * * *",
          "First day of every month at 03:30: 30 3 1 * *",
          "Every Sunday at 22:00: 0 22 * * 0",
          "Twice a day, 08:00 and 20:00: 0 8,20 * * *",
          "Every 6 hours: 0 */6 * * *",
        ],
      },
      {
        heading: "Mistakes to avoid",
        body: [
          "Day of month AND day of week together: in standard cron, if both are restricted, the job runs when either matches — not both. Keep one of them * unless you know your cron implementation's behavior.",
          "Timezone: cron runs in the server's timezone, not yours. A job set for 09:00 on a server in UTC runs at a different local time than you expect — always confirm the server timezone, especially near midnight and across daylight saving changes.",
          "Too frequent jobs: */1 * * * * runs every minute. Make sure the job finishes before the next run starts, or overlapping runs will pile up.",
          "Forgetting the year field: standard cron has no year field. For once-a-year jobs, use a specific month and day, like 0 0 1 1 * for New Year's Day.",
        ],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
