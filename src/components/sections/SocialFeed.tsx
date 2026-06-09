import { Reveal } from "@/components/motion/Reveal";
import { Instagram } from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/whatsapp";
import { cakes } from "@/data/cakes";

export function SocialFeed() {
  const feed = cakes.slice(0, 6);
  return (
    <section className="bg-[rgba(30,22,17,0.02)] hairline-t hairline-b px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="micro-label">Follow along</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                {INSTAGRAM_HANDLE}
              </h2>
              <p className="mt-3 text-sm text-espresso/75">
                180+ cakes and counting — new stories every week.
              </p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 border border-espresso/40 px-5 py-3 text-xs uppercase tracking-[0.22em] luxe-transition hover:border-espresso hover:bg-espresso hover:text-cream"
            >
              <Instagram size={14} /> Follow on Instagram
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
          {feed.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener"
                className="group relative block aspect-square overflow-hidden hairline"
              >
                <img
                  src={c.src}
                  alt={c.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover luxe-transition group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-espresso/50 opacity-0 luxe-transition group-hover:opacity-100">
                  <Instagram size={28} className="text-cream" strokeWidth={1.25} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
