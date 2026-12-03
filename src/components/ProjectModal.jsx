import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Download, ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ProjectPreview from "./ProjectPreview";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del proyecto"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-md bg-paper/90 text-muted transition-colors hover:text-ink"
        >
          <X className="h-[18px] w-[18px]" />
        </button>

        <ProjectPreview project={project} size="modal" />

        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
            <span>{project.primaryCategory}</span>
            <span>{project.context}</span>
            {project.period && <span>{project.period}</span>}
          </div>

          <h3 id="project-modal-title" className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-8 text-muted">{project.fullDescription}</p>

          {project.highlights?.length > 0 && (
            <div className="mt-8 border-t border-line pt-6">
              <h4 className="meta">Aspectos clave</h4>
              <ul className="mt-4 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-ink">
                    <span className="text-accent" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 border-t border-line pt-6">
            <h4 className="meta">Tecnologías utilizadas</h4>
            <p className="mt-3 text-sm leading-7 text-muted">
              {project.technologies.join(" · ")}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex flex-wrap items-center gap-6">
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
                  Ver en GitHub
                </a>
              )}
            </div>

            <Link
              to={`/proyectos/${project.slug}`}
              onClick={onClose}
              className="text-link text-sm"
            >
              Abrir ficha completa
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
