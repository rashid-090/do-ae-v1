"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { BsArrowUpRight } from "react-icons/bs";

const SpotlightButton = ({ text = "Get in Touch", href }) => {
  const divRef = useRef(null);
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!divRef.current || !btnRef.current) return;

    const divRect = divRef.current.getBoundingClientRect();
    const btnRect = btnRef.current.getBoundingClientRect();

    // Calculate position for the border glow
    divRef.current.style.setProperty("--x", `${e.clientX - divRect.left}px`);
    divRef.current.style.setProperty("--y", `${e.clientY - divRect.top}px`);

    // Calculate position for the inner glare
    btnRef.current.style.setProperty("--x", `${e.clientX - btnRect.left}px`);
    btnRef.current.style.setProperty("--y", `${e.clientY - btnRect.top}px`);
  };

  // Common inner content for both Link and Button
  const ButtonContent = () => (
    <>
      <div
        className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(100px circle at var(--x) var(--y), rgba(174, 254, 0, 0.25), transparent 70%)`,
        }}
      />
      <span className="relative z-10 text-sm">{text}</span>
      <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
        <BsArrowUpRight className="text-sm stroke-[0.5] group-hover:rotate-45 transition-transform duration-300 ease-in-out" />
      </span>
    </>
  );

  // Shared classes for the inner container
  const containerClasses =
    "relative flex w-full items-center justify-between gap-4 rounded-full bg-slate-950/80 pl-4 px-2 py-2 font-medium text-white backdrop-blur-3xl transition-colors duration-300 group-hover:bg-slate-950/50";

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden bg-[#73737350] rounded-full p-[1px] w-full"
    >
      {/* 1. The Moving Border (Underneath) */}
      <span
        className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(150px circle at var(--x) var(--y), #AEFE00, transparent 80%)`,
        }}
      />

      {/* Tracking Border */}
      <span
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120px circle at var(--x) var(--y), #AEFE00, transparent 60%)`,
        }}
      />

      {/* 2. conditional rendering: Link or Button */}
      {href ? (
        <Link href={href} ref={btnRef} className={containerClasses}>
          <ButtonContent />
        </Link>
      ) : (
        <button ref={btnRef} className={containerClasses}>
          <ButtonContent />
        </button>
      )}

      {/* 3. Static Ambient Background Glow */}
      <div className="absolute -inset-4 -z-10 mx-auto w-full rounded-full bg-purple-600/20 blur-xl transition-opacity duration-500 group-hover:opacity-50" />
    </div>
  );
};

export default SpotlightButton;