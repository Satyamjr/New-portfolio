import { useCallback, useEffect, useState } from 'react';
import Header from './Components/Header/Header';
import CustomCursor from './Components/Cursor/CustomCursor';
import { Outlet, useLocation } from 'react-router-dom';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

function Layout() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    const initialDark = saved
      ? saved === 'dark'
      : (window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
    document.documentElement.classList.toggle('dark', initialDark);
    return initialDark;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const scrollToSection = useCallback((sectionId, behavior = 'smooth') => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    setActiveSection(sectionId);
    target.scrollIntoView({ behavior, block: 'start' });
    const nextUrl = sectionId === 'home' ? '/' : `#${sectionId}`;
    if (window.location.hash !== (sectionId === 'home' ? '' : `#${sectionId}`)) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, []);

  useEffect(() => {
    const hashId = location.hash.replace('#', '');
    const pathId = location.pathname.replace('/', '').toLowerCase();
    const initialId = SECTION_IDS.includes(hashId)
      ? hashId
      : SECTION_IDS.includes(pathId)
        ? pathId
        : '';

    if (initialId && initialId !== 'home') {
      requestAnimationFrame(() => scrollToSection(initialId, 'smooth'));
    }
  }, [location.hash, location.pathname, scrollToSection]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Header activeSection={activeSection} onNavigate={scrollToSection} />
      <div className="sm:ml-16 min-h-screen transition-colors bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4 sm:px-8">
        <div className="sticky top-0 z-30 flex justify-end py-4 pointer-events-none">
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="pointer-events-auto px-4 py-2 text-sm rounded-md bg-gray-200/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-sm hover:bg-orange-700 hover:text-white dark:hover:bg-orange-600 transition cursor-pointer"
          >
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
