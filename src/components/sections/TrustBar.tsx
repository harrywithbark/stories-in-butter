import { Reveal } from "@/components/motion/Reveal";

const ITEMS = [
  "180+ custom cakes delivered",
  "★ 5-star rated",
  "Eggless options available",
  "Surrey & Lower Mainland",
];

export function TrustBar() {
  return (
    <Reveal>
      <section className="hairline-t hairline-b">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-y-3 px-6 py-6 md:px-10 md:py-7">
          {ITEMS.map((t, i) => (
            <div key={t} className="flex items-center">
              <span className="px-4 text-[11px] uppercase tracking-[0.22em] text-espresso/85 md:px-6 md:text-xs">
                {t}
              </span>
              {i < ITEMS.length - 1 && (
                <span className="hidden h-3 w-px bg-espresso/20 md:inline-block" />
              )}
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
