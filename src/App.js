import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Intro from './components/Intro';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import KantorRakha from './components/KantorRakha';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="grain relative min-h-screen bg-ink-950 text-white">
      <AnimatePresence>{!introDone && <Intro onDone={() => setIntroDone(true)} />}</AnimatePresence>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <KantorRakha />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
