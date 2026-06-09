import { Reveal } from "@/components/motion/Reveal";
import rasmalai from "@/assets/cakes/flavour-rasmalai.jpg";
import mango from "@/assets/cakes/flavour-mango.jpg";
import biscoff from "@/assets/cakes/flavour-biscoff.jpg";
import ferrero from "@/assets/cakes/flavour-ferrero.jpg";
import redvelvet from "@/assets/cakes/flavour-redvelvet.jpg";
import butterscotch from "@/assets/cakes/flavour-butterscotch.jpg";

const FLAVOURS = [
  { src: rasmalai, name: "Rasmalai", note: "Saffron-kissed milk cake with pistachio dust." },
  { src: mango, name: "Mango Delight", note: "Fresh Alphonso cubes folded into cloud cream." },
  { src: biscoff, name: "Biscoff", note: "Caramel cookie crumb with silky biscoff drip." },
  { src: ferrero, name: "Ferrero Rocher", note: "Chocolate hazelnut, gold-wrapped finish." },
  { src: redvelvet, name: "Red Velvet", note: "Velvety crimson with tangy cream cheese." },
  { src: butterscotch, name: "Butterscotch", note: "Golden caramel layered with toffee shards." },
];

export function FlavourPalette() {
  return (
    <section id="flavours" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="micro-label">Flavour palette</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">Pick your flavour.</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-espresso/75">
              From classic vanilla to Rasmalai — there's a flavour for every story.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px bg-espresso/10 sm:grid-cols-2 lg:grid-cols-3">
          {FLAVOURS.map((f, i) => (
            <Reveal key={f.name} delay={i * 80}>
              <article className="group relative aspect-square overflow-hidden bg-cream">
                <img
                  src={f.src}
                  alt={f.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="absolute inset-0 h-full w-full object-cover luxe-transition group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent" />
                <div className="absolute right-4 top-4 border border-[var(--gold)]/70 bg-cream/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-espresso backdrop-blur">
                  Eggless ✓
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-cream md:text-3xl">{f.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/85">{f.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 text-center">
            <a
              href="#inquiry"
              className="text-sm uppercase tracking-[0.22em] text-espresso luxe-transition hover:text-[var(--gold)]"
            >
              View Full Flavour Menu →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
