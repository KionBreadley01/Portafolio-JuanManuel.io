import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Download, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ProjectPreview from "../components/ProjectPreview";
import { projects } from "../data/projects";
import NotFoundPage from "./NotFoundPage";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#proyectos"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a proyectos
        </Link>

        <article className="mt-10">
          <ProjectPreview project={project} size="modal" />

          <div className="pt-9">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              <span>{project.primaryCategory}</span>
              <span>{project.context}</span>
              {project.period && <span>{project.period}</span>}
            </div>

            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
              {project.fullDescription}
            </p>

            {project.highlights?.length > 0 && (
              <div className="mt-12 border-t border-line pt-7">
                <h2 className="meta">Aspectos clave del desarrollo</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-ink">
                      <span className="text-accent" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-12 border-t border-line pt-7">
              <h2 className="meta">Tecnologías aplicadas</h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                {project.technologies.join(" · ")}
              </p>
            </div>

            {(project.demoUrl || project.downloadUrl || project.repoUrl) && (
              <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-line pt-7">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-solid"
                  >
                    Visitar demostración
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.downloadUrl && (
                  <a
                    href={project.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-solid"
                  >
                    <Download className="h-4 w-4" />
                    {project.downloadLabel || "Descargar"}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <FaGithub className="h-4 w-4" />
                    Ver repositorio
                  </a>
                )}
              </div>
            )}
          </div>
        </article>

        <div className="mt-16 border-t border-line pt-6">
          <p className="meta">Siguiente proyecto</p>
          <Link
            to={`/proyectos/${nextProject.slug}`}
            className="mt-2 inline-flex items-center gap-3 font-display text-2xl font-medium text-ink transition-colors hover:text-accent"
          >
            {nextProject.title}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
