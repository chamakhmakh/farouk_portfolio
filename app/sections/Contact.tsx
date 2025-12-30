"use client";

import { Icon } from "@iconify/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const elements = sectionRef.current.querySelectorAll(".contact-fade");
    gsap.set(elements, { y: 50, opacity: 0 });

    const animation = gsap.to(elements, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
      },
    });

    return () => {
      animation.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-32 px-6 md:px-24 bg-neutral-950/70"
    >
      <div className="max-w-7xl mx-auto">
        <p className="contact-fade text-indigo-500 font-mono text-xs md:text-sm tracking-widest uppercase mb-6">
          Get In Touch
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div className="contact-fade">
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-white mb-8">
              Let&apos;s build the
              <br />
              <span className="text-neutral-600 hover:text-white transition-colors duration-500 cursor-pointer">
                unimaginable.
              </span>
            </h2>

            <div className="flex flex-col gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-2">
                  Contact
                </h4>
                <p className="block text-lg text-neutral-300 hover:text-white transition-colors">
                  bensaidf232@gmail.com
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-2">
                  Socials
                </h4>
                <div className="flex gap-8">
                  <a className="text-neutral-400 hover:text-indigo-400 transition-colors">
                    <Icon icon="lucide:github" width={24} />
                  </a>
                  <a className="text-neutral-400 hover:text-indigo-400 transition-colors">
                    <Icon icon="lucide:linkedin" width={24} />
                  </a>
                  <a className="text-neutral-400 hover:text-indigo-400 transition-colors">
                    <Icon icon="lucide:instagram" width={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="contact-fade">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-indigo-500/50 focus:bg-neutral-900/50 focus:ring-1 focus:ring-indigo-500/50 rounded-sm px-4 py-3 text-sm text-white placeholder-neutral-700 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-indigo-500/50 focus:bg-neutral-900/50 focus:ring-1 focus:ring-indigo-500/50 rounded-sm px-4 py-3 text-sm text-white placeholder-neutral-700 transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                  Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project needs..."
                  className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-indigo-500/50 focus:bg-neutral-900/50 focus:ring-1 focus:ring-indigo-500/50 rounded-sm px-4 py-3 text-sm text-white placeholder-neutral-700 transition-all outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button className="group flex items-center gap-2 bg-white text-neutral-950 px-8 py-3 rounded-sm font-medium text-sm hover:bg-neutral-200 transition-colors duration-300">
                  Send Message
                  <Icon
                    icon="lucide:send"
                    width={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
