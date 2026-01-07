"use client";

import React, { useRef } from "react";
import { BsArrowUpRight } from "react-icons/bs";

const SpotlightButton = () => {
  const divRef = useRef(null);
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!divRef.current || !btnRef.current) return;

    const divRect = divRef.current.getBoundingClientRect();
    const btnRect = btnRef.current.getBoundingClientRect();

    // Calculate position for the border glow (relative to the wrapper)
    divRef.current.style.setProperty("--x", `${e.clientX - divRect.left}px`);
    divRef.current.style.setProperty("--y", `${e.clientY - divRect.top}px`);

    // Calculate position for the inner glare (relative to the button)
    btnRef.current.style.setProperty("--x", `${e.clientX - btnRect.left}px`);
    btnRef.current.style.setProperty("--y", `${e.clientY - btnRect.top}px`);
  };

  return (
    <div className="flex min-h-screen flex-col items-start justify-center bg-[#020617] p-12 text-slate-300">
      {/* Description Text */}
      <p className="mb-8 max-w-lg text-lg font-light leading-relaxed text-slate-200">
        We empower organizations with AI that turns complex challenges into
        real-world outcomes.
      </p>

      {/* Button Wrapper */}
      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        className="group relative overflow-hidden bg-[#73737350] rounded-full p-[1px]"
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

        {/* 2. The Button Surface */}
        <button
          ref={btnRef}
          className="relative flex items-center justify-center gap-2 rounded-full bg-slate-950/80 px-4 py-3 text-lg font-medium text-white backdrop-blur-3xl transition-colors duration-300 group-hover:bg-slate-950/50"
        >
          {/* 3. The Inner Glare (Surface Shine) */}
          <div
            className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(100px circle at var(--x) var(--y), rgba(174, 254, 0, 0.25), transparent 70%)`,
            }}
          />

          {/* 4. Text Content */}
          <span className="relative z-10">Start Your Project</span>

          {/* 5. The Arrow Icon (Chevron) */}
          <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <BsArrowUpRight className="text-sm stroke-[0.5] group-hover:rotate-45 transition-transform duration-300 ease-in-out" />
          </span>
        </button>

        {/* 6. Static Ambient Background Glow */}
        <div className="absolute -inset-4 -z-10 mx-auto w-full rounded-full bg-purple-600/20 blur-xl transition-opacity duration-500 group-hover:opacity-50" />
      </div>
    </div>
  );
};

export default SpotlightButton;
