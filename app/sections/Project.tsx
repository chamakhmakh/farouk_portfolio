"use client";

import { Icon } from "@iconify/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Block Forge",
    type: "Frontend Experience",
    link: "https://block-forge.netlify.app/",
    description:
      "A high-impact cinematic landing experience built with GSAP-driven motion, sharp typography, and modular React architecture.",
    tags: ["React", "GSAP", "TailwindCSS", "Vite"],
    badgeColor: "text-indigo-300",
    hoverColor: "group-hover:text-indigo-300",
    gradient:
      "bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.12),rgba(0,0,0,0)_70%)]",
    graphic: (
      <div className="w-24 h-24 rounded-full border border-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
        <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/30 backdrop-blur-sm" />
      </div>
    ),
  },

  {
    title: "Zentry",
    type: "Creative Interface",
    link: "https://try-zentry.netlify.app/",
    description:
      "A motion-first web interface emphasizing rhythm, spacing, and controlled animation timing using GSAP.",
    tags: ["React", "GSAP", "TailwindCSS", "Vite"],
    badgeColor: "text-violet-300",
    hoverColor: "group-hover:text-violet-300",
    gradient:
      "bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.12),rgba(0,0,0,0)_70%)]",
    graphic: (
      <div className="w-28 h-20 border border-violet-500/20 rounded p-3 flex flex-col gap-2 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
        <div className="w-full h-1 bg-violet-500/30 rounded-full" />
        <div className="w-2/3 h-1 bg-violet-500/20 rounded-full" />
      </div>
    ),
  },

  {
    title: "Suberbia",
    type: "3D Web Experience",
    link: "https://suberbia.netlify.app/",
    description:
      "A Three.js-powered immersive website integrating Prismic CMS and Slice Machine for scalable, animated content delivery.",
    tags: ["Three.js", "GSAP", "Prismic", "Slice Machine", "Vite"],
    badgeColor: "text-emerald-300",
    hoverColor: "group-hover:text-emerald-300",
    gradient:
      "bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.12),rgba(0,0,0,0)_70%)]",
    graphic: (
      <div className="w-16 h-24 border border-emerald-500/20 rounded flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 backdrop-blur-sm bg-emerald-500/5">
        <div className="w-1 h-12 bg-emerald-500/40 rounded-full" />
      </div>
    ),
  },

  {
    title: "Jarves AI",
    type: "AI Interface",
    link: "https://jarvesai.netlify.app/",
    description:
      "A sleek AI-inspired interface built with Next.js, combining motion design and responsive layout for a futuristic feel.",
    tags: ["Next.js", "GSAP", "TailwindCSS"],
    badgeColor: "text-pink-300",
    hoverColor: "group-hover:text-pink-300",
    gradient:
      "bg-[radial-gradient(circle_at_50%_0%,rgba(236,72,153,0.12),rgba(0,0,0,0)_70%)]",
    graphic: (
      <div className="flex gap-2 group-hover:gap-4 transition-all duration-500">
        <div className="w-8 h-16 bg-pink-500/10 border border-pink-500/20 rounded-sm" />
        <div className="w-8 h-16 bg-pink-500/10 border border-pink-500/20 rounded-sm translate-y-4" />
      </div>
    ),
  },

  {
    title: "Entre-09",
    type: "Experimental Portfolio",
    link: "https://entre-09.netlify.app/",
    description:
      "A TypeScript-driven Next.js experience blending GSAP timelines with Three.js for spatial interaction.",
    tags: ["Next.js", "TypeScript", "GSAP", "Three.js", "TailwindCSS"],
    badgeColor: "text-amber-300",
    hoverColor: "group-hover:text-amber-300",
    gradient:
      "bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.12),rgba(0,0,0,0)_70%)]",
    graphic: (
      <div className="w-16 h-16 border border-amber-500/20 rounded-full flex items-center justify-center group-hover:scale-90 transition-transform duration-500">
        <div className="w-24 h-1 border-t border-amber-500/40 absolute rotate-45" />
        <div className="w-24 h-1 border-t border-amber-500/40 absolute -rotate-45" />
      </div>
    ),
  },

  {
    title: "Adidas 3D",
    type: "3D Product Showcase",
    link: "https://adidas3d.netlify.app/",
    description:
      "A high-fidelity 3D product showcase using Three.js and GSAP to create smooth camera motion and immersive interaction.",
    tags: ["Next.js", "Three.js", "GSAP", "TailwindCSS"],
    badgeColor: "text-indigo-300",
    hoverColor: "group-hover:text-indigo-300",
    gradient:
      "bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.12),rgba(0,0,0,0)_70%)]",
    graphic: (
      <div className="w-32 h-20 border-l border-b border-indigo-500/20 p-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500">
        <div className="text-[10px] font-mono text-indigo-500/50">
          scene.render()
        </div>
        <div className="text-[10px] font-mono text-indigo-500/50 mt-1">
          animate()
        </div>
      </div>
    ),
  },
];

const Project = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelector(".project-header"),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      }
    );

    gsap.fromTo(
      cardsRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="work" className="py-32 px-6 md:px-24">
      <div className="project-header flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter text-white mb-4">
            Selected Works
          </h2>
          <p className="text-neutral-400 max-w-lg">
            A collection of products, tools, and interfaces engineered for the
            modern web.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <article
            key={project.title}
            ref={(el) => {
              if (el) cardsRef.current[index] = el as HTMLElement;
            }}
            className="group relative border border-white/5 bg-black hover:bg-black/80 rounded-sm overflow-hidden transition-colors duration-300 "
          >
            <div
              className={`aspect-video relative flex items-center justify-center border-b border-white/5 ${project.gradient}`}
            >
              {project.graphic}
              <div
                className={`absolute top-4 right-4 bg-neutral-950/80 backdrop-blur-md border border-white/10 px-2 py-1 rounded text-[10px] font-mono uppercase tracking-widest ${project.badgeColor}`}
              >
                {project.type}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3
                  className={`text-xl font-medium text-white ${project.hoverColor} transition-colors`}
                >
                  {project.title}
                </h3>
                <Icon
                  icon="lucide:arrow-up-right"
                  width={18}
                  className="text-neutral-600 group-hover:text-white transition-colors"
                />
              </div>

              <p className="text-sm text-neutral-400 mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono text-neutral-500 border border-white/5 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              target="_blank"
              className="absolute inset-0 z-10"
            />
          </article>
        ))}
      </div>
    </section>
  );
};

export default Project;
