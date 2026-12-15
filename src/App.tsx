import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Blog, { BlogPreview } from './components/Blog';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isBlog = hash === '#/blog' || hash.startsWith('#/blog/');

  useEffect(() => {
    if (isBlog) {
      window.scrollTo(0, 0);
    } else if (hash && !hash.startsWith('#/')) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, isBlog]);

  useEffect(() => {
    // Check for saved theme preference or default to 'light' mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 text-secondary-900 dark:text-secondary-100 transition-colors duration-300">
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>Skip to content</a>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} isBlog={isBlog} />
      <main id="main-content" tabIndex={-1}>
        {isBlog ? <Blog hash={hash} /> : (
          <>
            <Hero />
            <About />
            <Projects />
            <BlogPreview />
            <Skills />
            <Experience />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
