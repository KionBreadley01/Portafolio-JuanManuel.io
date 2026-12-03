import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <div className="mx-auto max-w-xl px-4">
        <p className="meta">Error 404</p>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl">
          Página no encontrada
        </h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-muted">
          La ruta que buscas no existe o fue movida. Puedes volver al inicio del
          portafolio o explorar la sección de proyectos.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link to="/" className="btn-solid">
            <ArrowLeft className="h-4 w-4" />
            Ir al inicio
          </Link>
          <Link to="/#proyectos" className="text-link text-sm">
            Ver proyectos
          </Link>
        </div>
      </div>
    </section>
  );
}
