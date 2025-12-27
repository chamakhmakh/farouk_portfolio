"use client";

import { useEffect } from "react";

const Cursor = () => {
  useEffect(() => {
    const cursorDot = document.getElementById("cursor-dot");
    const cursorOutline = document.getElementById("cursor-outline");

    if (!cursorDot || !cursorOutline) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      // Dot follow instantly
      cursorDot.style.left = `${x}px`;
      cursorDot.style.top = `${y}px`;

      // Outline follow with delay
      cursorOutline.animate(
        {
          left: `${x}px`,
          top: `${y}px`,
        },
        {
          duration: 300,
          fill: "forwards",
        }
      );
    };

    window.addEventListener("mousemove", handleMouseMove);

    const interactives = document.querySelectorAll<HTMLElement>(
      "a, button, .cursor-pointer"
    );

    interactives.forEach((el) => {
      el.addEventListener("mousemove", () => {
        cursorOutline.style.width = "60px";
        cursorOutline.style.height = "60px";
        cursorOutline.style.borderColor = "rgba(255, 255, 255, 0.5)";
        cursorOutline.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
      });

      el.addEventListener("mouseleave", () => {
        cursorOutline.style.width = "40px";
        cursorOutline.style.height = "40px";
        cursorOutline.style.borderColor = "rgba(255, 255, 255, 0.2)";
        cursorOutline.style.backgroundColor = "transparent";
      });
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" />
      <div id="cursor-outline" />
    </>
  );
};

export default Cursor;
