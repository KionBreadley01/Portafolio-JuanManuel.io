import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Expand,
  ExternalLink,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import ProjectPreview from "./ProjectPreview";
import { projectCategories, projects } from "../data/projects";
import { profile } from "../data/profile";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [spotlightSlug, setSpotlightSlug] = useState(projects[0]?.slug ?? null);
  const [modalProject, setModalProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "Todos") return projects;
    return projects.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { Todos: projects.length };
    for (const cat of projectCategories) {
      if (cat === "Todos") continue;
      counts[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    }
    return counts;
  }, []);

  useEffect(() => {
    if (!filteredProjects.length) return;
    const stillVisible = filteredProjects.some(
      (item) => item.slug === spotlightSlug
    );
    if (!stillVisible) {
      setSpotlightSlug(filteredProjects[0].slug);
    }
  }, [filteredProjects, spotlightSlug]);

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((item) => item.slug === spotlightSlug)
  );
  const spotlightProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const stepSpotlight = (direction) => {
    if (!filteredProjects.length) return;
    const nextIdx =
      (activeIndex + direction + filteredProjects.length) %
      filteredProjects.length;
    setSpotlightSlug(filteredProjects[nextIdx].slug);
  };

  return (
    <section id="proyectos" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                Proyectos destacados
              </h2>
              <p className="mt-5 text-base leading-7 text-muted">
                Explora cada proyecto desde el índice interactivo: selecciona o
                recorre la lista para inspeccionar su arquitectura, contexto y
                demostración.
              </p>
            </div>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="text-link shrink-0 self-start text-sm md:self-auto"
            >
              Ver perfil en GitHub
            </a>
          </div>
        </Reveal>

        {/* Filtros por categoría */}
        <Reveal delay={60}>
          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-line"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative pb-3 text-sm transition-colors ${
                    isSelected ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {category}
                  <span className="ml-1.5 text-xs text-muted">
                    {categoryCounts[category] ?? 0}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-px left-0 h-px w-full origin-left bg-accent transition-transform duration-200 ${
                      isSelected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Índice editorial interactivo + Escenario en vivo */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Columna izquierda: Índice tipográfico */}
          <div className="lg:col-span-6">
            <ul className="border-b border-line">
              {filteredProjects.map((project, idx) => {
                const isActive = spotlightProject?.slug === project.slug;
                const numberLabel = String(idx + 1).padStart(2, "0");

                return (
                  <li key={project.id} className="border-t border-line">
                    <button
                      type="button"
                      onMouseEnter={() => setSpotlightSlug(project.slug)}
                      onFocus={() => setSpotlightSlug(project.slug)}
                      onClick={() => setSpotlightSlug(project.slug)}
                      aria-expanded={isActive}
                      className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                        <span
                          className={`shrink-0 text-xs font-medium tabular-nums tracking-[0.12em] transition-colors ${
                            isActive ? "text-accent" : "text-muted"
                          }`}
                        >
                          {numberLabel}
                        </span>

                        <div className="min-w-0">
                          <h3
                            className={`font-display text-2xl font-medium leading-tight transition-transform duration-200 sm:text-[1.75rem] ${
                              isActive
                                ? "translate-x-1.5 text-ink"
                                : "text-ink/80 group-hover:translate-x-1 group-hover:text-ink"
                            }`}
                          >
                            {project.title}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                            <span>{project.primaryCategory}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.context}</span>
                            {project.demoUrl && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-accent">
                                  Demo en línea
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        className={`mt-1.5 h-5 w-5 shrink-0 transition-all duration-200 ${
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-accent"
                            : "text-muted opacity-40 group-hover:opacity-100"
                        }`}
                      />
                    </button>

                    {/* Vista expandida inline para móvil / tablet (< lg) */}
                    {isActive && (
                      <div className="pb-7 pt-2 lg:hidden">
                        <ProjectPreview project={project} indexLabel={numberLabel} />
                        <p className="mt-5 text-base leading-relaxed text-muted">
                          {project.shortDescription}
                        </p>
                        <p className="mt-4 text-xs leading-6 text-muted">
                          {project.technologies.join(" · ")}
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <button
                            type="button"
                            onClick={() => setModalProject(project)}
                            className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                          >
                            <Expand className="h-4 w-4" />
                            Ampliar detalle
                          </button>
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                            >
                              Visitar demo
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.downloadUrl && (
                            <a
                              href={project.downloadUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                            >
                              <Download className="h-3.5 w-3.5" />
                              {project.downloadLabel || "Descargar"}
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
                            >
                              <FaGithub className="h-4 w-4" />
                              Código
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Columna derecha: Escenario interactivo fijo en escritorio */}
          {spotlightProject && (
            <aside
              aria-live="polite"
              aria-label="Vista destacada del proyecto seleccionado"
              className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block"
            >
              <div className="border-t border-line pt-5">
                {/* Barra superior del escenario */}
                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="meta">
                    Proyecto{" "}
                    <strong className="font-semibold text-ink">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </strong>{" "}
                    / {String(filteredProjects.length).padStart(2, "0")}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => stepSpotlight(-1)}
                      aria-label="Proyecto anterior"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSpotlight(1)}
                      aria-label="Siguiente proyecto"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Portada / Captura */}
                <ProjectPreview
                  project={spotlightProject}
                  indexLabel={String(activeIndex + 1).padStart(2, "0")}
                />

                {/* Contenido editorial del escenario */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="font-medium text-accent">
                      {spotlightProject.primaryCategory}
                    </span>
                    <span>{spotlightProject.context}</span>
                    {spotlightProject.period && (
                      <span>{spotlightProject.period}</span>
                    )}
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {spotlightProject.fullDescription}
                  </p>

                  {spotlightProject.highlights?.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-line pt-5">
                      {spotlightProject.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                        >
                          <span className="text-accent" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-5 border-t border-line pt-4 text-xs leading-6 text-muted">
                    {spotlightProject.technologies.join(" · ")}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <button
                      type="button"
                      onClick={() => setModalProject(spotlightProject)}
                      className="btn-solid"
                    >
                      <Expand className="h-4 w-4" />
                      Ver detalle
                    </button>

                    <Link
                      to={`/proyectos/${spotlightProject.slug}`}
                      className="text-link text-sm"
                    >
                      Abrir ficha completa
                    </Link>

                    {spotlightProject.demoUrl && (
                      <a
                        href={spotlightProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                      >
                        Visitar demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {spotlightProject.downloadUrl && (
                      <a
                        href={spotlightProject.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                      >
                        <Download className="h-3.5 w-3.5" />
                        {spotlightProject.downloadLabel || "Descargar"}
                      </a>
                    )}

                    {spotlightProject.repoUrl && (
                      <a
                        href={spotlightProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                      >
                        <FaGithub className="h-4 w-4" />
                        Código
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
}
