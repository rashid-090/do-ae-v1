"use client";

import { motion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";

export default function TextReveal({ children, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04, // Adjust this to speed up/slow down the wave
      },
    },
  };

  const charVariants = {
    hidden: { y: "110%" },
    visible: {
      y: "0%",
      transition: {
        duration: 0.75,
        ease: [0.33, 1, 0.68, 1], // "rises" smoothly
      },
    },
  };

  // Split text into characters
  const text = typeof children === "string" ? children : "";
  const characters = text.split("");

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className={`flex flex-wrap ${className}`}
      aria-label={text} // Accessibility: ensure screen readers read the full word
    >
      {characters.map((char, index) => (
        <span
          key={index}
          className="relative overflow-hidden inline-block"
          style={{ whiteSpace: "pre" }} // Vital: preserves spaces between words
        >
          <motion.span 
            variants={charVariants} 
            className="inline-block"
          >
            {char}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}