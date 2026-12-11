import About from "./components/About";
import Contact from "./components/Contact";
import Dock from "./components/Dock";
import Credentials from "./components/Credentials";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import SwarmCursor from "./components/SwarmCursor";
import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
      >
        Skip to content
      </a>

      <SwarmCursor />
      <Nav />

      <main id="main" tabIndex={-1} className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>

      <Footer />
      <Dock />
    </>
  );
}
