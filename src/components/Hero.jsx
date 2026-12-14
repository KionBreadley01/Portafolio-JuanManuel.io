import { Download } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import HeroVisual from "./HeroVisual";
import Reveal from "./Reveal";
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
        <p className="flex items-center gap-2.5 text-sm text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {profile.availability}
        </p>

        <h1 className="mt-8 font-display text-[clamp(2.6rem,8.5vw,6rem)] font-semibold leading-[0.98] text-ink">
          Juan Manuel
          <span className="mt-1 block">Hernández Sánchez</span>
        </h1>

        {/* Sobre mí */}
        <div id="sobre-mi" className="mt-12 border-t border-line pt-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Sobre mí
                </h2>
                <div className="mt-5 max-w-2xl space-y-4">
                  {profile.about.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-base leading-8 text-muted">
                      {text}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-0">
                {profile.about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="border-t border-line pt-5 lg:py-5"
                  >
                    <p className="meta">{item.label}</p>
                    <p className="mt-2 font-medium text-ink">{item.value}</p>
                    <p className="mt-1 whitespace-pre-line text-sm leading-6 text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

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

        {/* Rol y áreas de trabajo */}
        <div className="mt-14 grid items-end gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-lg font-medium text-ink sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              {profile.heroSummary}
            </p>

            <p className="mt-7 max-w-xl text-lg font-medium leading-8 text-ink sm:text-xl">
              “{profile.tagline}”
            </p>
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
