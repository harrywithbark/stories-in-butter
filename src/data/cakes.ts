import sig1 from "@/assets/cakes/signature-1.jpg";
import sig2 from "@/assets/cakes/signature-2.jpg";
import sig3 from "@/assets/cakes/signature-3.jpg";
import sig4 from "@/assets/cakes/signature-4.jpg";
import sig5 from "@/assets/cakes/signature-5.jpg";
import sig6 from "@/assets/cakes/signature-6.jpg";
import sig7 from "@/assets/cakes/signature-7.jpg";
import sig8 from "@/assets/cakes/signature-8.jpg";
import occBirthdays from "@/assets/cakes/occasion-birthdays.jpg";
import occBaby from "@/assets/cakes/occasion-baby.jpg";
import occAnniversary from "@/assets/cakes/occasion-anniversary.jpg";
import occBridal from "@/assets/cakes/occasion-bridal.jpg";
import occDesi from "@/assets/cakes/occasion-desi.jpg";

export type GalleryFilter =
  | "all"
  | "birthdays"
  | "baby"
  | "anniversaries"
  | "bridal"
  | "desi";

export type Cake = {
  id: string;
  name: string;
  occasion: string;
  filter: Exclude<GalleryFilter, "all">;
  story: string;
  src: string;
};

export const cakes: Cake[] = [
  { id: "sig1", name: "Library of Memories", occasion: "Milestone Birthday", filter: "birthdays", story: "A stack of stories — one for every year she's lived beautifully.", src: sig1 },
  { id: "sig2", name: "Onyx & Aurum", occasion: "Anniversary", filter: "anniversaries", story: "Sculpted in matte black, fractured with gold — a love that broke the mould.", src: sig2 },
  { id: "sig3", name: "Petal Hush", occasion: "Baby Shower", filter: "baby", story: "Blush ruffles for a little one arriving soft and sure.", src: sig3 },
  { id: "sig4", name: "Mehndi Maaya", occasion: "Desi Event", filter: "desi", story: "Hand-piped henna in maroon and marigold — heritage on every tier.", src: sig4 },
  { id: "sig5", name: "Cream Cathedral", occasion: "Bridal Shower", filter: "bridal", story: "Architectural ivory with a single, dramatic chocolate drip.", src: sig5 },
  { id: "sig6", name: "Pearl Lacework", occasion: "Bridal Shower", filter: "bridal", story: "Sugar lace pearled by hand for the woman who notices everything.", src: sig6 },
  { id: "sig7", name: "Sparkler Birthday", occasion: "Birthday", filter: "birthdays", story: "Rainbow rosettes and sparklers — for the one who lights up the room.", src: sig7 },
  { id: "sig8", name: "Garden Vow", occasion: "Bridal Shower", filter: "bridal", story: "Hand-painted florals and fresh roses, soft as a first morning together.", src: sig8 },
  { id: "occ-bd", name: "Confetti Forever", occasion: "Birthdays", filter: "birthdays", story: "Buttercream florals and candles that ask for a wish.", src: occBirthdays },
  { id: "occ-baby", name: "Little Cloud", occasion: "Baby Shower", filter: "baby", story: "Sky-soft fondant for the tiniest arrival.", src: occBaby },
  { id: "occ-ann", name: "Crimson Promise", occasion: "Anniversary", filter: "anniversaries", story: "Burgundy and gold for the years already gathered.", src: occAnniversary },
  { id: "occ-bridal", name: "Peony Aisle", occasion: "Bridal Shower", filter: "bridal", story: "Sugar lace and fresh peonies for the in-between season.", src: occBridal },
  { id: "occ-desi", name: "Saffron Ceremony", occasion: "Desi Event", filter: "desi", story: "Marigold and henna — every tradition, every flavour.", src: occDesi },
];

export const occasions: { filter: Exclude<GalleryFilter, "all">; label: string; tagline: string; src: string }[] = [
  { filter: "birthdays", label: "Birthdays", tagline: "Wishes piped in buttercream.", src: occBirthdays },
  { filter: "baby", label: "Baby Showers", tagline: "Tiny arrivals deserve tender details.", src: occBaby },
  { filter: "anniversaries", label: "Anniversaries", tagline: "For every year you've gathered.", src: occAnniversary },
  { filter: "bridal", label: "Bridal Showers", tagline: "Sugar lace for the in-between season.", src: occBridal },
  { filter: "desi", label: "Desi Events", tagline: "Every occasion, every flavour, every tradition.", src: occDesi },
];

export const filterLabels: Record<GalleryFilter, string> = {
  all: "All",
  birthdays: "Birthdays",
  baby: "Baby Showers",
  anniversaries: "Anniversaries",
  bridal: "Bridal",
  desi: "Desi Events",
};
