"use client";

import { useMemo, useState } from "react";
import type { BountyProgram } from "@/lib/bug-bounty";

function fmtUsd(n: number): string {
  return "$" + n.toLocaleString("en-US");
}

function fmtDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BugBountyBoard({ programs }: { programs: BountyProgram[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"All" | BountyProgram["type"]>("All");
  const [minReward, setMinReward] = useState(0);
  const [sort, setSort] = useState<"newest" | "reward">("newest");

  const payments = useMemo(() => {
    const set = new Set<string>();
    for (const p of programs) if (p.payment) set.add(p.payment);
    return [...set].sort();
  }, [programs]);
  const [payment, setPayment] = useState("All");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = programs.filter((p) => {
      if (type !== "All" && p.type !== type) return false;
      if (payment !== "All" && p.payment !== payment) return false;
      if (minReward > 0 && (p.maxRewardUsd ?? 0) < minReward) return false;
      if (
        q &&
        !`${p.name} ${p.rewards} ${p.payment ?? ""} ${p.type}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
    return filtered.sort((a, b) =>
      sort === "reward"
        ? (b.maxRewardUsd ?? 0) - (a.maxRewardUsd ?? 0)
        : b.spotted.localeCompare(a.spotted),
    );
  }, [programs, query, type, payment, minReward, sort]);

  const selectClass =
    "rounded-xl border-[1.5px] border-[#d6d0c2] bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-[#1d4ed8]";

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <input
          className="field"
          style={{ maxWidth: 320 }}
          type="search"
          placeholder="Search programs, rewards, payment…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search bug bounty programs"
        />
        <select
          className={selectClass}
          value={type}
          onChange={(e) => setType(e.target.value as typeof type)}
          aria-label="Filter by type"
        >
          <option value="All">Web2 + Web3</option>
          <option value="Web2">Web2</option>
          <option value="Web3">Web3</option>
          <option value="Other">Other</option>
        </select>
        <select
          className={selectClass}
          value={minReward}
          onChange={(e) => setMinReward(Number(e.target.value))}
          aria-label="Filter by minimum top reward"
        >
          <option value={0}>Any top reward</option>
          <option value={1000}>Top reward $1,000+</option>
          <option value={10000}>Top reward $10,000+</option>
          <option value={50000}>Top reward $50,000+</option>
        </select>
        {payments.length > 0 && (
          <select
            className={selectClass}
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            aria-label="Filter by payment method"
          >
            <option value="All">Any payment</option>
            {payments.map((pay) => (
              <option key={pay} value={pay}>
                Pays via {pay}
              </option>
            ))}
          </select>
        )}
        <select
          className={selectClass}
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          aria-label="Sort programs"
        >
          <option value="newest">Newest spotted</option>
          <option value="reward">Highest reward</option>
        </select>
      </div>

      <p className="mt-4 text-sm text-[#55534c]">
        Showing <strong className="text-[#14161a]">{visible.length}</strong> of{" "}
        {programs.length} programs.
      </p>

      {visible.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-[#e3ddcd] bg-white p-6 text-[#55534c]">
          No programs match those filters yet. Try widening the search — new
          programs are added as they are spotted.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <article
              key={p.url}
              className="flex flex-col rounded-2xl border border-[#e3ddcd] bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-black text-lg leading-snug">{p.name}</h2>
                <span className="shrink-0 rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-xs font-bold text-[#1d4ed8]">
                  {p.type}
                </span>
              </div>
              {p.maxRewardUsd ? (
                <p className="mt-2 text-2xl font-black tracking-tight">
                  up to {fmtUsd(p.maxRewardUsd)}
                </p>
              ) : null}
              <p className="mt-1 text-sm text-[#55534c] leading-relaxed">
                {p.rewards}
              </p>
              <p className="mt-3 text-xs text-[#55534c]">
                Spotted {fmtDate(p.spotted)}
                {p.payment ? ` · Pays via ${p.payment}` : ""}
              </p>
              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm font-bold">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-[#1d4ed8] hover:underline"
                >
                  View program ↗
                </a>
                <a
                  href={p.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="text-[#55534c] hover:underline"
                >
                  via {p.source}
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
