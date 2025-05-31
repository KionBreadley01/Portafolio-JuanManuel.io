import React from "react";
import Home from "./screens/Home";
import Skills from "./screens/Skills";
import Jobs from "./screens/Jobs";
import Blog from "./screens/Blog";
import Contact from "./screens/Contact";

export default function App() {
  const [activeSection, setActiveSection] = React.useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "skills":
        return <Skills />;
      case "jobs":
        return <Jobs />;
      case "blog":
        return <Blog />;
      case "contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 bg-gray-800 shadow-md z-10">
        <nav className="container mx-auto px-6 py-4">
          <ul className="flex justify-center space-x-8">
            <li>
              <button
                onClick={() => setActiveSection("home")}
                className={`text-xl font-medium hover:text-cyan-400 transition-colors ${
                  activeSection === "home" ? "text-cyan-400" : "text-white"
                }`}
              >
                Inicio
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveSection("skills")}
                className={`text-xl font-medium hover:text-cyan-400 transition-colors ${
                  activeSection === "skills" ? "text-cyan-400" : "text-white"
                }`}
              >
                Habilidades
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveSection("jobs")}
                className={`text-xl font-medium hover:text-cyan-400 transition-colors ${
                  activeSection === "jobs" ? "text-cyan-400" : "text-white"
                }`}
              >
                Trabajos
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveSection("blog")}
                className={`text-xl font-medium hover:text-cyan-400 transition-colors ${
                  activeSection === "blog" ? "text-cyan-400" : "text-white"
                }`}
              >
                Blog
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveSection("contact")}
                className={`text-xl font-medium hover:text-cyan-400 transition-colors ${
                  activeSection === "contact" ? "text-cyan-400" : "text-white"
                }`}
              >
                Contacto
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 py-6 text-center text-gray-400">
        <p>© {new Date().getFullYear()} Juan Manuel - Desarrollador Web</p>
      </footer>
    </div>
  );
}