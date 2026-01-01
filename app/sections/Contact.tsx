"use client";

import { Icon } from "@iconify/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const toastRef = useRef<HTMLDivElement | null>(null);

  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const triggerToast = () => {
    setShowToast(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value }); // Update the form state
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");

      setForm({ name: "", email: "", message: "" });
      triggerToast();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!showToast || !toastRef.current) return;

    const tl = gsap.timeline();

    tl.fromTo(
      toastRef.current,
      { autoAlpha: 0, y: 30, scale: 0.95 },
      { autoAlpha: 1, y: 0, scale: 1, ease: "power3.out" }
    ).to(toastRef.current, {
      autoAlpha: 0,
      y: 20,
      scale: 0.95,
      duration: 0.4,
      ease: "power3.in",
      delay: 3,
      onComplete: () => setShowToast(false),
    });

    return () => {
      tl.kill();
    };
  }, [showToast]);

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
                  <Link
                    href="https://github.com/chamakhmakh"
                    className="text-neutral-400 hover:text-indigo-400 transition-colors"
                  >
                    <Icon icon="lucide:github" width={24} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/farouk-ben-said-480910306/"
                    className="text-neutral-400 hover:text-indigo-400 transition-colors"
                  >
                    <Icon icon="lucide:linkedin" width={24} />
                  </Link>
                  <Link
                    href="https://www.instagram.com/farouk_studio"
                    className="text-neutral-400 hover:text-indigo-400 transition-colors"
                  >
                    <Icon icon="lucide:instagram" width={24} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="contact-fade">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    required
                    onChange={handleChange}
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
                    name="email"
                    value={form.email}
                    required
                    onChange={handleChange}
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
                  required
                  onChange={handleChange}
                  name="message"
                  value={form.message}
                  className="w-full bg-neutral-900/30 border border-white/10 hover:border-white/20 focus:border-indigo-500/50 focus:bg-neutral-900/50 focus:ring-1 focus:ring-indigo-500/50 rounded-sm px-4 py-3 text-sm text-white placeholder-neutral-700 transition-all outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className={`group flex items-center gap-2 bg-white text-neutral-950 px-8 py-3 rounded-sm font-medium text-sm hover:bg-neutral-200 transition-colors duration-300
                    ${
                      loading
                        ? "ng-neutral-400 cursor-not-allowed"
                        : "bg-white hover:bg-neutral-200 text-neutral-950"
                    }`}
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Icon
                    icon="lucide:send"
                    width={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  />
                </button>
              </div>
            </form>

            {showToast && (
              <div
                ref={toastRef}
                className="fixed -bottom-24 -right-1 md:-bottom-20 md:-right-28 z-50 pointer-events-none"
              >
                <div className="backdrop-blur-xl bg-black/70 border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
                  <p className="text-sm text-white/90">
                    Message sent successfully. I&apos;ll get back to you soon.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
