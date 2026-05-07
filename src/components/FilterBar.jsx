// Category filter functions (SAFE)
import React from 'react'
export const CATEGORY_MAP = {
  all: () => true,

  tech: (p) =>
    /developer|break|bug|devster|codesmasher|codemate/i.test(
      (p?.name || "")
    ),

  sports: (p) =>
    /mbappe|mbappé|ronaldo|messi|virat|kohli/i.test(
      (p?.name || "")
    ),

  anime: (p) =>
    /naruto|goku|shin.?chan/i.test(
      (p?.name || "")
    ),

  culture: (p) =>
    /dragon|squid|game over/i.test(
      (p?.name || "")
    ),

  vibes: (p) =>
    /astro|driving|lazy|busy|okay|boo|ew|wild|summer|savag|awkweird|butterfly|nohesit|wardgaze/i.test(
      (p?.name || "")
    ),
};

const CATS = [
  { id: "all", label: "🌈 All" },
  { id: "tech", label: "💻 Tech" },
  { id: "sports", label: "⚽ Sports" },
  { id: "anime", label: "🎌 Anime" },
  { id: "culture", label: "🎬 Pop Culture" },
  { id: "vibes", label: "✌️ Vibes" },
];

const SORTS = [
  { value: "popular", label: "🔥 Popular" },
  { value: "price-asc", label: "💰 Cheapest" },
  { value: "price-desc", label: "💎 Priciest" },
  { value: "name-asc", label: "🔤 A → Z" },
];

export default function FilterBar({
  category,
  onCategory,
  sort,
  onSort,
  maxPrice,
  onMaxPrice,
}) {
  return (
    <div style={styles.bar}>
      {/* Category */}
      <div style={styles.group}>
        <p style={styles.label}>Category</p>
        <div style={styles.row}>
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => onCategory(c.id)}
              style={{
                ...styles.chip,
                ...(category === c.id ? styles.active : {}),
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.divider} />

      {/* Sort */}
      <div style={styles.group}>
        <p style={styles.label}>Sort by</p>
        <div style={styles.row}>
          {SORTS.map((s) => (
            <button
              key={s.value}
              onClick={() => onSort(s.value)}
              style={{
                ...styles.chip,
                ...(sort === s.value ? styles.active : {}),
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.divider} />

      {/* Price */}
      <div style={styles.group}>
        <p style={styles.label}>
          Max price:{" "}
          <strong>${Number(maxPrice || 0).toFixed(2)}</strong>
        </p>

        <input
          type="range"
          min={2}
          max={10}
          step={0.5}
          value={maxPrice}
          onChange={(e) => onMaxPrice(Number(e.target.value))}
          style={styles.slider}
        />

        <div style={styles.sliderRow}>
          <span>$2</span>
          <span>$10</span>
        </div>
      </div>
    </div>
  );
}

/* styles */
const styles = {
  bar: {
    display: "flex",
    flexWrap: "wrap",
    gap: 20,
    padding: 20,
    border: "1px solid #ddd",
    marginBottom: 20,
  },

  group: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  label: {
    fontSize: 12,
    fontWeight: "bold",
  },

  row: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },

  chip: {
    padding: "6px 12px",
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
  },

  active: {
    background: "#000",
    color: "#fff",
  },

  divider: {
    width: 1,
    background: "#ddd",
  },

  slider: {
    width: 150,
  },

  sliderRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 10,
  },
};