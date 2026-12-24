import { useSearchParams } from "react-router-dom";
import { FILTERS, matches, MORE_PROJECTS, PROJECTS, WHO } from "../../data/projects";
import { Band, Closing } from "../../components/site/Bits";
import { Tile } from "../../components/site/Projects";

const ALL = [...PROJECTS, ...MORE_PROJECTS];

export default function Work() {
  const [params, setParams] = useSearchParams();
  const asked = params.get("show");
  const show = FILTERS.some((f) => f.id === asked) ? asked : "all";
  const tiles = PROJECTS.filter((p) => matches(p, show));
  const more = MORE_PROJECTS.filter((p) => matches(p, show));

  const choose = (id) =>
    setParams(id === "all" ? {} : { show: id }, { replace: true, preventScrollReset: true, viewTransition: true });

  return (
    <>
      <Band title="Everything I've made" />
      <div className="site-shell pb-20 md:pb-28">
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={show === f.id} onClick={() => choose(f.id)}>
              {f.label} <span>{ALL.filter((p) => matches(p, f.id)).length}</span>
            </button>
          ))}
        </div>

        <div className="tiles mt-8">
          {tiles.map((p) => (
            <Tile key={p.id} project={p} named heading="h2" />
          ))}
        </div>
        {(show === "all" || show === "client" || show === "stores") && (
          <p className="mt-8 text-sm text-ink-muted">Some store owners have changed their designs since I worked on them.</p>
        )}

        {more.length > 0 && (
          <section className="mt-16">
            <h2 className="section-title">Also built</h2>
            <ul className="mt-6">
              {more.map((p) => (
                <li key={p.name} className="more-row">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="text-ink-muted">{WHO[p.who]}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <Closing />
    </>
  );
}
