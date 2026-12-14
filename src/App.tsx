import About from "./components/About";
import Contact from "./components/Contact";
import Core from "./components/Core";
import Credentials from "./components/Credentials";
import Dock from "./components/Dock";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import BackgroundScene from "./three/BackgroundScene";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
      >
        Skip to content
      </a>

      <BackgroundScene />
      <Nav />

      <main id="main" tabIndex={-1} className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Core />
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
