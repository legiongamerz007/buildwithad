import { useState } from "react";
import { SITE, OFFERS } from "../../data/siteData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    offer: "shopify",
    budget: "4500-8k",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const offerLabel = OFFERS.find((o) => o.id === form.offer)?.title || form.offer;
    const subject = encodeURIComponent(`BuildWithAD enquiry — ${offerLabel}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOffer: ${offerLabel}\nBudget band: ${form.budget}\n\n${form.message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell py-12 md:py-16 max-w-3xl">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">
        Contact
      </p>
      <h1 className="display-lower text-4xl md:text-5xl font-extrabold tracking-tight">
        book a scoped call
      </h1>
      <p className="mt-4 text-[var(--color-ink-muted)] leading-relaxed">
        Send a brief. Mailto opens with your details filled in — reply usually within one business day.
      </p>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--color-ink-muted)]">
        <a href={`mailto:${SITE.email}`} className="hover:text-[var(--color-accent)]">
          {SITE.email}
        </a>
        <span aria-hidden>·</span>
        <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-[var(--color-accent)]">
          {SITE.phone}
        </a>
        <span aria-hidden>·</span>
        <span>{SITE.location}</span>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-5 border border-[var(--color-rule)] p-6 md:p-8">
        <div className="grid md:grid-cols-2 gap-5">
          <label className="block text-sm">
            <span className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">Name</span>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-2 w-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2.5 outline-none focus:border-[var(--color-accent)]"
            />
          </label>
          <label className="block text-sm">
            <span className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">Email</span>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-2 w-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2.5 outline-none focus:border-[var(--color-accent)]"
            />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <label className="block text-sm">
            <span className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">Offer</span>
            <select
              value={form.offer}
              onChange={(e) => setForm({ ...form, offer: e.target.value })}
              className="mt-2 w-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2.5 outline-none focus:border-[var(--color-accent)]"
            >
              {OFFERS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
              Budget band (USD)
            </span>
            <select
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="mt-2 w-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2.5 outline-none focus:border-[var(--color-accent)]"
            >
              <option value="under-3k">Under $3,000 (may not fit)</option>
              <option value="4500-8k">$4,500 – $8,000</option>
              <option value="8k-15k">$8,000 – $15,000</option>
              <option value="15k-plus">$15,000+</option>
              <option value="retainer">Retainer / fractional</option>
            </select>
          </label>
        </div>

        <label className="block text-sm">
          <span className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
            Project brief
          </span>
          <textarea
            required
            rows={6}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="What needs to ship, timeline, and any links or constraints…"
            className="mt-2 w-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 py-2.5 outline-none focus:border-[var(--color-accent)] resize-y"
          />
        </label>

        <button
          type="submit"
          className="w-full md:w-auto px-6 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
        >
          Open email draft
        </button>
      </form>
    </div>
  );
}
