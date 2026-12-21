import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import KantorRakha from './components/KantorRakha';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <Hero />
        <Projects />
        <KantorRakha />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
