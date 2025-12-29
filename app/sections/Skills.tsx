"use client";

import { Icon } from "@iconify/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { icon: "lucide:box", title: "React / Next.js", label: "CORE ARCHITECTURE" },
  { icon: "lucide:layers", title: "TypeScript", label: "TYPE SAFETY" },
  { icon: "lucide:wind", title: "Tailwind CSS", label: "DESIGN SYSTEM" },
  { icon: "lucide:move", title: "Framer Motion", label: "INTERACTION" },
  { icon: "lucide:database", title: "PostgreSQL", label: "DATA" },
  { icon: "lucide:git-branch", title: "Git & CI/CD", label: "DEVOPS" },
  { icon: "lucide:figma", title: "Figma", label: "PROTOTYPING" },
  { icon: "lucide:terminal", title: "Node.js", label: "BACKEND" },
];

const Skills = () => {
  useEffect(() => {
    gsap.from(".skills-title", {
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: "#skills",
        start: "top 70%",
      },
    });

    gsap.utils.toArray<HTMLElement>(".skill-card").forEach((card, i) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        filter: "blur(6px)",
        duration: 1,
        ease: "power3.out",
        delay: i * 0.08,
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
        },
      });
    });
  }, []);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-neutral-950 py-32 px-6 md:px-24"
    >
      <div className="absolute inset-0 bg-neutral-900/10" />

      <div className="relative max-w7xl mx-auto">
        <div className="skills-title mb-24">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white mb-6">
            Technical Arsenal
          </h2>
          <p className="text-neutral-400 max-w-lg">
            A curated suite of technologies optimized for performance and
            scalability.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-card group relative overflow-hidden rounded-sm border border-white/5 bg-neutral-900/30 p-6 transition-all duration-500 hover:border-indigo-500/30"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br from-indigo-500/5 to-transparent" />

            <Icon
              icon={skill.icon}
              width={32}
              className="mb-4 text-neutral-400 transition-colors group-hover:text-indigo-400"
            />

            <h3 className="tetx-lg font-medium text-white mb-1">
              {skill.title}
            </h3>

            <p className="text-xs font-mono uppercase tracking-widest text-neutral-500">
              {skill.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
