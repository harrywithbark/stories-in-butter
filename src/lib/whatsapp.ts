export const WHATSAPP_NUMBER = "12049993468";
export const PHONE_DISPLAY = "+1 (204) 999-3468";
export const PHONE_TEL = "+12049993468";
export const EMAIL = "hello@sprinklestoriesbysaanjh.com";
export const INSTAGRAM_HANDLE = "@sprinkle_stories_by_saanjh";
export const INSTAGRAM_URL = "https://instagram.com/sprinkle_stories_by_saanjh";

export function waLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_INQUIRY_MESSAGE =
  "Hi Saanjh, I'd love to inquire about a custom cake!";

export type InquiryFormData = {
  name: string;
  occasion: string;
  date: string;
  flavour: string;
  eggless: boolean;
  dietaryNotes: string;
  inspiration: string;
  budget: string;
  phone: string;
};

export function buildInquiryMessage(d: InquiryFormData): string {
  const lines = [
    "Hi Saanjh! I'd love to order a custom cake. Here are my details:",
    "",
    `• Name: ${d.name || "—"}`,
    `• Occasion: ${d.occasion || "—"}`,
    `• Date needed: ${d.date || "—"}`,
    `• Flavour preference: ${d.flavour || "—"}`,
    `• Eggless: ${d.eggless ? "Yes" : "No"}`,
    d.dietaryNotes ? `• Dietary notes: ${d.dietaryNotes}` : "",
    d.inspiration ? `• Design inspiration: ${d.inspiration}` : "",
    `• Budget: ${d.budget || "—"}`,
    `• Phone: ${d.phone || "—"}`,
    "",
    "Looking forward to hearing from you!",
  ].filter(Boolean);
  return lines.join("\n");
}
