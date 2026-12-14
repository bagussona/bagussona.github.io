import React from "react";
import { BrowserRouter as Router, Link, Route, Routes, Navigate} from 'react-router-dom';
import { MdLightMode, MdDarkMode, MdArticle, MdHome } from "react-icons/md";
import { GoBriefcase, GoMarkGithub } from "react-icons/go";
import { BsFillRssFill } from "react-icons/bs";
import { FaTerminal } from "react-icons/fa";
import Home from './pages/Home';
import Projects from './pages/Projects';
import Repo from './pages/Repo';
import MyCV from './pages/MyCV';
import { Promotion, Footer } from "./components/AllExportedComponent";
import CommandPalette from "./components/CommandPalette";
import { PROFILE, getSiteHost } from "./data/siteData";

function getInitialTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function App() {
  const [theme, setTheme] = React.useState(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const siteHost = getSiteHost();

  React.useEffect(() => {
    Promotion();
    document.title = siteHost;
  }, [siteHost]);

  React.useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <Router>

      <div className="flex Navbar">

        <nav className="flex w-full mx-auto px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800 border-b border-slate-200 dark:border-gray-700 shadow-sm dark:shadow-lg transition-colors duration-200">
            <div className="flex w-full flex-row items-center justify-between h-16">

              <div className="flex order-1 items-center">
                  <p translate="no" className="pointer-events-none text-slate-800 dark:text-gray-300 px-3 py-2 text-sm font-medium">{siteHost}</p>
              </div>
              
              <div className="flex flex-row order-3 items-center justify-between">
                <div className="z-20 md:top-0 md:relative bg-white dark:bg-gray-800 shadow-[0_0_30px_-15px_rgba(0,0,0,0.25)] dark:shadow-[0_0_30px_-15px_rgba(0,0,0,1)] md:shadow-none flex items-baseline text-center justify-end px-4 sm:px-6 lg:px-8 fixed inset-x-0 bottom-0 transition-colors duration-200">
                  <Link to="/" className="w-full h-16 md:w-24 md:h-8 flex flex-col items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white px-3 py-2 rounded-md">
                    <span className="md:hidden text-lg font-bold mb-1"><MdHome/></span>
                      <span className="text-sm font-medium mt-1">BERANDA</span>
                  </Link>
                  <Link to="/cv" className="w-full h-16 md:w-24 md:h-8 flex flex-col items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white px-3 py-2 rounded-md">
                    <span className="md:hidden text-sm font-bold mb-1"><BsFillRssFill/></span>
                        <span className="text-sm font-medium mt-1">CV</span>
                  </Link>
                  <Link to="/projects" className="w-full h-16 md:w-24 md:h-8 flex flex-col items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white px-3 py-2 rounded-md">
                    <span className="md:hidden text-lg font-bold mb-1"><GoBriefcase/></span>
                        <span className="text-sm font-medium mt-1">PROYEK</span>
                  </Link>
                  <Link to="/repos" className="w-full h-16 md:w-24 md:h-8 flex flex-col items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white px-3 py-2 rounded-md">
                    <span className="md:hidden text-lg font-bold mb-1"><GoMarkGithub/></span>
                        <span className="text-sm font-medium mt-1">REPO</span>
                  </Link>
                  <a href={PROFILE.blogUrl} className="w-full h-16 md:w-24 md:h-8 flex flex-col items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white px-3 py-2 rounded-md">
                    <span className="md:hidden text-lg font-bold mb-1"><MdArticle/></span>
                        <span className="text-sm font-medium mt-1">BLOG </span>
                  </a>
                </div>

                <div className="flex order-2 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPaletteOpen(true)}
                    aria-label="Buka Interactive Terminal (Ctrl+K)"
                    title="Terminal / Command Palette (Ctrl + K)"
                    className="flex items-center gap-1.5 px-2.5 py-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    <FaTerminal className="text-sm text-orange-500" />
                    <span className="hidden sm:inline text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-gray-700 text-slate-700 dark:text-gray-200">
                      Ctrl+K
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
                    className="justify-center p-3 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-orange-500 transition-colors duration-200"
                  >
                    <span className="text-lg font-bold">
                      {theme === "dark" ? <MdLightMode /> : <MdDarkMode />}
                    </span>
                  </button>
                </div>

              </div>
            
          </div>
        </nav>

      </div>
      <div className="flex flex-col">
        <div className="overflow-y-hidden font-['nunito'] px-6 lg:px-8 pb-28 print:p-0">
          <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="projects" element={<Projects/>}></Route>
            <Route path="repos" element={<Repo/>}></Route>
            <Route path="cv" element={<MyCV />}></Route>
            <Route path="*" element={<Navigate to="/" />}></Route>
          </Routes>
        </div>
        <div className="hidden md:flex print:hidden flex-col justify-center items-center h-16 text-center mt-6 pt-6 px-4 sm:px-6 lg:px-8 mb-8 border-t border-slate-200 dark:border-slate-700">
            <Footer/>
        </div>
      </div>
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        siteHost={siteHost}
      />
    </Router>
  );
}

export default App;
