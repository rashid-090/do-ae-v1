"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

// 1. Word Component: Handles the "Filling" of a single word
const Word = ({ children, progress, range }) => {
  // Map the global scroll progress to the specific range for this word.
  // result is a value between 0% and 100%
  const width = useTransform(progress, range, ["0%", "100%"]);

  return (
    <span className="relative mr-3 mt-3 inline-block font-light">
      {/* 1. Background Layer: The dark grey text (always visible) */}
      <span className="text-[#363636] select-none">{children}</span>

      {/* 2. Fill Layer: The white text that sits on top */}
      {/* We animate the WIDTH of this layer to reveal the text character by character */}
      <motion.span
        style={{ width }} // Driven by scroll
        className="absolute top-0 left-0 overflow-hidden select-none text-white whitespace-nowrap"
      >
        {children}
      </motion.span>
    </span>
  );
};

const About = () => {
  const container = useRef(null);
  const text = "Do Studio is more than just a digital marketing agency in Dubai. We're a team of strategists, creatives, analysts, and developers passionate about turning ideas into results.";
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    // Height determines the speed. Taller = Slower fill.
    <div ref={container} className="h-[150vh] xl:h-[300vh] relative bg-black">
      <div className="sticky top-0 h-[80vh] xl:h-screen flex items-center justify-center">
        <p className="text-2xl xl:text-5xl leading-tight flex flex-wrap max-w-5xl px-10 font-medium">
          {words.map((word, i) => {
            const step = 1 / words.length;
            const start = i * step;
            const end = start + step;

            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
};

export default About;