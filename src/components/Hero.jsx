import { Download, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import HeroVisual from "./HeroVisual";
import { profile } from "../data/profile";

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="flex min-h-[calc(100vh-4.5rem)] items-center border-b border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-end gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Identidad */}
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-sm text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability}
            </p>

            <h1 className="mt-8 font-display text-[clamp(2.6rem,8.5vw,6rem)] font-semibold leading-[0.98] text-ink">
              Juan Manuel
              <span className="mt-1 block">Hernández Sánchez</span>
            </h1>

            <p className="mt-8 text-lg font-medium text-ink sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              {profile.heroSummary}
            </p>

            <p className="mt-7 max-w-xl text-lg font-medium leading-8 text-ink sm:text-xl">
              “{profile.tagline}”
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                onClick={() => scrollTo("proyectos")}
                className="btn-solid"
              >
                Explorar proyectos
              </button>
              <button type="button" onClick={() => scrollTo("contacto")} className="text-link">
                Contactarme
              </button>
              <a
                href={profile.cv.url}
                download={profile.cv.fileName}
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <Download className="h-4 w-4" />
                Descargar CV
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <FaGithub className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Índice de áreas de trabajo */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
