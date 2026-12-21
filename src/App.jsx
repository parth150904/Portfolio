import React from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { useActiveSection } from './hooks/useActiveSection';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { HowIBuild } from './sections/HowIBuild';
import { Projects } from './sections/Projects';
import { Stack } from './sections/Stack';

const SECTION_IDS = ['hero', 'about', 'work', 'stack', 'how-i-build', 'contact'];

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <HowIBuild />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
