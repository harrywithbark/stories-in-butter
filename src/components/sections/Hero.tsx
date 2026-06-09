import { Reveal } from "@/components/motion/Reveal";
import { waLink, DEFAULT_INQUIRY_MESSAGE } from "@/lib/whatsapp";
import heroImg from "@/assets/cakes/hero.jpg";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-20 md:pt-24">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 md:min-h-[calc(100vh-5rem)] md:grid-cols-[55fr_45fr]">
        {/* Image — appears first on mobile */}
        <div className="order-1 md:order-2">
          <div className="relative h-[60vh] w-full overflow-hidden md:h-full">
            <img
              src={heroImg}
              alt="Signature three-tier custom cake with gold leaf and fresh florals"
              width={1024}
              height={1280}
              className="hero-zoom h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="order-2 flex flex-col justify-center px-6 py-14 md:order-1 md:px-16 md:py-20 lg:px-20">
          <div className="hero-reveal">
            <p className="micro-label">Surrey · Lower Mainland · Est. 2022</p>
            <h1 className="mt-6 font-display text-[2.75rem] leading-[1.02] tracking-tight md:text-[4.25rem] lg:text-[5rem]">
              Every celebration<br />
              <span className="italic text-espresso/85">deserves a story.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-espresso/75 md:mt-8 md:text-lg">
              Custom cakes baked with love in Surrey — for birthdays, baby showers, and every
              milestone in between.
            </p>
          </div>

          <Reveal delay={400}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
              <a
                href={waLink(DEFAULT_INQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener"
                className="group relative inline-flex items-center justify-center overflow-hidden bg-espresso px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-cream luxe-transition hover:bg-[var(--gold)] hover:text-espresso"
              >
                Order via WhatsApp →
              </a>
              <a
                href="#occasions"
                className="inline-flex items-center justify-center border border-espresso/40 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-espresso luxe-transition hover:border-espresso hover:bg-espresso hover:text-cream"
              >
                See Our Work ↓
              </a>
            </div>
          </Reveal>

          <Reveal delay={600}>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-espresso/60">
              Eggless options available · Surrey & Lower Mainland · Fast Response
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
