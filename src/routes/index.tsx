import { createFileRoute, useSearch } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Occasions } from "@/components/sections/Occasions";
import { SignatureMarquee } from "@/components/sections/SignatureMarquee";
import { WhyPillars } from "@/components/sections/WhyPillars";
import { FlavourPalette } from "@/components/sections/FlavourPalette";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { SocialFeed } from "@/components/sections/SocialFeed";
import { InquiryForm } from "@/components/sections/InquiryForm";

type IndexSearch = { ref?: string };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): IndexSearch => ({
    ref: typeof s.ref === "string" ? s.ref : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sprinkle Stories by Saanjh — Custom Cakes, Surrey BC" },
      {
        name: "description",
        content:
          "Boutique custom cakes baked in Surrey, BC — birthdays, baby showers, bridal & desi celebrations. Eggless options. Order via WhatsApp.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { ref } = useSearch({ from: "/" });
  return (
    <>
      <Hero />
      <TrustBar />
      <Occasions />
      <SignatureMarquee />
      <WhyPillars />
      <FlavourPalette />
      <HowItWorks />
      <Testimonials />
      <SocialFeed />
      <InquiryForm initialRef={ref} />
    </>
  );
}
