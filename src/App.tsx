import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('portfolio-theme-mode');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [isLoading, setIsLoading] = useState(true);
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme-mode', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 850);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white dark:bg-[#060a17] text-slate-800 dark:text-slate-100 selection:bg-violet-600 selection:text-white">
        <LoadingScreen visible={isLoading} />
        <AnimatedBackground />

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience onViewCertificate={(id) => setSelectedCertId(id)} />
          <Certifications
            externalSelectedCertId={selectedCertId}
            onClearExternalCert={() => setSelectedCertId(null)}
          />
          <Resume />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
