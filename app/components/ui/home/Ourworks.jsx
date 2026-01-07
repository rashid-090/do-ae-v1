"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
import { MdArrowForward } from "react-icons/md";
import TextReveal from "./animations/TextReveal";
import FadeAnim from "./animations/FadeAnim";

// Data
const caseStudies = [
  {
    id: "01",
    title: "Branding",
    description: "Building identity systems.",
    image: "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg",
  },
  {
    id: "02",
    title: "Creatives",
    description: "Visual storytelling.",
    image: "https://images.pexels.com/photos/9783812/pexels-photo-9783812.jpeg",
  },
  {
    id: "03",
    title: "Web Design",
    description: "Digital experiences.",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
  },
  {
    id: "04",
    title: "Package Design",
    description: "Tactile brand interactions.",
    image: "https://images.pexels.com/photos/9594420/pexels-photo-9594420.jpeg",
  },
  {
    id: "05",
    title: "Print Design",
    description: "Traditional media mastery.",
    image: "https://images.pexels.com/photos/590037/pexels-photo-590037.jpeg",
  },
  {
    id: "06",
    title: "Production",
    description: "High-end execution.",
    image: "https://images.pexels.com/photos/2566581/pexels-photo-2566581.jpeg",
  },
];

export default function CaseStudies() {
  const targetRef = useRef(null);
  const containerRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);

  // 1. DYNAMIC WIDTH CALCULATION
  // We need to know exactly how wide the content is minus the screen width
  useEffect(() => {
    const updateScrollRange = () => {
      if (containerRef.current) {
        const scrollWidth = containerRef.current.scrollWidth;
        const clientWidth = window.innerWidth;
        // The distance to scroll is total width - screen width
        setScrollRange(scrollWidth - clientWidth);
      }
    };

    // Calculate initially
    updateScrollRange();

    // Recalculate on resize
    window.addEventListener("resize", updateScrollRange);
    return () => window.removeEventListener("resize", updateScrollRange);
  }, []);

  // 2. SCROLL PROGRESS SETUP
  const { scrollYProgress } = useScroll({
    target: targetRef,
    // CRITICAL: This offset ensures the animation starts when the
    // top of the section hits the top of the viewport, and ends
    // when the bottom hits the bottom.
    offset: ["start start", "end end"],
  });

  // 3. TRANSFORM MAPPING
  // Map vertical scroll (0 to 1) to horizontal pixels (0 to -scrollRange)
  const x = useTransform(scrollYProgress, [0, 1], ["0px", `-${scrollRange}px`]);

  return (
    <>
      {/* The 'track' is 400vh tall. This creates the scroll space. 
         As you scroll down this invisible 400vh, the sticky container stays pinned.
      */}
      <section ref={targetRef} className="relative h-[400vh] bg-white">
        {/* Sticky Container */}
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          {/* Moving Horizontal Div */}
          <motion.div
            ref={containerRef}
            style={{ x }}
            className="flex gap-10 pl-10 md:pl-20 pr-10 md:pr-20 items-center"
          >
            {/* Header / Intro Card */}
            <div className="flex h-[50vh] md:h-[60vh] w-[80vw] md:w-[25vw] flex-col justify-between py-4 shrink-0">
              <div>
                <TextReveal className="text-4xl font-medium text-black mb-5 leading-tight">
                  Our Works
                </TextReveal>
                <FadeAnim className="text-neutral-600 text-lg max-w-xs">
                  We provide businesses with an expert team that guides them
                  through establishing online marketing strategy.
                </FadeAnim>
              </div>
              <div className="flex items-center gap-4 text-black">
                <span className="text-sm uppercase tracking-widest">
                  Scroll to explore
                </span>
                <MdArrowForward className="animate-pulse" />
              </div>
            </div>

            {/* Render Cards */}
            {caseStudies.map((study) => (
              <Card key={study.id} study={study} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

const Card = ({ study }) => {
  return (
    <div className="group relative h-[50vh] md:h-[60vh] w-[80vw] md:w-[25vw] shrink-0 overflow-hidden bg-neutral-900 cursor-pointer shadow-2xs hover:shadow-2xl duration-200">
      {/* Background Image */}
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
        <Image
          src={study.image}
          alt={study.title}
          fill
          className="object-cover opacity-60 transition-opacity duration-500 group-hover:opacity-80"
          sizes="(max-width: 768px) 100vw, 35vw"
        />
      </div>

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-8 z-20">
        <div className="flex justify-between items-start">
          <span className="text-6xl font-bold text-white/20 transition-colors duration-500 group-hover:text-white/40">
            {study.id}
          </span>
          <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <MdArrowForward className="text-white -rotate-45" />
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-medium text-white mb-2 translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
            {study.title}
          </h3>
          <p className="text-neutral-300 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
            {study.description}
          </p>
        </div>
      </div>

      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
    </div>
  );
};
