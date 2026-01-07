"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { BsArrowUpRight } from "react-icons/bs";
import { AnimButton } from "../..";

// --- Data Configuration ---
const servicesData = [
  {
    id: "01",
    title: "Search Engine Optimization (SEO)",
    description: `DO Studio is your results-driven social media marketing agency in Dubai, dedicated to making your brand impossible to ignore.`,
    href: "/services/branding",
    src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop", 
    color: "#E8E8E8"
  },
  {
    id: "02",
    title: "Social Media Marketing",
    description: `We help brands rank higher, convert better, and grow faster through smart, results-driven SEO. As an SEO agency in Dubai, we combine local expertise with proven strategies to deliver measurable business growth.`,
    href: "/services/motion",
    src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
    color: "#E8E8E8"
  },
  {
    id: "03",
    title: "Web Design & Development",
    description: `Build a stunning website that converts, not just looks good. Your website is more than a digital footprint-it's your brand's first impression. `,
    href: "/services/posters",
    src: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=2700&auto=format&fit=crop",
    color: "#E8E8E8"
  },
  {
    id: "04",
    title: "Branding",
    description: `Our branding services are designed to enable your business to rise to prominence with an extremely powerful, unforgettable identity speaking for itself to your target audience.`,
    href: "/services/web-design",
    src: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2664&auto=format&fit=crop",
    color: "#E8E8E8"
  }
];

// --- Sub-Component: The Floating Image Modal ---
const FloatingImage = ({ modalState, mouseX, mouseY }) => {
  const { active, index } = modalState;

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  return (
    <motion.div
      style={{ x, y }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: active ? 1 : 0, 
        opacity: active ? 1 : 0 
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="fixed top-0 left-0 w-[200px] h-[120px] md:w-[300px] md:h-[200px] rounded-xl overflow-hidden pointer-events-none z-50 hidden md:block will-change-transform"
    >
      <div 
        className="h-full w-full relative transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: `translateY(-${index * 100}%)` }}
      >
        {servicesData.map((project, i) => (
          <div key={i} className="h-full w-full flex items-center justify-center bg-[#1f1f1f] relative">
            <Image
              src={project.src}
              fill
              priority={true} 
              alt={project.title}
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px" 
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// --- Sub-Component: Individual Service Row ---
const ServiceItem = ({ item, index, setModal, isActive }) => {
  return (
    <Link href={item.href} className="block w-full group">
      <div
        onMouseEnter={() => setModal({ active: true, index: index })}
        onMouseLeave={() => setModal({ active: false, index: index })}
        className="relative flex flex-col md:flex-row items-start md:items-center justify-between py-12 border-b last:border-b-0 border-white/10 px-4 md:px-8 transition-colors duration-300 hover:opacity-100 opacity-80"
      >
        {/* Left: ID & Title */}
        <div className="flex items-start gap-6 md:gap-12 z-10 transition-transform duration-300 group-hover:translate-x-4">
          <span className="text-white/30 font-mono text-lg md:text-xl">
            {item.id}
          </span>
          
          {/* Content Wrapper */}
          <div className="flex flex-col">
            <h3 className="text-3xl md:text-4xl font-medium text-white">
              {item.title}
            </h3>

            {/* Animated Description Wrapper */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: isActive ? "auto" : 0, 
                opacity: isActive ? 1 : 0 
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-sm md:text-base text-gray-300 font-light text-wrap w-[90%] xl:w-[80%] pt-4">
                {item.description}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right: Only Arrow */}
        <div className="mt-6 md:mt-0 z-10 transition-transform duration-300 group-hover:-translate-x-4">
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
            <BsArrowUpRight className="text-xl text-white group-hover:text-black transition-colors duration-300" />
          </div>
        </div>
      </div>
    </Link>
  );
};

// --- Main Component ---
const Services = () => {
  const [modal, setModal] = useState({ active: false, index: 0 });
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    x.set(e.clientX - 200); 
    y.set(e.clientY - 150); 
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="bg-black min-h-screen py-24 md:py-32 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col gap-10 md:flex-row items-start justify-between mb-16 md:mb-24 border-b border-white/10 pb-8">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-medium text-white leading-tight">
             Our Core Services
            </h1>
            <p className="text-gray-400 max-w-md text-base md:text-lg">
              At Do Studio, we provide data-driven digital marketing services designed to grow your brand online.
            </p>
          </div>
          <div className="w-fit">
               <AnimButton text="View all Service" href="/service" />
          </div>
        </div>

        {/* List Container */}
        <div className="flex flex-col w-full">
          {servicesData.map((item, index) => (
            <ServiceItem 
              key={item.id} 
              index={index} 
              item={item} 
              // Pass isActive based on the modal state
              isActive={modal.active && modal.index === index}
              setModal={setModal} 
            />
          ))}
        </div>
      </div>

      <FloatingImage modalState={modal} mouseX={x} mouseY={y} />
    </section>
  );
};

export default Services;