import { SERVICES, STEPS } from "../../data/siteData";
import { Band, Closing } from "../../components/site/Bits";

export default function Services() {
  return (
    <>
      <Band title="Four ways I can help">
        <p>You work with me directly, from the first message to the launch.</p>
      </Band>

      <div className="site-shell section">
        {SERVICES.map((s) => (
          <section key={s.id} className="skill-row">
            <div>
              <h2 className="section-title">{s.title}</h2>
              <p className="mt-3 max-w-md text-lg">{s.summary}</p>
            </div>
            <div>
              <ul>
                {s.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p className="mt-5 text-ink-muted">{s.start}</p>
            </div>
          </section>
        ))}
      </div>

      <section className="dark-section">
        <div className="site-shell section">
          <h2 className="section-title">How it works</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <h3 className="text-xl">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 opacity-80">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-xl text-lg">
            <strong>Run a studio or agency?</strong> I'm happy to be your extra pair of hands. You keep the
            client, and we agree up front who does what.
          </p>
        </div>
      </section>
      <Closing />
    </>
  );
}
