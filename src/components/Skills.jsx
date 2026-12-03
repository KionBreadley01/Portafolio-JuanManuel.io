import Reveal from "./Reveal";
import { skillCategories, softCompetencies } from "../data/skills";

export default function Skills() {
  return (
    <section id="habilidades" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Habilidades técnicas y competencias
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Tecnologías organizadas por área de aplicación. En acento, las
              herramientas de uso más frecuente en mis proyectos recientes.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.id} delay={Math.min(idx * 45, 220)}>
              <div className="border-t border-line pt-5">
                <h3 className="text-base font-medium text-ink">{category.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{category.description}</p>
                <p className="mt-5 text-sm leading-7">
                  {category.items.map((item, itemIdx) => (
                    <span key={item.name}>
                      {itemIdx > 0 && <span className="mx-2 text-muted/60">·</span>}
                      <span className={item.tier === "core" ? "text-accent" : "text-muted"}>
                        {item.name}
                      </span>
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={240}>
            <div className="border-t border-line pt-5">
              <h3 className="text-base font-medium text-ink">Otras competencias</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                Prácticas de ingeniería, metodología y colaboración en equipo.
              </p>
              <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
                {softCompetencies.map((comp) => (
                  <li key={comp}>— {comp}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
