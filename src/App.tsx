import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-[#fafafc] text-slate-800 font-sans overflow-x-hidden selection:bg-brand-blue selection:text-white">
      {/* Dynamic Network Canvas Background */}
      <ParticlesBackground />

      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Page Layout Wrapper */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>

      {/* Footer Navigation */}
      <Footer />
    </div>
  );
}

export default App;
