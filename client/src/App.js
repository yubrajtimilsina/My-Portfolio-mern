import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import "./App.css";
import Layout from "./components/Layout/Layout";
import MobileNav from "./components/MobileNav/MobileNav";
import About from "./pages/About/About";
import Certificates from "./pages/Certificates/Certificates";
import Contact from "./pages/Contact/Contact";
import Education from "./pages/Education/Education";
import Projects from "./pages/Projects/Projects";
import Techstack from "./pages/Techstack/Techstack";
import WorkExp from "./pages/workExp/WorkExp";
import { useTheme } from "./context/ThemeContext";

function App() {
  const [theme] = useTheme();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id={theme} className="portfolio-app">
      <MobileNav />
      <Layout />
      <main className="portfolio-main">
        <About />
        <Education />
        <Techstack />
        <Projects />
        <WorkExp />
        <Certificates />
        <Contact />
      </main>
      <footer className="portfolio-footer">
        <p>Built with care by Yubraj Timilsina · © {new Date().getFullYear()}</p>
      </footer>
      {showBackToTop && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <FaArrowUp aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default App;
