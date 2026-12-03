import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { NAV_ITEMS } from "./data/navigation";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function AppLayout() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const activeSection = useActiveSection(
    SECTION_IDS,
    location.pathname === "/"
  );

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
