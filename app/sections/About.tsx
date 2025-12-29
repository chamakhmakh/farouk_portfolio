"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      },
    });

    tl.fromTo(
      leftRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" }
    ).fromTo(
      rightRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.3, ease: "power3.out" },
      "-=0.6"
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-32 px-6 md:px-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-start">
        {/* Left column  */}
        <div ref={leftRef} className="md:col-span-4">
          <h2 className="text-sm font-mono text-neutral-500 uppercase tracking-widest mb-4">
            The Narrative
          </h2>
          <div className="w-12 h-px bg-indigo-500" />
        </div>

        {/* Right column */}
        <div ref={rightRef} className="md:col-span-8 space-y-8">
          <p className="text-2xl md:text-4xl text-neutral-300 font-light leading-tight tracking-tight">
            I build at the intersection of{" "}
            <span className="text-white font-normal">logic and aesthetics</span>
            . While many see code and design as separate entities, I view them
            as a unified medium.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <p className="text-neutral-400 leading-relaxed">
              Currently pursuing a degree in Software Engineering, my academic
              foundation is built on algorithms, system architecture, and
              optimization.
            </p>

            <p className="text-neutral-400 leading-relaxed">
              My professional focus lies in the frontend ecosystem—creating
              interfaces that feel instantaneous, fluid, and immersive using
              modern frameworks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
