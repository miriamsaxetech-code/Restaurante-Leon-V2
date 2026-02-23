"use client";

import { useState } from "react";

type Chips = Record<string, string>;

export function MenuSearch({
  chips,
  searchPlaceholder,
}: {
  chips: Chips;
  searchPlaceholder: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  function handleChip(key: string) {
    const next = active === key ? null : key;
    setActive(next);
    if (next) {
      const el = document.getElementById(`section-${next}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 10, background: "var(--color-paper)", paddingBlock: "0.75rem" }}>
      <input
        type="search"
        className="ui-search"
        placeholder={searchPlaceholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label={searchPlaceholder}
      />
      <div
        role="toolbar"
        aria-label="Filter sections"
        style={{
          display: "flex",
          gap: "0.5rem",
          overflowX: "auto",
          paddingBlock: "0.75rem",
          scrollbarWidth: "none",
        }}
      >
        {Object.entries(chips).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className="ui-chip"
            aria-pressed={active === key}
            onClick={() => handleChip(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
