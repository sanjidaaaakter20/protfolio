import { useEffect, type JSX } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { About } from './pages/About';
import { Art } from './pages/Art';
import { Contact } from './pages/Contact';
import { Portfolio } from './pages/Portfolio';
import { Resume } from './pages/Resume';

/** Resets scroll and moves focus to the new page heading on navigation. */
function RouteChangeEffects(): null {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });

    const heading = document.getElementById('page-title');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
}

export default function App(): JSX.Element {
  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <RouteChangeEffects />

      <div className="shell">
        <Sidebar />

        <main className="panel" id="main-content">
          <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/art" element={<Art />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/about" replace />} />
          </Routes>
        </main>
      </div>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Sanjida Akter</p>
        <p>AI · Public Health · Data Science</p>
      </footer>
    </div>
  );
}
