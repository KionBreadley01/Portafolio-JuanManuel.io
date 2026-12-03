import Reveal from "./Reveal";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="sobre-mi" className="border-b border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Sobre mí</h2>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <div className="max-w-2xl space-y-5">
              {profile.about.paragraphs.map((text, idx) => (
                <p key={idx} className="text-base leading-8 text-muted">
                  {text}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-0">
            {profile.about.highlights.map((item) => (
              <Reveal key={item.label} className="border-t border-line pt-5 lg:py-5">
                <p className="meta">{item.label}</p>
                <p className="mt-2 font-medium text-ink">{item.value}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
