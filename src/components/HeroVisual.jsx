const AREAS = [
  {
    label: "Web & UI",
    focus: "Interfaces responsivas orientadas a experiencia de usuario y gestión.",
    stack: ["React", "Next.js", "Angular", "Redux", "Tailwind CSS"],
  },
  {
    label: "Móvil",
    focus: "Apps multiplataforma para smartphones y smartwatches con sincronización en tiempo real.",
    stack: ["Flutter", "React Native", "Expo Go", "Geolocalización"],
  },
  {
    label: "Backend & CI/CD",
    focus: "Bases de datos relacionales y NoSQL, autenticación y despliegue automatizado.",
    stack: ["Django", "Spring Boot", "Firebase", "Docker", "Jenkins"],
  },
];

export default function HeroVisual() {
  return (
    <div className="border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
      <p className="meta">Áreas de trabajo</p>

      <div className="mt-6">
        {AREAS.map((area) => (
          <div key={area.label} className="border-t border-line py-5 first:border-t-0 first:pt-0">
            <h2 className="font-display text-2xl font-medium text-ink">{area.label}</h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-muted">{area.focus}</p>
            <p className="mt-2.5 text-xs leading-5 text-accent">{area.stack.join(" · ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
