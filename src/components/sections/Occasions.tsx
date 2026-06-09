import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/motion/Reveal";
import { occasions } from "@/data/cakes";

export function Occasions() {
  return (
    <section id="occasions" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="micro-label">What's your story?</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">
              Every milestone deserves<br />a cake made just for you.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px bg-espresso/10 sm:grid-cols-2 lg:grid-cols-3">
          {occasions.map((occ, i) => (
            <Reveal key={occ.filter} delay={i * 90}>
              <Link
                to="/gallery"
                search={{ filter: occ.filter }}
                className="group relative block aspect-[4/5] overflow-hidden bg-cream"
              >
                <img
                  src={occ.src}
                  alt={occ.label}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="absolute inset-0 h-full w-full object-cover luxe-transition group-hover:scale-[1.06]"
                />
                {/* Tinted glaze */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/20 to-transparent luxe-transition group-hover:from-espresso/85" />
                <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-9">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-cream/80">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-cream md:text-4xl">
                    {occ.label}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/85">
                    {occ.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-cream luxe-transition group-hover:text-[var(--gold)]">
                    View gallery →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
