export type Category = {
  slug: string;
  name: string;
  blurb: string;
};

export type Tool = {
  slug: string;
  name: string;
  short: string;
  category: string;
  keywords: string;
  intro: string;
  howTo: string[];
  example: { input: string; output: string };
  faq: { q: string; a: string }[];
};

export const SITE = "https://inkservers.xyz";

export const categories: Category[] = [
  { slug: "encoding", name: "Encoding Tools", blurb: "Encode and decode text for URLs, APIs, and data transfer." },
  { slug: "developer", name: "Developer Tools", blurb: "Everyday utilities for building, testing, and debugging software." },
  { slug: "generator", name: "Generator Tools", blurb: "Generate identifiers, hashes, and codes in one click." },
  { slug: "text", name: "Text Tools", blurb: "Write, preview, and transform text without installing anything." },
  { slug: "image", name: "Image Tools", blurb: "Convert images right in your browser — files never leave your device." },
];

const privacyFaq = {
  q: "Is my data uploaded to a server?",
  a: "No. This tool runs entirely in your browser using JavaScript. Your input is never sent to InkServers or any third party.",
};

export const tools: Tool[] = [
  {
    slug: "base64-encoder",
    name: "Base64 Encoder / Decoder",
    short: "Encode text to Base64 or decode Base64 back to text, with full Unicode support.",
    category: "encoding",
    keywords: "base64 encode, base64 decode, base64 converter online",
    intro:
      "Base64 turns binary data and text into a safe ASCII string that can travel through email, JSON, URLs, and APIs. This free Base64 encoder and decoder handles Unicode correctly, so emoji and non-English text survive the round trip.",
    howTo: ["Paste or type your text in the input box.", "Choose Encode or Decode — the result updates instantly.", "Copy the output with one click."],
    example: { input: "Hello, InkServers!", output: "SGVsbG8sIElua1NlcnZlcnMh" },
    faq: [
      { q: "What is Base64 used for?", a: "Embedding images in HTML/CSS, sending binary data in JSON, HTTP Basic Auth headers, and storing data in text-only systems." },
      { q: "Is Base64 encryption?", a: "No. Base64 is an encoding, not encryption — anyone can decode it. Never use it to hide secrets." },
      privacyFaq,
    ],
  },
  {
    slug: "url-encoder",
    name: "URL Encoder / Decoder",
    short: "Percent-encode URLs and query strings, or decode them back to readable text.",
    category: "encoding",
    keywords: "url encode, url decode, percent encoding online",
    intro:
      "Spaces, ampersands, and other special characters break URLs unless they are percent-encoded. This tool encodes a full URL or a single component and decodes percent-encoded strings back to plain text.",
    howTo: ["Paste the URL or text you want to convert.", "Pick Encode or Decode, and component mode for query values.", "Copy the result into your link, API call, or code."],
    example: { input: "hello world & friends", output: "hello%20world%20%26%20friends" },
    faq: [
      { q: "When should I use component mode?", a: "Use component mode for a single query-string value, where characters like & and = must be encoded. Use full-URL mode when encoding a complete address." },
      { q: "Why is a space sometimes shown as +?", a: "In query strings, + is a legacy encoding for space. Percent-encoding uses %20, which works everywhere in a URL." },
      privacyFaq,
    ],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    short: "Generate random version 4 UUIDs in bulk, using your browser's secure random source.",
    category: "generator",
    keywords: "uuid generator, guid generator, uuid v4 online",
    intro:
      "A UUID (universally unique identifier) is a 128-bit value used as a database key, request ID, or file name. This generator creates cryptographically random version 4 UUIDs — one at a time or in bulk.",
    howTo: ["Choose how many UUIDs you need.", "Click Generate for a fresh batch.", "Copy one, or copy the whole list."],
    example: { input: "Generate 1 UUID", output: "3f9c2a1e-7b4d-4e8a-9c1f-2d5a6b7e8f90" },
    faq: [
      { q: "Are these UUIDs really unique?", a: "Version 4 UUIDs have 122 random bits, so collisions are astronomically unlikely in practice." },
      { q: "What is the difference between UUID and GUID?", a: "They are the same format. GUID is Microsoft's name for a UUID." },
      privacyFaq,
    ],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    short: "Compute MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes of any text instantly.",
    category: "generator",
    keywords: "hash generator, sha256 online, md5 generator, sha512",
    intro:
      "A hash function turns any input into a fixed-length fingerprint. Use this tool to verify file checksums, compare values, or see how SHA-256 and other algorithms represent your text.",
    howTo: ["Type or paste your text.", "All five hashes update as you type.", "Copy the hash you need."],
    example: { input: "inkservers", output: "SHA-256: computed instantly in your browser" },
    faq: [
      { q: "Can I reverse a hash?", a: "No. Hashes are one-way. The only way back is guessing the input and comparing hashes." },
      { q: "Should I use MD5 or SHA-1 for security?", a: "No — both are broken for security purposes. Use SHA-256 or stronger, and a dedicated password hash like bcrypt or Argon2 for passwords." },
      privacyFaq,
    ],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    short: "Test regular expressions against sample text with live match highlighting.",
    category: "developer",
    keywords: "regex tester, regular expression tester online, regex checker",
    intro:
      "Write a regular expression, add flags, and see every match highlighted in your test text as you type — including capture groups. Perfect for validating emails, extracting numbers, or cleaning up data.",
    howTo: ["Enter your pattern and flags (g, i, m, s).", "Paste the text you want to test against.", "Matches highlight live; group details are listed below."],
    example: { input: "Pattern: \\d+  ·  Text: order 1234 shipped", output: "Match: 1234" },
    faq: [
      { q: "Which regex flavor is this?", a: "JavaScript's built-in RegExp engine — the same one used in browsers and Node.js." },
      { q: "What do the flags mean?", a: "g finds all matches, i ignores case, m makes ^ and $ match line boundaries, and s lets . match newlines." },
      privacyFaq,
    ],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    short: "Turn any link or text into a downloadable QR code PNG — no watermark, no sign-up.",
    category: "generator",
    keywords: "qr code generator, free qr code, qr code maker online",
    intro:
      "Create a QR code for a website, Wi-Fi details, contact info, or plain text. Pick a size and error-correction level, then download a crisp PNG ready for print or sharing.",
    howTo: ["Enter a URL or any text.", "Adjust size and error correction if needed.", "Download the PNG."],
    example: { input: "https://inkservers.xyz", output: "A scannable QR code image (PNG)" },
    faq: [
      { q: "Do these QR codes expire?", a: "No. The data is encoded directly in the image, so the code works forever with no account or tracking." },
      { q: "What error-correction level should I choose?", a: "M is a good default. Choose Q or H if the code will be printed small, damaged, or partly covered by a logo." },
      privacyFaq,
    ],
  },
  {
    slug: "markdown-editor",
    name: "Markdown Editor",
    short: "Write Markdown with a live preview, then copy the HTML or download the .md file.",
    category: "text",
    keywords: "markdown editor online, markdown preview, md editor",
    intro:
      "Draft READMEs, blog posts, and documentation with a side-by-side live preview. Supports headings, bold, italic, links, images, lists, code blocks, blockquotes, and tables.",
    howTo: ["Write Markdown on the left.", "Watch the rendered preview on the right.", "Copy the HTML or download the .md file."],
    example: { input: "# Hello\n\nThis is **bold**.", output: "A rendered heading and paragraph" },
    faq: [
      { q: "Does it support tables and code blocks?", a: "Yes — GitHub-style tables and fenced code blocks with triple backticks are supported." },
      { q: "Is my document saved anywhere?", a: "No. Everything stays in your browser tab. Download the .md file to keep your work." },
      privacyFaq,
    ],
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    short: "Convert PNG, JPG, and WebP images in your browser — no uploads, no watermarks.",
    category: "image",
    keywords: "image converter, png to jpg, jpg to png, webp converter online",
    intro:
      "Convert images between PNG, JPEG, and WebP, control quality, and optionally resize — all locally with the Canvas API. Your photos are never uploaded, which makes this safe for private images too.",
    howTo: ["Drop an image or click to choose one.", "Pick the output format, quality, and optional width.", "Download the converted file."],
    example: { input: "photo.png (2.4 MB)", output: "photo.webp — typically much smaller" },
    faq: [
      { q: "Which format should I choose?", a: "WebP gives the smallest files for the web, JPEG suits photos, and PNG is best for graphics with transparency or sharp edges." },
      { q: "Are my images uploaded?", a: "No. Conversion happens on your device with the Canvas API. Nothing leaves your browser." },
      privacyFaq,
    ],
  },
  {
    slug: "word-counter", name: "Word Counter", category: "text",
    short: "Count words, characters, sentences, and reading time as you type.",
    keywords: "word counter, character counter, count words online",
    intro: "Whether you are trimming an essay to a word limit or checking a meta description, this word counter updates instantly: words, characters with and without spaces, sentences, paragraphs, and estimated reading time.",
    howTo: ["Paste or type your text.", "Counts update live as you edit.", "Check reading time before you publish."],
    example: { input: "Free tools. No hassle.", output: "4 words · 22 characters" },
    faq: [
      { q: "How is reading time estimated?", a: "At an average adult reading speed of about 200 words per minute." },
      { q: "Does it count hyphenated words as one or two?", a: "Words are split on whitespace, so a hyphenated compound counts as one word — the same way most word processors count." },
      privacyFaq,
    ],
  },
  {
    slug: "text-case-converter", name: "Text Case Converter", category: "text",
    short: "Convert text to UPPERCASE, lowercase, Title Case, camelCase, snake_case, and more.",
    keywords: "case converter, uppercase to lowercase, title case converter, camelcase",
    intro: "Fix caps-lock accidents, format headings, or turn a phrase into a variable name. Convert between upper, lower, title, sentence, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE in one click.",
    howTo: ["Paste your text.", "Every case format appears instantly.", "Copy the format you need."],
    example: { input: "free online tools", output: "Free Online Tools · freeOnlineTools · free_online_tools" },
    faq: [
      { q: "Which case should I use for variable names?", a: "camelCase in JavaScript and Java, snake_case in Python and databases, PascalCase for classes and components, kebab-case for URLs and CSS classes." },
      { q: "Does title case capitalize small words like 'the'?", a: "This converter capitalizes every word, which suits headings and titles. Adjust articles manually if your style guide requires it." },
      privacyFaq,
    ],
  },
  {
    slug: "html-entity-encoder", name: "HTML Entity Encoder / Decoder", category: "encoding",
    short: "Encode special characters as HTML entities or decode entities back to text.",
    keywords: "html entity encode, html entities decoder, escape html online",
    intro: "Characters like <, >, &, and quotes have special meaning in HTML. Encode them as entities (&lt;, &amp;, &#39;) to display code safely, or decode entities back to readable text.",
    howTo: ["Paste your text or HTML.", "Choose Encode or Decode.", "Copy the converted result."],
    example: { input: "<p>Tom & Jerry</p>", output: "&lt;p&gt;Tom &amp; Jerry&lt;/p&gt;" },
    faq: [
      { q: "When do I need HTML entities?", a: "When showing code samples, user input, or symbols like © and — inside HTML without the browser interpreting them as markup." },
      { q: "Named or numeric entities?", a: "Both work. Named entities (&copy;) are readable; numeric entities (&#169;) cover every character. This tool can produce either." },
      privacyFaq,
    ],
  },
  {
    slug: "html-formatter", name: "HTML Formatter", category: "developer",
    short: "Beautify messy HTML with clean indentation, right in your browser.",
    keywords: "html formatter, html beautifier, format html online",
    intro: "Minified or badly indented HTML is painful to read. Paste it here to get clean, consistently indented markup you can actually debug and edit.",
    howTo: ["Paste your HTML.", "Formatted output appears instantly.", "Copy it back into your project."],
    example: { input: "<div><p>Hello</p></div>", output: "<div>\n  <p>Hello</p>\n</div>" },
    faq: [
      { q: "Will formatting change how my page renders?", a: "Indentation adds whitespace between block elements, which browsers collapse. Inline elements can gain small gaps, so check tight inline layouts after formatting." },
      { q: "Does it validate my HTML?", a: "No — it only indents. Use your browser dev tools or a validator to catch unclosed tags." },
      privacyFaq,
    ],
  },
  {
    slug: "css-minifier", name: "CSS Minifier", category: "developer",
    short: "Minify CSS by removing comments and whitespace to shrink file size.",
    keywords: "css minifier, minify css online, compress css",
    intro: "Smaller CSS loads faster. This minifier strips comments, unnecessary whitespace, and trailing semicolons, and shows exactly how many bytes you saved.",
    howTo: ["Paste your CSS.", "See the minified output and size savings.", "Copy or download the result."],
    example: { input: "body { color: #ffffff; }", output: "body{color:#fff}" },
    faq: [
      { q: "Is minified CSS safe to use in production?", a: "Yes — minification only removes characters browsers ignore. Keep your original file for editing and ship the minified one." },
      { q: "How much smaller will my CSS get?", a: "Typically 15–30% from whitespace and comments alone, before gzip compression shrinks it further." },
      privacyFaq,
    ],
  },
  {
    slug: "javascript-minifier", name: "JavaScript Minifier", category: "developer",
    short: "Minify JavaScript by stripping comments and excess whitespace.",
    keywords: "javascript minifier, minify js online, compress javascript",
    intro: "Remove comments and unnecessary whitespace from JavaScript to reduce download size. String literals are preserved exactly, and the tool reports your byte savings.",
    howTo: ["Paste your JavaScript.", "Review the minified output.", "Test it, then copy it into production."],
    example: { input: "// greet\nfunction hi() { return 'hello'; }", output: "function hi(){return'hello';}" },
    faq: [
      { q: "Does this rename variables like Uglify or Terser?", a: "No. It only removes comments and whitespace, which is safer for quick use but less aggressive than a full bundler minifier." },
      { q: "Should I test minified code before deploying?", a: "Always. Run your app or tests once with the minified file, especially if the original relies on automatic semicolon insertion." },
      privacyFaq,
    ],
  },
  {
    slug: "json-formatter", name: "JSON Formatter & Validator", category: "developer",
    short: "Format, validate, and minify JSON with clear error messages.",
    keywords: "json formatter, json validator, pretty print json, json beautifier",
    intro: "Paste raw JSON from an API or log file to pretty-print it with proper indentation, validate the syntax, or minify it back to one line. Errors point you to the problem.",
    howTo: ["Paste your JSON.", "Choose indent size, or Minify.", "Copy the formatted result."],
    example: { input: "{\"name\":\"InkServers\",\"free\":true}", output: "{\n  \"name\": \"InkServers\",\n  \"free\": true\n}" },
    faq: [
      { q: "Why does my JSON fail validation?", a: "Common causes: trailing commas, single quotes instead of double quotes, unquoted keys, and comments — none of which JSON allows." },
      { q: "Is my JSON uploaded anywhere?", a: "No. Parsing happens in your browser, so API responses with sensitive data stay on your device." },
      privacyFaq,
    ],
  },
  {
    slug: "json-to-csv", name: "JSON to CSV Converter", category: "developer",
    short: "Convert a JSON array of objects into a downloadable CSV file.",
    keywords: "json to csv, convert json to csv online, json csv converter",
    intro: "Turn API responses and exported data into a spreadsheet-ready CSV. Paste a JSON array of objects and download a CSV with headers taken from every key found.",
    howTo: ["Paste a JSON array like [{\"name\":\"Ana\",\"age\":30}].", "Preview the table.", "Download the .csv file."],
    example: { input: "[{\"name\":\"Ana\",\"age\":30}]", output: "name,age\nAna,30" },
    faq: [
      { q: "What if objects have different keys?", a: "The CSV includes the union of all keys as columns; missing values are left empty." },
      { q: "How are nested objects handled?", a: "Nested objects and arrays are written as JSON text inside the cell, properly quoted for spreadsheet apps." },
      privacyFaq,
    ],
  },
  {
    slug: "unix-timestamp-converter", name: "Unix Timestamp Converter", category: "developer",
    short: "Convert Unix timestamps to dates and dates back to timestamps.",
    keywords: "unix timestamp converter, epoch converter, timestamp to date",
    intro: "Unix time counts seconds since 1 January 1970 UTC. Convert any timestamp to a human date in UTC and your local timezone, or pick a date to get its timestamp — in seconds or milliseconds.",
    howTo: ["See the current timestamp ticking live.", "Paste a timestamp to convert it, or pick a date.", "Copy the value you need."],
    example: { input: "1700000000", output: "2023-11-14T22:13:20.000Z" },
    faq: [
      { q: "Seconds or milliseconds?", a: "Unix timestamps are traditionally seconds (10 digits today). JavaScript uses milliseconds (13 digits). This tool detects both automatically." },
      { q: "What is the year 2038 problem?", a: "32-bit signed timestamps overflow in January 2038. Modern 64-bit systems are unaffected." },
      privacyFaq,
    ],
  },
  {
    slug: "color-picker", name: "Color Picker", category: "image",
    short: "Pick a color and get HEX, RGB, and HSL values plus matching shades.",
    keywords: "color picker, hex to rgb, rgb to hex, hsl converter",
    intro: "Choose any color visually or type a HEX value to get RGB and HSL equivalents, a row of lighter and darker shades, and one-click copying for your CSS.",
    howTo: ["Click the swatch or type a HEX code.", "Read HEX, RGB, and HSL values.", "Click any shade to copy it."],
    example: { input: "#1d4ed8", output: "rgb(29, 78, 216) · hsl(224, 76%, 48%)" },
    faq: [
      { q: "HEX, RGB, or HSL — which should I use in CSS?", a: "HEX is compact for fixed colors, RGB suits transparency with rgba(), and HSL is easiest for building shade scales by adjusting lightness." },
      { q: "Are the shades generated from my color?", a: "Yes — shades keep the same hue and saturation while stepping lightness up and down." },
      privacyFaq,
    ],
  },
  {
    slug: "password-generator", name: "Password Generator", category: "generator",
    short: "Generate strong random passwords with your browser's secure random source.",
    keywords: "password generator, strong password, random password generator",
    intro: "Create strong, unique passwords using cryptographically secure randomness from your browser. Control length and character sets, generate several at once, and see the estimated strength in bits of entropy.",
    howTo: ["Set length and character types.", "Generate a batch of passwords.", "Copy one into your password manager."],
    example: { input: "16 characters, all sets", output: "A random password like X7!qP2#mZ9$vL4&k" },
    faq: [
      { q: "Are these passwords really random?", a: "Yes — they use crypto.getRandomValues, the same secure source browsers use for keys, not Math.random." },
      { q: "How long should my password be?", a: "At least 12 characters for important accounts, 16 or more where allowed, and unique for every site. A password manager makes this painless." },
      privacyFaq,
    ],
  },
  {
    slug: "jwt-decoder", name: "JWT Decoder", category: "developer",
    short: "Decode a JSON Web Token's header and payload and check its expiry.",
    keywords: "jwt decoder, decode jwt online, json web token debugger",
    intro: "Paste a JSON Web Token to inspect its header and payload claims — issuer, subject, issued-at, and expiry — decoded locally. Your token is never sent to a server, which matters because tokens are credentials.",
    howTo: ["Paste the full JWT (three dot-separated parts).", "Read the decoded header and payload.", "Check the expiry status before debugging further."],
    example: { input: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.…", output: "{\"alg\":\"HS256\",\"typ\":\"JWT\"} + payload claims" },
    faq: [
      { q: "Does decoding verify the signature?", a: "No. Anyone can decode a JWT payload — verification needs the secret or public key and happens on your server. Never put secrets in a JWT payload." },
      { q: "Is it safe to paste my token here?", a: "This decoder runs entirely in your browser and sends nothing anywhere. Still, treat tokens like passwords and avoid pasting production tokens into sites you do not trust." },
      privacyFaq,
    ],
  },
  {
    slug: "mx-record-check", name: "MX Record Check", category: "developer",
    short: "Look up a domain's MX records, mail servers, SPF, and DMARC.",
    keywords: "mx record check, mx lookup, check mx records, mail server lookup, spf dmarc check",
    intro: "MX records tell the internet which mail servers accept email for a domain. Enter any domain to see its MX records sorted by priority, plus its SPF and DMARC records — the first things to check when email stops arriving or lands in spam.",
    howTo: ["Enter a domain, for example gmail.com.", "Click Check MX Records.", "Review mail servers by priority, plus SPF and DMARC status."],
    example: { input: "gmail.com", output: "5 gmail-smtp-in.l.google.com · 10 alt1.gmail-smtp-in.l.google.com · …" },
    faq: [
      { q: "What does MX priority mean?", a: "Lower numbers are tried first. Senders deliver to the lowest-priority mail server available and fall back to higher numbers if it is unreachable." },
      { q: "Why does my domain show no MX records?", a: "Either the domain cannot receive email, or the records were just added and have not propagated yet — DNS changes can take minutes to a few hours depending on TTL." },
      { q: "What are SPF and DMARC?", a: "SPF lists which servers may send mail for your domain; DMARC tells receivers what to do when SPF or DKIM checks fail. Both strongly affect whether your email lands in the inbox or spam." },
      { q: "Is the lookup private?", a: "The domain you enter is queried through Cloudflare's public DNS-over-HTTPS resolver, the same way any DNS lookup works. Nothing else is sent, and we store nothing." },
    ],
  },
  {
    slug: "dns-lookup", name: "DNS Lookup", category: "developer",
    short: "Look up a domain's A, AAAA, CNAME, MX, NS, and TXT records.",
    keywords: "dns lookup, dns checker, dns records lookup, check dns records",
    intro: "See exactly what DNS publishes for any domain: its IP addresses (A/AAAA), aliases (CNAME), mail servers (MX), nameservers (NS), and text records (TXT) including SPF. The first stop when a site or email stops working.",
    howTo: ["Enter a domain, for example example.com.", "Click Look Up DNS.", "Review each record type and its TTL."],
    example: { input: "example.com", output: "A: 93.184.215.14 · AAAA: 2606:2800:220:1:248:1893:25c8:1946" },
    faq: [
      { q: "Why do my DNS changes not show up yet?", a: "DNS is cached everywhere, and each record has a TTL (time to live) telling resolvers how long to keep the old value. Lower the TTL before a change, then wait it out." },
      { q: "What is the difference between A and CNAME?", a: "An A record points a name directly at an IP address; a CNAME points it at another hostname. A record can only hold an IP, a CNAME only a name." },
      { q: "Is the lookup private?", a: "The domain you enter is queried through Cloudflare's public DNS-over-HTTPS resolver, the same way any DNS lookup works. Nothing else is sent, and we store nothing." },
    ],
  },
  {
    slug: "ip-lookup", name: "IP Address Lookup", category: "developer",
    short: "Look up your public IP, location, ISP, and timezone.",
    keywords: "what is my ip, ip lookup, ip address checker, my ip address",
    intro: "Find your public IP address and what it reveals: approximate city and country, internet provider, ASN, and timezone. Useful when debugging geo-blocks, VPNs, and rate limits.",
    howTo: ["Your public IP is detected automatically.", "Read the location and network details.", "Use the copy button for support tickets."],
    example: { input: "—", output: "IP: 203.0.113.42 · Jakarta, Indonesia · ISP: Example Telecom" },
    faq: [
      { q: "Is this my exact location?", a: "No. IP geolocation is approximate — usually right to the city, sometimes only to the country. It never reveals your street address." },
      { q: "Why does my IP change?", a: "Most home connections use dynamic IPs that rotate. A VPN or mobile network also shows a different IP than your home Wi-Fi." },
      { q: "What is an ASN?", a: "An Autonomous System Number identifies the network operator that owns the IP range — your ISP, hosting provider, or VPN service." },
    ],
  },
  {
    slug: "lorem-ipsum-generator", name: "Lorem Ipsum Generator", category: "text",
    short: "Generate placeholder text in paragraphs, sentences, or words.",
    keywords: "lorem ipsum generator, dummy text generator, placeholder text",
    intro: "Need filler text for a mockup or layout? Generate classic Lorem Ipsum in exactly the amount you need — paragraphs, sentences, or words — and paste it straight into your design.",
    howTo: ["Choose paragraphs, sentences, or words and a count.", "Generate the text.", "Copy it or download it as a .txt file."],
    example: { input: "3 paragraphs", output: "Lorem ipsum dolor sit amet, consectetur adipiscing elit…" },
    faq: [
      { q: "What does Lorem Ipsum mean?", a: "Nothing — it is scrambled Latin from Cicero, used since the 1500s precisely because it looks like real text without distracting readers with meaning." },
      { q: "Why not use real text as a placeholder?", a: "Real words pull attention to the content instead of the layout. Placeholder text keeps reviewers focused on spacing, fonts, and structure." },
      privacyFaq,
    ],
  },
  {
    slug: "slug-generator", name: "Slug Generator", category: "text",
    short: "Turn any title into a clean, URL-friendly slug.",
    keywords: "slug generator, url slug generator, title to slug",
    intro: "Turn a blog title or page name into a clean URL slug: lowercase, words joined by hyphens, accents and punctuation stripped. One click to copy, ready to paste into your CMS.",
    howTo: ["Paste or type your title.", "Pick a separator and a maximum length.", "Copy the slug."],
    example: { input: "10 Free Tools You Need in 2026!", output: "10-free-tools-you-need-in-2026" },
    faq: [
      { q: "What makes a good URL slug?", a: "Short, descriptive, lowercase, hyphen-separated words, no dates or stop words you do not need. It should still make sense if read aloud." },
      { q: "Should I change an existing slug?", a: "Only with a redirect from the old URL. Changing a slug without one breaks links and loses search rankings." },
      privacyFaq,
    ],
  },
  {
    slug: "diff-checker", name: "Diff Checker", category: "text",
    short: "Compare two texts line by line and highlight what changed.",
    keywords: "diff checker, text compare, compare two texts online, text diff",
    intro: "Paste two versions of a text — code, config, or copy — and see exactly which lines were added, removed, or left unchanged. No upload, everything compares in your browser.",
    howTo: ["Paste the original text on the left.", "Paste the new text on the right.", "Added lines show green, removed lines red."],
    example: { input: "Version A vs version B", output: "− old line · + new line · 3 lines unchanged" },
    faq: [
      { q: "Does the diff ignore whitespace?", a: "No — lines that differ only in whitespace still count as changed, which is what you want when comparing code." },
      { q: "Is my text uploaded anywhere?", a: "No. The comparison runs entirely in your browser, so drafts and code stay on your device." },
      privacyFaq,
    ],
  },
  {
    slug: "cron-expression-generator", name: "Cron Expression Generator", category: "developer",
    short: "Build a cron schedule visually and see the next run times.",
    keywords: "cron generator, cron expression builder, cron schedule maker",
    intro: "Cron syntax is easy to get wrong. Pick minute, hour, day, month, and weekday from plain dropdowns and get a valid cron expression, a plain-English description, and the next three run times.",
    howTo: ["Choose the schedule with the dropdowns.", "Read the cron expression and plain-English summary.", "Check the next run times before saving it."],
    example: { input: "Every weekday at 09:00", output: "0 9 * * 1-5 — At 09:00, Monday through Friday" },
    faq: [
      { q: "What does 0 9 * * 1-5 mean?", a: "Minute 0, hour 9, every day of the month, every month, weekdays 1–5 (Monday to Friday). In cron, weekday 0 and 7 are both Sunday." },
      { q: "Is the schedule in my timezone or the server's?", a: "Cron runs in the server's timezone unless the tool says otherwise. Always confirm the server timezone for schedules near midnight." },
      privacyFaq,
    ],
  },
  {
    slug: "percentage-calculator", name: "Percentage Calculator", category: "generator",
    short: "Work out percentages, increases, decreases, and tips instantly.",
    keywords: "percentage calculator, percent calculator, percent increase calculator",
    intro: "What is 15% of 240? What is the increase from 80 to 100? Three quick calculators cover the everyday percentage questions — of a number, a change between two numbers, and a value as a percentage of another.",
    howTo: ["Pick the calculation you need.", "Enter the numbers.", "The answer updates as you type."],
    example: { input: "15% of 240", output: "36" },
    faq: [
      { q: "How do I calculate a percentage increase?", a: "Subtract the old value from the new value, divide by the old value, and multiply by 100. From 80 to 100 that is (100 − 80) ÷ 80 × 100 = 25%." },
      { q: "How do I find the original price after a discount?", a: "Divide the sale price by (1 − discount). A $90 item after 25% off was $90 ÷ 0.75 = $120." },
      privacyFaq,
    ],
  },
  {
    slug: "age-calculator", name: "Age Calculator", category: "generator",
    short: "Calculate your exact age in years, months, and days.",
    keywords: "age calculator, how old am i, calculate age from date of birth",
    intro: "Enter a date of birth to get an exact age in years, months, and days, plus total days lived and the countdown to your next birthday.",
    howTo: ["Pick your date of birth.", "Read your exact age.", "See how many days until your next birthday."],
    example: { input: "Born 15 June 1995", output: "30 years, 5 months, 26 days (as of 11 Dec 2026)" },
    faq: [
      { q: "Does it count leap years correctly?", a: "Yes — the calculation uses real calendar dates, so 29 February birthdays and leap years are handled." },
      { q: "Is my date of birth stored anywhere?", a: "No. The calculation runs in your browser and the date never leaves your device." },
      privacyFaq,
    ],
  },
  {
    slug: "base64-image", name: "Base64 Image Encoder / Decoder", category: "image",
    short: "Convert an image to Base64 or a Base64 string back to an image.",
    keywords: "base64 image encoder, image to base64, base64 to image, data uri converter",
    intro: "Turn an image into a Base64 data URI you can embed directly in HTML or CSS — no separate file request — or paste a data URI back to preview and download the image again.",
    howTo: ["Upload an image to encode it, or paste a data URI to decode it.", "Copy the Base64 string or download the image.", "Mind the size: Base64 is about 33% larger than the file."],
    example: { input: "logo.png (12 KB)", output: "data:image/png;base64,iVBORw0KGgo…" },
    faq: [
      { q: "When should I embed an image as Base64?", a: "For tiny icons and logos where one HTTP request costs more than the extra bytes. For photos, keep them as files — Base64 bloats them by a third." },
      { q: "Is my image uploaded anywhere?", a: "No. Encoding and decoding happen in your browser with the FileReader API; the image never leaves your device." },
      privacyFaq,
    ],
  },
  {
    slug: "ai-image-detector", name: "AI Image Detector", category: "image",
    short: "Check whether an image is AI-generated using provenance metadata and an on-device AI model.",
    keywords: "ai image detector, ai generated image checker, detect ai image, is this image ai, fake image detector",
    intro: "Is that photo real or AI-generated? This detector checks two kinds of evidence: provenance metadata inside the file (C2PA Content Credentials, IPTC AI tags, Stable Diffusion / ComfyUI parameters, camera EXIF) and a real machine-learning classifier that runs in your browser. An optional deep check adds a second, larger model — the two models' blind spots rarely overlap. Your image is never uploaded.",
    howTo: [
      "Drop an image or click to choose one — metadata and provenance evidence appears instantly.",
      "Run the AI model check (one-time 44 MB model download, cached afterwards; mind mobile data).",
      "Read the verdict band: below 0.10 leans real, 0.10–0.70 is uncertain, above 0.70 leans AI.",
      "Still unsure? Run the optional deep check with a second model (181 MB download).",
    ],
    example: { input: "portrait.jpg from social media", output: "No metadata found · AI score 0.986 → Likely AI-generated" },
    faq: [
      { q: "How accurate is this AI image detector?", a: "No detector is 100% accurate, and anyone claiming otherwise is selling something. This tool combines file provenance (which is hard evidence when present) with ML classifiers trained to separate real photos from AI generations, and it shows an honest 'uncertain' band instead of fake precision. Heavy edits, screenshots, illustrations, anime, and brand-new generators are the hardest cases." },
      { q: "Why does the model check download 44 MB?", a: "The classifier itself runs on your device, so the model weights have to reach your browser once. They are cached afterwards, so later checks start immediately. The trade-off is privacy: unlike upload-based detectors, your image never leaves your device." },
      { q: "What is C2PA / Content Credentials?", a: "An open provenance standard adopted by Google, OpenAI, Adobe, and camera makers. When an image carries a C2PA manifest or an IPTC 'trainedAlgorithmicMedia' tag, the file itself declares it was AI-generated or AI-edited — the strongest evidence a detector can find. Absence of metadata proves nothing, because social platforms strip it." },
      { q: "Can it detect Midjourney, DALL·E, Flux, or Nano Banana images?", a: "The models are trained across many generators, and the metadata scan recognizes generator names and generation parameters when they survive in the file. Detection is strongest on unedited originals and weakest on heavily compressed or cropped reposts." },
      { q: "Is my image uploaded anywhere?", a: "No. Both the metadata scan and the ML models run entirely in your browser. Only the model files are downloaded (from Hugging Face's CDN); your image is never sent to InkServers or any third party." },
    ],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const toolsInCategory = (slug: string) => tools.filter((t) => t.category === slug);
