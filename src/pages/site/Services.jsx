import { SERVICES, STEPS } from "../../data/siteData";
import { Closing } from "../../components/site/Bits";

export default function Services() {
  return (
    <>
      <div className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="max-w-3xl text-4xl md:text-6xl">Three ways I can help</h1>
        <p className="mt-6 max-w-xl text-xl text-ink-muted">
          You work with me directly, from the first message to the launch.
        </p>

        <div className="mt-14">
          {SERVICES.map((s) => (
            <section key={s.id} className="grid gap-6 border-t border-ink py-10 md:grid-cols-2 md:gap-16 md:py-14">
              <div>
                <h2 className="text-2xl md:text-3xl">{s.title}</h2>
                <p className="mt-4 text-lg text-ink-muted">{s.summary}</p>
              </div>
              <div>
                <ul className="list-disc space-y-2 pl-5 marker:text-accent">
                  {s.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p className="mt-6">
                  <strong>To start:</strong> {s.start}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="bg-paper-2 py-16 md:py-24">
        <div className="site-shell">
          <h2 className="text-3xl md:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <h3 className="text-xl">
                  <span className="text-accent">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-3 text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-shell py-16 md:py-24">
        <h2 className="max-w-2xl text-3xl md:text-4xl">Run a studio or agency?</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-muted">
          I'm happy to be your extra pair of hands. You keep the client, and we agree up front who does what.
        </p>
      </section>
      <Closing />
    </>
  );
}
