import { Mail, Phone } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { profile } from "../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-3xl font-medium text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={profile.contact.emailHref}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4" />
            Correo
          </a>
          <a
            href={profile.contact.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
          >
            <Phone className="h-4 w-4" />
            Teléfono
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
          >
            <FaGithub className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="border-t border-line pt-6 text-xs text-muted">
          © {currentYear} {profile.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
