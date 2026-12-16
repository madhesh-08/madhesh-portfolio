import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import InternshipExperience from './components/InternshipExperience';
import Certifications from './components/Certifications';
import Workshops from './components/Workshops';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-navy-mesh bg-grid-pattern relative min-h-screen text-slate-100">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <InternshipExperience />
        <Certifications />
        <Workshops />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
