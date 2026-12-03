/**
 * Muestra la captura real del proyecto cuando `project.image` está disponible.
 * Sin captura, presenta una portada editorial limpia con la plataforma, el título y el stack.
 */
export default function ProjectPreview({ project, size = "card", indexLabel }) {
  const heightClass = size === "modal" ? "h-56 sm:h-64" : "h-52 sm:h-60";

  if (project.image) {
    return (
      <div className={`relative ${heightClass} w-full overflow-hidden bg-surface`}>
        <img
          src={project.image}
          alt={`Captura real del proyecto ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500"
        />
      </div>
    );
  }

  return (
    <div className={`relative ${heightClass} w-full overflow-hidden bg-surface p-6 sm:p-7`}>
      {indexLabel && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 right-4 select-none font-display text-[7rem] font-bold leading-none text-ink/[0.045]"
        >
          {indexLabel}
        </span>
      )}

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent">
            {project.platformLabel}
          </span>
          {project.period && <span className="text-xs text-muted">{project.period}</span>}
        </div>

        <p className="font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.15rem]">
          {project.title}
        </p>

        <p className="border-t border-line pt-3 text-xs text-muted">
          {project.technologies.slice(0, 4).join(" · ")}
        </p>
      </div>
    </div>
  );
}
