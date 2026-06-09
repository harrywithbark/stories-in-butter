import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/motion/Reveal";
import { InfiniteMarquee } from "@/components/motion/InfiniteMarquee";
import { cakes } from "@/data/cakes";

export function SignatureMarquee() {
  const items = cakes.slice(0, 8);

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="micro-label">Curated signature works</p>
              <h2 className="mt-3 font-display text-4xl md:text-6xl">Fresh from the kitchen</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-espresso/70">
              An ever-rotating shelf of the latest cakes leaving Saanjh's kitchen — hover to
              linger.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-12 md:mt-16">
          <InfiniteMarquee>
            {items.map((c) => (
              <article
                key={c.id}
                className="group relative aspect-[3/4] w-[260px] shrink-0 overflow-hidden hairline bg-cream md:w-[320px]"
              >
                <img
                  src={c.src}
                  alt={c.name}
                  loading="lazy"
                  width={768}
                  height={1024}
                  className="absolute inset-0 h-full w-full object-cover luxe-transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent opacity-0 luxe-transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-0 luxe-transition group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--gold)]">
                    {c.occasion}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-cream">{c.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-cream/85">{c.story}</p>
                </div>
              </article>
            ))}
          </InfiniteMarquee>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-14 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center border border-espresso/40 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] luxe-transition hover:border-espresso hover:bg-espresso hover:text-cream"
          >
            See Full Gallery →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
