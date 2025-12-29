import About from "./sections/About";
import Hero from "./sections/Hero";
import NavBar from "./sections/NavBar";
import Project from "./sections/Project";
import Skills from "./sections/Skills";

const page = () => {
  return (
    <main>
      <div className="ambient-glow top-0 left-0" />
      <div className="ambient-glow-2 bottom-0 right-0" />

      <div className="fixed inset-0 grid-bg pointer-events-none z-[-2]" />

      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Project />
    </main>
  );
};

export default page;
