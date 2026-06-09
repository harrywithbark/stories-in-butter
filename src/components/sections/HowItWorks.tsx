import { Reveal } from "@/components/motion/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Tell us your vision",
    body: "DM us or fill the form — occasion, flavour, and inspiration. No pressure.",
  },
  {
    n: "02",
    title: "We bake it with love",
    body: "Saanjh designs your cake from scratch using fresh ingredients.",
  },
  {
    n: "03",
    title: "You celebrate in style",
    body: "Pickup in Surrey or local delivery — your cake, ready to steal the show.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-[rgba(30,22,17,0.02)] hairline-t hairline-b px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="micro-label">How it works</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">
              How to order<br /> your story.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-espresso/75">
              Simple, warm, and personal — just like the cakes.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px bg-espresso/10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="bg-cream p-10 md:p-12">
                <p className="font-display text-[5rem] leading-none text-[var(--gold)] md:text-[6rem]">
                  {s.n}
                </p>
                <h3 className="mt-6 font-display text-2xl md:text-3xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/75 md:text-base">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 text-center">
            <span className="inline-block border border-espresso/30 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-espresso">
              Orders taken 5–7 days in advance
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
