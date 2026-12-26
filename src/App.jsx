import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import About from "./components/About";
// Projects temporarily hidden — restore imports and routes below to re-enable
// import Projects from "./components/Projects";
// import ProjectDetail from "./components/ProjectDetail";
import Publications from "./components/Publications";
import Footer from "./components/Footer";

export default function App() {
  const { pathname } = useLocation();

  // Start each page at the top instead of keeping the previous scroll position.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <main>
        <Routes>
          <Route path="/" element={<About />} />
          {/* <Route path="/projects" element={<Projects />} /> */}
          {/* <Route path="/projects/:slug" element={<ProjectDetail />} /> */}
          <Route path="/publications" element={<Publications />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
