import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "../data/profile";
import { NAV_ITEMS } from "../data/navigation";

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isDark = theme === "dark";
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    const wasMenuOpen = mobileOpen;
    setMobileOpen(false);
    if (isHome) {
      // En móvil el menú desplegable ocupa altura en el flujo; si se cierra
      // después de desplazarse, el destino queda desfasado. Esperamos a que
      // el menú se cierre antes de calcular la posición.
      const scroll = () =>
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      if (wasMenuOpen) {
        setTimeout(scroll, 60);
      } else {
        scroll();
      }
      return;
    }
    navigate(`/#${sectionId}`);
  };

  const headerStyle = isDark
    ? scrolled
      ? "border-b border-line bg-paper/90 backdrop-blur-md"
      : "border-b border-transparent bg-paper/0"
    : "border-b border-white/20 bg-gradient-to-r from-[#f97316] via-[#ea580c] to-[#c2410c] text-white";

  const actionStyle = isDark
    ? "text-muted hover:text-accent"
    : "text-white/75 hover:text-white";

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-200 ${headerStyle}`}>
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick("inicio")}
          className={`text-sm font-medium ${isDark ? "text-ink" : "text-white"}`}
        >
          {profile.shortName}
        </button>

        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-2 text-[15px] transition-colors ${
                      isActive
                        ? isDark
                          ? "text-ink"
                          : "text-white"
                        : actionStyle
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px w-full origin-left transition-transform duration-200 ${
                        isDark ? "bg-accent" : "bg-white"
                      } ${isActive ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Perfil de GitHub de Juan Manuel Hernández Sánchez"
            className={`hidden text-sm transition-colors sm:inline ${actionStyle}`}
          >
            GitHub
          </a>
          <a
            href={profile.cv.url}
            download={profile.cv.fileName}
            className={`hidden text-sm transition-colors lg:inline ${actionStyle}`}
          >
            CV
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} inverted={!isDark} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors md:hidden ${actionStyle}`}
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" />
            ) : (
              <Menu className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute inset-x-0 top-full border-t border-line bg-paper px-4 py-3 shadow-sm md:hidden"
        >
          <nav aria-label="Navegación móvil">
            <ul>
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <li key={item.id} className="border-b border-line last:border-0">
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center justify-between py-3.5 text-left text-sm transition-colors ${
                        isActive ? "text-accent" : "text-ink"
                      }`}
                    >
                      {item.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-6 py-4">
              <a
                href={profile.cv.url}
                download={profile.cv.fileName}
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                Descargar CV
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                GitHub
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
