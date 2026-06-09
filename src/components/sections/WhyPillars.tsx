import { Reveal } from "@/components/motion/Reveal";
import { Sparkles, Egg, MapPin, Ear } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Every cake is one-of-a-kind",
    body: "No templates. Your vision, built from scratch.",
  },
  {
    icon: Egg,
    title: "Eggless options for every guest",
    body: "Because everyone at your table deserves a slice.",
  },
  {
    icon: MapPin,
    title: "Made fresh in Surrey",
    body: "Locally baked, lovingly delivered across the Lower Mainland.",
  },
  {
    icon: Ear,
    title: "We listen before we bake",
    body: "Your story shapes every detail — flavour, design, and occasion.",
  },
];

export function WhyPillars() {
  return (
    <section id="story" className="bg-[rgba(30,22,17,0.02)] hairline-t hairline-b px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="micro-label">The four pillars</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">
              Why families choose<br /> Sprinkle Stories.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px bg-espresso/10 md:grid-cols-2">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 100}>
                <div className="bg-cream p-10 luxe-transition hover:bg-[rgba(197,160,89,0.06)] md:p-14">
                  <Icon size={28} strokeWidth={1.25} className="text-[var(--gold)]" />
                  <h3 className="mt-6 font-display text-2xl md:text-3xl">{p.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso/75 md:text-base">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
