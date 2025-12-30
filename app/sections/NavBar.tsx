"use client";

import { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import gsap from "gsap";

const navbarLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Expertise", href: "#expertise" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLAnchorElement[]>([]);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuRef.current) return;

    if (open) {
      gsap.set(menuRef.current, { display: "flex" });

      gsap.fromTo(
        menuRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );

      gsap.fromTo(
        linksRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
          delay: 0.1,
        }
      );
    } else {
      gsap.to(menuRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(menuRef.current, { display: "none" });
        },
      });
    }

    if (!navRef.current) return;

    gsap.fromTo(
      navRef.current,
      {
        y: -40,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
      }
    );
  }, [open]);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center backdrop-blur-sm bg-neutral-950/50 border-b border-white/5"
      >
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

        {/* Desktop */}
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

        {/* Mobile button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Icon icon="lucide:menu" width={24} height={24} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-100 hidden flex-col justify-center items-center bg-neutral-950"
      >
        <button
          className="absolute top-6 right-6 text-white"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <Icon icon="lucide:x" width={28} height={28} />
        </button>

        <div className="flex flex-col gap-8 text-3xl font-medium tracking-widest uppercase text-neutral-400">
          {navbarLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              ref={(el) => {
                if (el) linksRef.current[i] = el;
              }}
              onClick={() => setOpen(false)}
              className="hover:text-white transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default NavBar;
