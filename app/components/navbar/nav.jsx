"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaChartLine,
  FaBrain,
  FaStethoscope,
  FaMicrochip,
} from "react-icons/fa6";
import { HiOutlinePlusSm } from "react-icons/hi";
import { MdDesignServices } from "react-icons/md";
import { BsArrowUpRight, BsArrowRight, BsArrowLeft } from "react-icons/bs";
// Ensure these imports exist in your project
import { AnimButton } from ".."; 
import Image from "next/image";
import { DoLogo } from "../../../public"; 

// --- Custom Animated Icons ---

const HamburgerIcon = () => {
  return (
    <motion.svg
      width="38"
      height="38"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-white cursor-pointer"
      whileHover="hover"
      initial="initial"
    >
      <motion.path
        d="M4 8H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        variants={{
          initial: { d: "M4 8H20" },
          hover: { d: "M4 7H20" },
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.path
        d="M4 16H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        variants={{
          initial: { d: "M4 16H20" },
          hover: { d: "M4 17H20" },
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.svg>
  );
};

const CloseIcon = () => {
  return (
    <motion.div
      whileHover={{ rotate: 90 }}
      whileTap={{ scale: 0.9 }}
      className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center backdrop-blur-md text-white cursor-pointer hover:bg-white/20 transition-colors"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 6L6 18M6 6L18 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
};

// --- Reusable "Start Project" Button Component ---
const StartProjectButton = ({ onClick, className = "" }) => (
  <Link href="/contact" onClick={onClick}>
    <AnimButton />
  </Link>
);

// --- Data Configuration ---

// You might want to rename this to 'worksData' later if the content changes
const submenuData = [
  {
    title: "branding",
    icon: <MdDesignServices className="text-lg" />,
    href: "/our-works/branding",
  },
  {
    title: "motion creatives",
    icon: <FaCode className="text-lg" />,
    href: "/our-works/motion",
  },
  {
    title: "creative posters",
    icon: <FaChartLine className="text-lg" />,
    href: "/our-works/posters",
  },
  {
    title: "web design",
    icon: <FaBrain className="text-lg" />,
    href: "/our-works/web-design",
  },
  {
    title: "package design",
    icon: <FaStethoscope className="text-lg" />,
    href: "/our-works/package-design",
  },
  {
    title: "print design",
    icon: <FaMicrochip className="text-lg" />,
    href: "/our-works/print",
  },
  {
    title: "production",
    icon: <FaMicrochip className="text-lg" />,
    href: "/our-works/production",
  },
];

// --- UPDATED NAV LINKS ---
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" }, 
  // Moved hasSubmenu to "Our Works"
  { label: "Our Works", href: "/our-works", hasSubmenu: true },
  { label: "Blog", href: "/blog" },
];

