"use client"

import React, { useEffect, useState } from 'react';

// Australian Desert Theme Components

const Cloud = ({ style, speed = 1 }: { style: React.CSSProperties, speed?: number }) => (
  <div style={style} className={`absolute opacity-90 pointer-events-none animate-drift-slow duration-[${20/speed}s]`}>
    <div className="relative">
       <div className="w-48 h-16 bg-white rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.05)]" />
       <div className="w-24 h-24 bg-white rounded-full absolute -top-12 left-6" />
       <div className="w-16 h-16 bg-white rounded-full absolute -top-6 left-28" />
    </div>
  </div>
);

const Spinifex = ({ className, delay }: { className?: string, delay?: string }) => (
  <div className={`flex items-end justify-center ${className} animate-sway`} style={{ animationDelay: delay }}>
    <div className="w-[3px] h-12 bg-[#556B2F] rounded-full transform -rotate-[15deg] origin-bottom" />
    <div className="w-[4px] h-16 bg-[#6B8E23] rounded-full transform -rotate-[5deg] origin-bottom mx-[2px]" />
    <div className="w-[3px] h-10 bg-[#556B2F] rounded-full transform rotate-[10deg] origin-bottom" />
     <div className="w-[4px] h-14 bg-[#6B8E23] rounded-full transform rotate-[20deg] origin-bottom" />
  </div>
);

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
        requestAnimationFrame(() => setOffsetY(window.scrollY));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative w-full h-[120vh] overflow-hidden bg-gradient-to-b from-[#4da2d6] via-[#87CEEB] to-[#E0F7FA] font-sans">
      
      {/* 0. Sun (Background - Moves opposite/slowly) */}
      <div 
        className="absolute top-20 right-[10%] w-32 h-32 bg-[#FDC500] rounded-full shadow-[0_0_40px_rgba(253,197,0,0.6)] z-0 mix-blend-screen opacity-90"
        style={{ transform: `translateY(${offsetY * 0.8}px)` }} 
      />

      {/* 1. Backdrop Clouds (Very Slow) */}
      <Cloud style={{ top: '15%', left: '5%', transform: `translateX(${offsetY * 0.05}px) scale(0.8)` }} speed={0.5} />
      <Cloud style={{ top: '30%', right: '10%', transform: `translateX(-${offsetY * 0.05}px) scale(0.6)` }} speed={0.5} />

      {/* 2. Hero Content (Mid - Parallaxed) */}
      <div 
        className="relative z-30 flex flex-col items-center justify-center pt-32 md:pt-0 h-full text-center px-4"
        style={{ transform: `translateY(${offsetY * 0.4}px)` }}
      >
        <div className="bg-white/40 backdrop-blur-sm border border-white/50 px-6 py-2 rounded-full mb-8 text-[#5D4037] font-[800] text-sm uppercase tracking-widest shadow-sm animate-fade-in-up">
           ✨ The App for Proactive Parents
        </div>

        <h1 className="text-5xl md:text-7xl font-[900] text-[#5D4037] drop-shadow-sm leading-[1.05] tracking-tight mb-8 max-w-5xl">
           Turn report card confusion into <br/>
           <span className="text-[#C15B2C] relative inline-block">
              kitchen table confidence.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#F4A460] opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
           </span>
        </h1>

        <p className="text-lg md:text-2xl font-[700] text-[#5D4037]/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            We translate complex school data into clarity. See exactly how your child is doing and get fun, bite-sized activities to help them grow.
        </p>

        {/* Buttons Removed as requested */}
      </div>
    </div>
  );
}
