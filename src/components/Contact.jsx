import { useState } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Reveal from "./Reveal";
import { profile } from "../data/profile";

function encodeFormData(data) {
  return Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`
    )
    .join("&");
}

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    "bot-field": "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard bloqueado: el enlace directo sigue disponible.
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = "Ingresa tu nombre completo (mínimo 2 caracteres).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Ingresa un correo electrónico válido.";
    }
    if (formData.subject.trim().length < 3) {
      nextErrors.subject = "Indica un asunto breve para tu mensaje.";
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = "Escribe un mensaje de al menos 10 caracteres.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || "Contacto desde portafolio"
    );
    const body = encodeURIComponent(
      `Nombre: ${formData.name.trim()}\nCorreo: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `${profile.contact.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const host = typeof window !== "undefined" ? window.location.hostname : "";
    const isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.");
    const isNetlify = host === "netlify.app" || host.endsWith(".netlify.app");

    // Netlify Forms solo existe en el despliegue. En cualquier otro sitio
    // ofrecemos el correo preparado en vez de hacer una petición que fallará.
    if (!isNetlify) {
      setStatus({
        type: "local-info",
        message: isLocal
          ? "En local Netlify Forms no está activo. Tu mensaje está listo para abrirse en tu cliente de correo."
          : "Este formulario solo se procesa en el despliegue de Netlify. Tu mensaje está listo para abrirse en tu cliente de correo.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeFormData({
          "form-name": "contact",
          ...formData,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus({
        type: "success",
        message:
          "Mensaje enviado correctamente. Gracias por comunicarte, responderé a la brevedad.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        "bot-field": "",
      });
    } catch (error) {
      console.error("Error al enviar el formulario de Netlify:", error);
      setStatus({
        type: "error",
        message:
          "No se pudo enviar a través de Netlify. Abre el mensaje en tu cliente de correo para asegurarte de que llegue.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contacto" className="py-24 sm:py-32">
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

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Canales directos */}
          <div className="lg:col-span-5">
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

          {/* Formulario */}
          <Reveal delay={120} className="lg:col-span-7">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              noValidate
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  No llenar este campo:
                  <input
                    name="bot-field"
                    value={formData["bot-field"]}
                    onChange={handleChange("bot-field")}
                  />
                </label>
              </p>

              <div className="grid gap-x-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="meta mb-2 block">Nombre</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange("name")}
                    placeholder="Tu nombre"
                    aria-invalid={Boolean(errors.name)}
                    className="field"
                  />
                  {errors.name && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="meta mb-2 block">Correo electrónico</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange("email")}
                    placeholder="tu@correo.com"
                    aria-invalid={Boolean(errors.email)}
                    className="field"
                  />
                  {errors.email && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-8">
                <label htmlFor="contact-subject" className="meta mb-2 block">Asunto</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange("subject")}
                  placeholder="Oportunidad laboral, colaboración o consulta"
                  aria-invalid={Boolean(errors.subject)}
                  className="field"
                />
                {errors.subject && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>}
              </div>

              <div className="mt-8">
                <label htmlFor="contact-message" className="meta mb-2 block">Mensaje</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange("message")}
                  placeholder="Cuéntame sobre la vacante, el equipo o el proyecto..."
                  aria-invalid={Boolean(errors.message)}
                  className="field resize-y"
                />
                {errors.message && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{errors.message}</p>}
              </div>

              {status.type === "success" && (
                <div className="mt-6 flex items-start gap-2.5 border-t border-line pt-5 text-sm text-accent">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {(status.type === "error" || status.type === "local-info") && (
                <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-muted">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                  <a href={buildMailtoUrl()} className="text-link inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Abrir mensaje en cliente de correo
                  </a>
                </div>
              )}

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-muted">
                  Envío gestionado con Netlify Forms en producción.
                </p>
                <button type="submit" disabled={submitting} className="btn-solid">
                  {submitting ? "Enviando..." : "Enviar mensaje"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
