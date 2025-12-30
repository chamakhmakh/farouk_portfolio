import ReactLenis from "lenis/react";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import NavBar from "./sections/NavBar";
import Project from "./sections/Project";
import Skills from "./sections/Skills";

const page = () => {
  return (
    <ReactLenis root>
      <div className="ambient-glow top-0 left-0" />
      <div className="ambient-glow-2 bottom-0 right-0" />

      <div className="fixed inset-0 grid-bg pointer-events-none z-[-2]" />

      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Project />
      <Contact />

      <footer className="py-8 px-6 bg-black md:px-24 flex justify-between items-center text-xs text-neutral-600 font-mono border-t border-white/20">
        <span>&copy; {new Date().getFullYear()}</span>
        <span>Designed and coded by Farouk Bensaid</span>
      </footer>
    </ReactLenis>
  );
};

export default page;
