import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS, 'home');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" tabIndex={-1}>
          <Hero theme={theme} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
