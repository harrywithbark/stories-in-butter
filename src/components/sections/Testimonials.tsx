import { Reveal } from "@/components/motion/Reveal";

const REVIEWS = [
  {
    initials: "PK",
    name: "Priya K.",
    occasion: "Daughter's 1st Birthday",
    quote:
      "Saanjh captured exactly what I described over text — the rasmalai cake was the centerpiece of the entire party. Eggless and somehow the softest cake we've ever had.",
  },
  {
    initials: "AS",
    name: "Aman S.",
    occasion: "5-Year Anniversary",
    quote:
      "She listened to a 10-minute voice note and turned it into a black-and-gold cake that left my wife speechless. Delivered on time, flawless presentation.",
  },
  {
    initials: "MJ",
    name: "Manroop J.",
    occasion: "Baby Shower",
    quote:
      "Genuinely the prettiest cake I've ever ordered. The peony detailing was hand-piped and my guests kept asking who made it. Will never order anywhere else.",
  },
];

export function Testimonials() {
  return (
    <section className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="micro-label">Stories from happy families</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">In their words.</h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px bg-espresso/10 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <figure className="flex h-full flex-col bg-cream p-8 md:p-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-xs font-medium uppercase tracking-widest text-cream">
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-espresso">{r.name}</p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-espresso/60">
                      {r.occasion}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[var(--gold)]">★★★★★</p>
                <blockquote className="mt-4 flex-1 font-display text-xl leading-snug text-espresso md:text-2xl">
                  "{r.quote}"
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 text-center">
            <a
              href="#"
              className="text-sm uppercase tracking-[0.22em] luxe-transition hover:text-[var(--gold)]"
            >
              Read all reviews on Google →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
