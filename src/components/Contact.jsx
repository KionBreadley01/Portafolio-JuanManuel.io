import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Reveal from "./Reveal";
import { profile } from "../data/profile";

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard bloqueado: el enlace directo sigue disponible.
    }
  };

  return (
    <section id="contacto" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Contacto</h2>
            <p className="mt-5 text-base leading-7 text-muted">
              ¿Buscas integrar a un desarrollador Full Stack en tu equipo o
              conversar sobre un proyecto? Escríbeme por cualquiera de estos
              medios.
            </p>
          </div>
        </Reveal>

        {/* Canales directos */}
        <Reveal delay={120}>
          <div className="mt-14 max-w-2xl">
            <div className="border-t border-line">
              <div className="flex items-center justify-between gap-3 py-5">
                <div>
                  <p className="meta mb-2 block">Correo electrónico</p>
                  <a
                    href={profile.contact.emailHref}
                    className="mt-1.5 block break-all text-base text-ink transition-colors hover:text-accent"
                  >
                    {profile.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.contact.email, "email")}
                  aria-label="Copiar correo electrónico"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
                >
                  {copiedField === "email" ? (
                    <Check className="h-4 w-4 text-accent" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line py-5">
                <div>
                  <p className="meta mb-2 block">Teléfono</p>
                  <a
                    href={profile.contact.phoneHref}
                    className="mt-1.5 block text-base text-ink transition-colors hover:text-accent"
                  >
                    {profile.contact.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.contact.phone, "phone")}
                  aria-label="Copiar teléfono"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-4 w-4 text-accent" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="border-t border-line py-5">
                <p className="meta mb-2 block">GitHub</p>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 text-base text-ink transition-colors hover:text-accent"
                >
                  <FaGithub className="h-4 w-4" />
                  {profile.contact.githubHandle}
                </a>
              </div>
              <div className="border-t border-line" />
            </div>

            <p className="meta mt-6">{profile.contact.location}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