const Header = () => {
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // States for scroll logic
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Mobile Menu State
  const [viewStack, setViewStack] = useState(["main"]);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // 1. Determine Background Style
      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // 2. Determine Visibility
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling DOWN -> Hide
        setIsVisible(false);
      } else {
        // Scrolling UP -> Show
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerVisible = isVisible || mobileMenuOpen;

  // --- Animation Variants ---

  const drawerVariants = {
    hidden: { x: "100%" },
    visible: {
      x: "0%",
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
    exit: {
      x: "100%",
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
      position: "absolute",
    }),
    center: {
      x: 0,
      opacity: 1,
      zIndex: 1,
      transition: { type: "spring", stiffness: 300, damping: 30 },
    },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
      zIndex: 0,
      transition: { type: "spring", stiffness: 300, damping: 30 },
    }),
  };

  const listContainerVariants = {
    enter: { transition: { staggerChildren: 0.05 } },
    center: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
  };

  const itemVariants = {
    enter: { opacity: 0, y: 20, x: 20 },
    center: { opacity: 1, y: 0, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, x: -10 },
  };

  const navigateToSubmenu = (menuName) => {
    setDirection(1);
    setViewStack([...viewStack, menuName]);
  };

  const navigateBack = () => {
    setDirection(-1);
    setViewStack(viewStack.slice(0, -1));
  };

  const currentView = viewStack[viewStack.length - 1];

  return (
    <>
      {/* --- Main Header Bar --- */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 transform ${
          headerVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          scrolled
            ? "bg-white/30 backdrop-blur-[6px] py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between relative">
          
          {/* Logo */}
          <div className="flex-shrink-0 z-50">
            <Link href="/">
              <Image className="w-28 xl:w-40 object-contain" src={DoLogo} alt="Logo" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group h-full py-2"
                onMouseEnter={() =>
                  link.hasSubmenu && setHoveredMenu(link.label)
                }
                onMouseLeave={() => setHoveredMenu(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 text-[14px] font-medium uppercase transition-colors duration-200 ${
                    scrolled ? "text-white" : "text-white/90"
                  }`}
                >
                  {link.label}
                  {link.hasSubmenu && (
                    <span
                      className={`transition-transform duration-200 ${
                        hoveredMenu === link.label ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <HiOutlinePlusSm className="text-lg" />
                    </span>
                  )}
                </Link>

                {/* --- DESKTOP SUBMENU --- */}
                <AnimatePresence>
                  {link.hasSubmenu && hoveredMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64"
                    >
                      <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-2 shadow-2xl backdrop-blur-xl overflow-hidden">
                        <ul className="flex flex-col gap-1">
                          {submenuData.map((item, idx) => (
                            <li key={idx}>
                              <Link
                                href={item.href}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 group/item"
                              >
                                <span className="text-white/60 group-hover/item:text-white transition-colors">
                                  {item.icon}
                                </span>
                                <span className="text-sm uppercase font-medium">
                                  {item.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:flex items-center gap-4 z-50">
            <StartProjectButton />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden z-50 flex items-center">
            <button
              onClick={() => {
                setMobileMenuOpen(true);
                setViewStack(["main"]);
              }}
              className="p-2 focus:outline-none"
            >
              <HamburgerIcon />
            </button>
          </div>
        </div>
      </header>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />

            <motion.div
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-[90%] max-w-sm bg-[#050505] border-l border-white/10 z-[70] flex flex-col shadow-2xl"
            >
              {/* Header inside Mobile Menu */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 shrink-0">
                <div className="flex gap-2 items-center font-semibold text-white">
                  <p>FB</p>
                  <p>IG</p>
                  <p>YT</p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="focus:outline-none"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Menu Content Area */}
              <div className="flex-1 relative overflow-hidden w-full">
                <AnimatePresence
                  initial={false}
                  custom={direction}
                  mode="popLayout"
                >
                  {/* VIEW 1: MAIN MENU */}
                  {currentView === "main" && (
                    <motion.div
                      key="main"
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 w-full h-full px-6 py-8 overflow-y-auto"
                    >
                      <motion.ul
                        className="flex flex-col gap-6"
                        variants={listContainerVariants}
                        initial="enter"
                        animate="center"
                      >
                        {navLinks.map((link, idx) => (
                          <motion.li
                            key={idx}
                            variants={itemVariants}
                            className="border-b border-white/5 pb-4 last:border-0"
                          >
                            {/* If hasSubmenu is true, render button. Now applies to "Our Works" */}
                            {link.hasSubmenu ? (
                              <button
                                onClick={() => navigateToSubmenu(link.label)}
                                className="w-full flex items-center justify-between group text-left"
                              >
                                <div className="flex items-baseline gap-4">
                                  <span className="text-sm font-mono text-gray-500">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="text-2xl font-medium text-white group-hover:text-gray-300 transition-colors">
                                    {link.label}
                                  </span>
                                </div>
                                <BsArrowRight className="text-2xl text-gray-500 group-hover:translate-x-1 transition-transform" />
                              </button>
                            ) : (
                              <Link
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full flex items-center justify-between group"
                              >
                                <div className="flex items-baseline gap-4">
                                  <span className="text-sm font-mono text-gray-500">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="text-2xl font-medium text-white group-hover:text-gray-300 transition-colors">
                                    {link.label}
                                  </span>
                                </div>
                              </Link>
                            )}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  )}

                  {/* VIEW 2: OUR WORKS SUBMENU (Updated from Services) */}
                  {currentView === "Our Works" && (
                    <motion.div
                      key="our-works"
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="absolute inset-0 w-full h-full px-6 py-8 overflow-y-auto bg-[#050505]"
                    >
                      <button
                        onClick={navigateBack}
                        className="flex items-center gap-3 text-gray-400 hover:text-white mb-8 transition-colors"
                      >
                        <BsArrowLeft className="text-xl" />
                        <span className="text-sm uppercase tracking-wider">
                          Back
                        </span>
                      </button>

                      <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl font-bold mb-8 text-white"
                      >
                        Our Works
                      </motion.h3>

                      <motion.ul
                        className="flex flex-col gap-6"
                        variants={listContainerVariants}
                        initial="enter"
                        animate="center"
                      >
                        {submenuData.map((item, idx) => (
                          <motion.li
                            key={idx}
                            variants={itemVariants}
                            className="border-b border-white/5 pb-4 last:border-0"
                          >
                            <Link
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center gap-4 group"
                            >
                              <span className="text-sm font-mono text-gray-500">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-xl font-medium text-white group-hover:text-gray-300">
                                {item.title}
                              </span>
                            </Link>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  )}
                  
                </AnimatePresence>
              </div>

              {/* Bottom Fixed Action Button */}
              <div className="p-6 border-t border-white/10 bg-[#050505] z-20 shrink-0">
                <StartProjectButton onClick={() => setMobileMenuOpen(false)} className="w-full justify-between px-6 py-4" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;