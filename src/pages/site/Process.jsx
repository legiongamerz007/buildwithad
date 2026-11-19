import { Link } from "react-router-dom";

const STEPS = [
  {
    title: "Scoped call",
    body: "Fifteen to thirty minutes. We check fit, constraints, and whether a fixed package or custom quote makes sense. No pitch deck theater.",
  },
  {
    title: "Written proposal",
    body: "Deliverables, timeline, price floor or fixed fee, and what is out of scope. Work starts after agreement and deposit.",
  },
  {
    title: "Build in stages",
    body: "Weekly demos or async checkpoints. You see progress; decisions stay documented. Capacity is limited on purpose.",
  },
  {
    title: "Handoff + window",
    body: "Deploy, credentials, and a short support window. Retainers available for Shopify and AI systems that need ongoing ownership.",
  },
];

export default function Process() {
  return (
    <div className="site-shell py-12 md:py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">
        Process
      </p>
      <h1 className="display-lower text-4xl md:text-5xl font-extrabold tracking-tight max-w-2xl">
        how engagements run
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--color-ink-muted)] leading-relaxed">
        Side-studio capacity beside an AEM day job. Productized offers and clear scope protect delivery quality —
        that is a feature, not a disclaimer.
      </p>

      <ol className="mt-12 border border-[var(--color-rule)] divide-y divide-[var(--color-rule)]">
        {STEPS.map((step, i) => (
          <li key={step.title} className="grid md:grid-cols-[100px_1fr] gap-4 p-6 md:p-8">
            <span className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--color-rule)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">{step.title}</h2>
              <p className="mt-2 text-[var(--color-ink-muted)] leading-relaxed max-w-2xl">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <Link
          to="/contact"
          className="inline-flex px-5 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold"
        >
          Book a scoped call
        </Link>
      </div>
    </div>
  );
}
