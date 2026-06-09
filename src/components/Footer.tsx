import { Link } from "@tanstack/react-router";
import { Instagram, Phone, Mail } from "lucide-react";
import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  waLink,
} from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative mt-32">
      <div className="glass-footer hairline-t">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-3 md:gap-8 md:px-10 md:py-20">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl text-espresso md:text-3xl">
              Sprinkle Stories
              <span className="block text-[11px] font-sans uppercase tracking-[0.28em] text-espresso/70">
                by Saanjh
              </span>
            </h3>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-espresso/80">
              Adding a sprinkle of happiness to your day — one custom cake at a time, baked
              fresh in Surrey, BC.
            </p>
          </div>

          {/* Index */}
          <div>
            <p className="micro-label text-espresso">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-espresso">
              {[
                { href: "/#occasions", label: "Occasions" },
                { href: "/gallery", label: "Gallery" },
                { href: "/#flavours", label: "Flavours" },
                { href: "/#story", label: "How It Works" },
                { href: "/#inquiry", label: "Order a Cake" },
              ].map((l) =>
                l.href.startsWith("/gallery") ? (
                  <li key={l.href}>
                    <Link
                      to="/gallery"
                      className="luxe-transition hover:text-[var(--gold)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ) : (
                  <li key={l.href}>
                    <a href={l.href} className="luxe-transition hover:text-[var(--gold)]">
                      {l.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="micro-label text-espresso">Contact</p>
            <ul className="mt-5 space-y-4 text-sm text-espresso">
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-espresso/70" />
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="luxe-transition hover:text-[var(--gold)]"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-espresso/70" />
                <a
                  href={`mailto:${EMAIL}`}
                  className="luxe-transition hover:text-[var(--gold)]"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram size={14} className="text-espresso/70" />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener"
                  className="luxe-transition hover:text-[var(--gold)]"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>

            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex items-center bg-espresso px-5 py-3 text-xs font-medium uppercase tracking-[0.22em] text-cream luxe-transition hover:bg-[var(--gold)] hover:text-espresso"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        <div className="hairline-t">
          <div className="mx-auto max-w-[1400px] px-6 py-6 text-center text-xs text-espresso/70 md:px-10">
            © 2026 Sprinkle Stories by Saanjh · Surrey, BC · All orders confirmed via DM or
            email within 24 hours.
          </div>
        </div>
      </div>
    </footer>
  );
}
