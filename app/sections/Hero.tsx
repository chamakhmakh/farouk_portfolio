"use client";

import { Icon } from "@iconify/react";
import gsap from "gsap";
import { useEffect, useRef } from "react";

const Hero = () => {
  const subRef = useRef<HTMLDivElement>(null);
  const headlineRefs = useRef<HTMLDivElement[]>([]);
  const paragraphRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (subRef.current)
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.1 }
      );

    headlineRefs.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          delay: 0.2 + i * 0.2,
          ease: "power4.out",
        }
      );
    });

    if (paragraphRef.current)
      gsap.fromTo(
        paragraphRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 1 }
      );

    if (scrollRef.current)
      gsap.fromTo(
        scrollRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 1.2, repeat: -1, yoyo: true }
      );
  }, []);

  return (
    <header className="relative min-h-screen flex flex-col justify-center px-6 md:px-24 pt-20">
      <div className="max-w-5xl z-10">
        <div
          ref={subRef}
          className="text-indigo-400 font-mono text-xs md:text-sm tracking-widest mb-6 uppercase"
        >
          Engineering & Interface Design
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-9xl font-semibold tracking-tighter text-white leading-[1.05] mb-8">
          {["Crafting", "Digital", "Reality"].map((word, index) => (
            <div
              key={index}
              className="overflow-hidden inline-block mr-[0.25em]"
              ref={(el) => {
                if (el && headlineRefs.current) {
                  headlineRefs.current[index] = el;
                }
              }}
            >
              <span
                className={
                  index === 2
                    ? "text-transparent bg-clip-text bg-linear-to-r from-neutral-200 to-neutral-600"
                    : ""
                }
              >
                {word}
              </span>
            </div>
          ))}
        </h1>

        <div
          ref={paragraphRef}
          className="max-w-xl text-lg md:text-xl text-neutral-400 leading-relaxed font-light"
        >
          Frontend developer and software engineering student specializing in
          high-performance web applications and cinematic interaction design.
        </div>

        <div
          ref={scrollRef}
          className="absolute bottom-12 left-6 md:left-24 flex items-center gap-4 text-xs font-mono text-neutral-500 uppercase tracking-widest"
        >
          <span className="animate-bounce">
            <Icon
              icon="material-symbols-light:keyboard-double-arrow-down"
              width="16"
              height="16"
            />
          </span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </header>
  );
};

export default Hero;
