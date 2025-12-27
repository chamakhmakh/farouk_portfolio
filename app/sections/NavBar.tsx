"use client";

import { Icon } from "@iconify/react";

const navbarLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Expertise", href: "#expertise" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
];

const NavBar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center backdrop-blur-sm bg-neutral-950/50 border-b border-white/5">
      <a
        href="#"
        className="text-sm tracking-tight font-semibold text-white uppercase group"
      >
        <span className="inline-block group-hover:-translate-y-1 transition-transform duration-300">
          F
        </span>
        <span className="inline-block group-hover:translate-y-1 transition-transform duration-300">
          B
        </span>
        <span className="inline-block group-hover:translate-y-3 transition-transform duration-300">
          S
        </span>
      </a>

      <div className="hidden md:flex gap-8 text-xs tracking-widest font-medium text-neutral-400 uppercase">
        {navbarLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="hover:text-white transition-colors duration-300"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="md:hidden">
        <Icon
          icon="lucide:menu"
          width={24}
          height={24}
          className="text-white"
        />
      </div>
    </nav>
  );
};

export default NavBar;
