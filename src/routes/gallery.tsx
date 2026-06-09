import { useState } from "react";
import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { Reveal } from "@/components/motion/Reveal";
import { cakes, filterLabels, type GalleryFilter } from "@/data/cakes";

type GallerySearch = { filter?: GalleryFilter };

export const Route = createFileRoute("/gallery")({
  validateSearch: (s: Record<string, unknown>): GallerySearch => {
    const f = s.filter;
    const valid: GalleryFilter[] = ["all", "birthdays", "baby", "anniversaries", "bridal", "desi"];
    return {
      filter: typeof f === "string" && (valid as string[]).includes(f) ? (f as GalleryFilter) : "all",
    };
  },
  head: () => ({
    meta: [
      { title: "Gallery — Sprinkle Stories by Saanjh" },
      {
        name: "description",
        content:
          "Browse our portfolio of custom cakes — birthdays, baby showers, anniversaries, bridal, and desi events. Surrey, BC.",
      },
    ],
  }),
  component: GalleryPage,
});

const FILTERS: GalleryFilter[] = ["all", "birthdays", "baby", "anniversaries", "bridal", "desi"];

function GalleryPage() {
  const { filter = "all" } = useSearch({ from: "/gallery" });
  const navigate = useNavigate({ from: "/gallery" });
  const [hovered, setHovered] = useState<string | null>(null);

  const items = filter === "all" ? cakes : cakes.filter((c) => c.filter === filter);

  function selectCake(id: string) {
    navigate({ to: "/", search: { ref: id }, hash: "inquiry" });
  }

  return (
    <div className="px-6 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="micro-label">The portfolio</p>
            <h1 className="mt-4 font-display text-5xl md:text-7xl">Gallery.</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-espresso/75">
              Every cake here was custom-designed for a real story. Tap one to start yours.
            </p>
          </div>
        </Reveal>

        {/* Filters */}
        <Reveal>
          <div className="mt-12 flex flex-wrap gap-x-1 gap-y-2 border-b border-espresso/15 pb-1">
            {FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  onClick={() => navigate({ search: { filter: f } })}
                  className={`relative px-4 py-3 text-xs uppercase tracking-[0.22em] luxe-transition md:px-6 md:py-4 ${
                    active ? "text-espresso" : "text-espresso/55 hover:text-espresso"
                  }`}
                >
                  {filterLabels[f]}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-px h-[2px] bg-[var(--gold)]" />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {items.map((c, i) => (
            <Reveal key={c.id} delay={(i % 6) * 70}>
              <button
                onClick={() => selectCake(c.id)}
                onMouseEnter={() => setHovered(c.id)}
                onMouseLeave={() => setHovered(null)}
                className="group relative block aspect-[4/5] w-full overflow-hidden hairline text-left"
              >
                <img
                  src={c.src}
                  alt={c.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="absolute inset-0 h-full w-full object-cover luxe-transition group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-espresso/85 via-espresso/15 to-transparent p-5 md:p-7 luxe-transition ${
                    hovered === c.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--gold)]">
                    {c.occasion}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-cream md:text-2xl">{c.name}</h3>
                  <span className="mt-3 text-[11px] uppercase tracking-[0.22em] text-cream">
                    Want something like this? →
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-16 text-center text-sm text-espresso/60">
            No cakes in this category yet — check back soon.
          </p>
        )}
      </div>
    </div>
  );
}
