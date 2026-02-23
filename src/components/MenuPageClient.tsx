"use client";

import { useState, useMemo } from "react";
import type { Locale } from "@/i18n/config";
import type { RestaurantContent } from "@/content/schema";

type Dict = {
  menu: {
    title: string;
    search: string;
    chips: Record<string, string>;
    especialidadesTitle: string;
    dailyMenuTitle: string;
    reviewsTitle: string;
    contextoTitle: string;
    contextoToggle: string;
    noResults: string;
  };
  [key: string]: unknown;
};

export function MenuPageClient({
  dict,
  content,
  lang,
}: {
  dict: Dict;
  content: RestaurantContent;
  lang: Locale;
}) {
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const menuDict = dict.menu;

  const normalizedQuery = query.toLowerCase().trim();

  const filteredSections = useMemo(() => {
    return content.menu.sections
      .filter((section) => {
        if (activeChip && section.id !== activeChip) return false;
        return true;
      })
      .map((section) => {
        if (!normalizedQuery) return section;
        const filteredItems = section.items.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery)
        );
        return { ...section, items: filteredItems };
      })
      .filter((section) => section.items.length > 0);
  }, [content.menu.sections, activeChip, normalizedQuery]);

  function handleChip(key: string) {
    const next = activeChip === key ? null : key;
    setActiveChip(next);
    setQuery("");
    if (next) {
      const el = document.getElementById(`section-${next}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const avgRating =
    content.reviews.reduce((sum, r) => sum + r.rating, 0) /
    content.reviews.length;

  return (
    <div className="ui-container ui-section">
      <h1 className="ui-heading-1" style={{ marginBottom: "1rem" }}>
        {menuDict.title}
      </h1>

      {/* Sticky search + chips */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "var(--color-paper)",
          paddingBlock: "0.75rem",
        }}
      >
        <input
          type="search"
          className="ui-search"
          placeholder={menuDict.search}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveChip(null);
          }}
          aria-label={menuDict.search}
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
          {Object.entries(menuDict.chips).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="ui-chip"
              aria-pressed={activeChip === key}
              onClick={() => handleChip(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Mini especialidades */}
      <section style={{ paddingBlock: "1.5rem" }} aria-labelledby="menu-especialidades">
        <h2 id="menu-especialidades" className="ui-heading-3" style={{ marginBottom: "0.75rem" }}>
          {menuDict.especialidadesTitle}
        </h2>
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            overflowX: "auto",
            scrollbarWidth: "none",
            paddingBottom: "0.25rem",
          }}
        >
          {content.menu.especialidades.map((esp) => (
            <div
              key={esp.name}
              className="ui-card"
              style={{
                minWidth: "14rem",
                flex: "0 0 auto",
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>{esp.name}</div>
              <div className="ui-muted">{esp.description}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="ui-divider" />

      {/* Daily menu card */}
      <section style={{ paddingBlock: "1.5rem" }} aria-labelledby="menu-daily">
        <h2 id="menu-daily" className="ui-heading-2" style={{ marginBottom: "0.75rem" }}>
          {menuDict.dailyMenuTitle}
        </h2>
        <div className="ui-card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "0.5rem",
            }}
          >
            <span style={{ fontWeight: 600 }}>{content.menu.dailyMenu.label}</span>
            <span style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>
              {content.menu.dailyMenu.priceEUR.toFixed(2)} €
            </span>
          </div>
          <p className="ui-muted" style={{ margin: "0 0 0.5rem" }}>
            {content.menu.dailyMenu.availabilityNote}
          </p>
          <div className="ui-muted" style={{ display: "grid", gap: "0.25rem" }}>
            <div>{content.menu.dailyMenu.firstCourses.join(" · ")}</div>
            <div>{content.menu.dailyMenu.mainCourses.join(" · ")}</div>
            <div>{content.menu.dailyMenu.dessertOrCoffee.join(" · ")}</div>
          </div>
        </div>
      </section>

      <hr className="ui-divider" />

      {/* Menu sections */}
      {filteredSections.length === 0 && (
        <p className="ui-muted" style={{ paddingBlock: "2rem", textAlign: "center" }}>
          {menuDict.noResults}
        </p>
      )}

      {filteredSections.map((section) => (
        <section
          key={section.id}
          id={`section-${section.id}`}
          aria-labelledby={`heading-${section.id}`}
          style={{ paddingBlock: "2rem" }}
        >
          <h2
            id={`heading-${section.id}`}
            className="ui-heading-2"
            style={{ marginBottom: "1rem" }}
          >
            {section.title}
          </h2>
          <hr className="ui-divider" style={{ marginTop: 0 }} />
          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "grid",
              gap: "0.75rem",
            }}
          >
            {section.items.map((item) => (
              <li
                key={item.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "0.5rem",
                  alignItems: "start",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div className="ui-muted" style={{ fontSize: "var(--text-sm)" }}>
                    {item.description}
                  </div>
                </div>
                <div style={{ whiteSpace: "nowrap", fontWeight: 500 }}>
                  {item.priceEUR.toFixed(2)} €
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <hr className="ui-divider" />

      {/* Reviews near bottom */}
      <section style={{ paddingBlock: "1.5rem" }} aria-labelledby="menu-reviews">
        <h2 id="menu-reviews" className="ui-heading-3" style={{ marginBottom: "0.75rem" }}>
          {menuDict.reviewsTitle}
          <span className="ui-muted" style={{ fontWeight: 400, marginLeft: "0.5rem" }}>
            {avgRating.toFixed(1)}/5
          </span>
        </h2>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.75rem" }}>
          {content.reviews.slice(0, 3).map((review) => (
            <li key={`${review.source}-${review.date}`} className="ui-muted">
              <span style={{ color: "var(--color-gold)" }}>{"★".repeat(review.rating)}</span>
              {"★".repeat(5 - review.rating).split("").map((_, i) => (
                <span key={i} style={{ color: "var(--color-border-strong)" }}>★</span>
              ))}
              {" "}{review.text}
              <span className="ui-subtle"> — {review.author}, {review.source}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Collapsible context drawer */}
      <details className="ui-details" style={{ paddingBlock: "1.5rem" }}>
        <summary>{menuDict.contextoToggle}</summary>
        <div className="ui-details-body" style={{ display: "grid", gap: "1rem" }}>
          <div>
            <h3 className="ui-heading-3" style={{ marginBottom: "0.5rem" }}>
              {content.barGranada.title}
            </h3>
            <p className="ui-muted" style={{ margin: 0, lineHeight: "var(--lh-body)" }}>
              {content.barGranada.body}
            </p>
          </div>
          <div>
            <h3 className="ui-heading-3" style={{ marginBottom: "0.5rem" }}>
              {content.herencia.title}
            </h3>
            <p className="ui-muted" style={{ margin: 0, lineHeight: "var(--lh-body)" }}>
              {content.herencia.body}
            </p>
          </div>
        </div>
      </details>
    </div>
  );
}
