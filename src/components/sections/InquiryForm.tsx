import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { buildInquiryMessage, waLink, type InquiryFormData } from "@/lib/whatsapp";

const OCCASIONS = ["Birthday", "Baby Shower", "Anniversary", "Bridal Shower", "Desi Event", "Other"];
const BUDGETS = ["Under $100", "$100 – $200", "$200 – $400", "$400+"];

type Props = { initialRef?: string };

export function InquiryForm({ initialRef }: Props) {
  const [data, setData] = useState<InquiryFormData>({
    name: "",
    occasion: "",
    date: "",
    flavour: "",
    eggless: false,
    dietaryNotes: "",
    inspiration: "",
    budget: "",
    phone: "",
  });

  useEffect(() => {
    if (initialRef) {
      setData((d) => ({
        ...d,
        inspiration: `Inspired by: ${initialRef}`,
      }));
    }
  }, [initialRef]);

  const set = <K extends keyof InquiryFormData>(k: K, v: InquiryFormData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!data.name || !data.occasion) return;
    const msg = buildInquiryMessage(data);
    window.open(waLink(msg), "_blank", "noopener");
  }

  return (
    <section id="inquiry" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="text-center">
            <p className="micro-label">The inquiry engine</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">
              Ready to celebrate<br />your story?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-espresso/75">
              Serving Surrey & the Lower Mainland. Eggless options always available.
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <form onSubmit={onSubmit} className="mt-14 space-y-10">
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              <Field label="Full Name" required>
                <input
                  required
                  value={data.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={inputCls}
                />
              </Field>

              <Field label="Phone / WhatsApp">
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={inputCls}
                />
              </Field>

              <Field label="Occasion" required>
                <select
                  required
                  value={data.occasion}
                  onChange={(e) => set("occasion", e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select an occasion</option>
                  {OCCASIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>

              <Field label="Date Needed">
                <input
                  type="date"
                  value={data.date}
                  onChange={(e) => set("date", e.target.value)}
                  className={inputCls}
                />
              </Field>

              <Field label="Flavour Preference">
                <input
                  value={data.flavour}
                  onChange={(e) => set("flavour", e.target.value)}
                  placeholder="e.g. Rasmalai, Biscoff"
                  className={inputCls}
                />
              </Field>

              <Field label="Budget Range">
                <select
                  value={data.budget}
                  onChange={(e) => set("budget", e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select a range</option>
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Design Inspiration">
              <textarea
                rows={3}
                value={data.inspiration}
                onChange={(e) => set("inspiration", e.target.value)}
                placeholder="Describe your dream cake or paste reference links."
                className={inputCls + " resize-none"}
              />
            </Field>

            <Field label="Dietary Notes">
              <textarea
                rows={2}
                value={data.dietaryNotes}
                onChange={(e) => set("dietaryNotes", e.target.value)}
                placeholder="Allergies, gluten-free, etc."
                className={inputCls + " resize-none"}
              />
            </Field>

            {/* Eggless checkbox */}
            <label className="flex cursor-pointer items-start gap-4 border border-espresso/20 p-5 luxe-transition hover:border-espresso/60">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border luxe-transition ${
                  data.eggless
                    ? "border-[var(--gold)] bg-[var(--gold)]"
                    : "border-espresso/40 bg-cream"
                }`}
              >
                {data.eggless && <span className="text-sm leading-none text-espresso">✓</span>}
              </span>
              <input
                type="checkbox"
                checked={data.eggless}
                onChange={(e) => set("eggless", e.target.checked)}
                className="sr-only"
              />
              <span>
                <span className="block text-sm font-medium text-espresso">
                  Make it eggless
                </span>
                <span className="mt-1 block text-xs text-espresso/65">
                  Available on every flavour — same softness, no compromise.
                </span>
              </span>
            </label>

            <div>
              <button
                type="submit"
                className="group relative w-full overflow-hidden bg-espresso px-7 py-5 text-sm font-medium uppercase tracking-[0.22em] text-cream luxe-transition hover:bg-[var(--gold)] hover:text-espresso"
              >
                Submit via WhatsApp →
              </button>
              <p className="mt-4 text-center text-xs text-espresso/65">
                Free consultation · No commitment required · Usually responds within a few hours.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls =
  "w-full appearance-none border-0 border-b border-espresso/25 bg-transparent px-0 py-3 text-base text-espresso luxe-transition placeholder:text-espresso/40 focus:border-[var(--gold)] focus:outline-none focus:ring-0";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="micro-label">
        {label}
        {required && <span className="text-[var(--gold)]"> *</span>}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
