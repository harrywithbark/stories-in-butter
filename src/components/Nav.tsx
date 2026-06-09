import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { waLink, DEFAULT_INQUIRY_MESSAGE } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/#occasions", label: "Occasions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#flavours", label: "Flavours" },
  { href: "/#story", label: "Our Story" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 glass-nav luxe-transition ${
        scrolled ? "hairline-b" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" className="font-display text-lg leading-none tracking-tight md:text-xl">
          Sprinkle Stories
          <span className="block text-[10px] font-sans uppercase tracking-[0.28em] text-foreground/60">
            by Saanjh
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-foreground/80 luxe-transition hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={waLink(DEFAULT_INQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="group relative inline-flex items-center overflow-hidden rounded-none bg-espresso px-4 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-cream luxe-transition hover:bg-[var(--gold)] hover:text-espresso md:px-6 md:py-3 md:text-[11px]"
          >
            <span className="relative z-10">Chat on WhatsApp →</span>
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="hairline-t md:hidden">
          <nav className="flex flex-col px-5 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-foreground/10 py-3 text-sm uppercase tracking-[0.18em] luxe-transition hover:text-[var(--gold)]"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
