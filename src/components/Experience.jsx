import { Briefcase, Calendar, FolderKanban } from "lucide-react";
import Reveal from "./Reveal";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section id="experiencia" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              Experiencia en estadías profesionales
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Participación en proyectos reales durante mis estadías profesionales,
              colaborando en arquitectura, desarrollo funcional y despliegue.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 80} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper transition-colors duration-200 hover:border-accent/50">
                {/* Encabezado de la ficha */}
                <header className="border-b border-line bg-surface px-6 py-5 sm:px-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-accent">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      Ficha 0{idx + 1} · {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                    {exp.organization}
                  </h3>
                </header>

                {/* Datos clave de la ficha */}
                <dl className="grid gap-4 border-b border-line bg-surface/40 px-6 py-4 sm:grid-cols-2 sm:px-7">
                  <div>
                    <dt className="meta">Rol</dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{exp.role}</dd>
                  </div>
                  <div>
                    <dt className="meta inline-flex items-center gap-1.5">
                      <FolderKanban className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Proyecto
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{exp.project}</dd>
                  </div>
                </dl>

                {/* Cuerpo de la ficha */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-base leading-relaxed text-muted">
                      {exp.description}
                    </p>

                    <h4 className="meta mt-7">Actividades y responsabilidades</h4>
                    <ul className="mt-3.5 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                        >
                          <span className="mt-0.5 text-accent" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pie de ficha: tecnologías */}
                  <div className="mt-7 border-t border-line pt-5">
                    <p className="meta mb-3">Tecnologías y enfoque</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-line bg-surface/70 px-2.5 py-1 text-xs text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
