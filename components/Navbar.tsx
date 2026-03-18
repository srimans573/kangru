import React from 'react';

export default function Navbar() {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <header className="bg-white/80 backdrop-blur-md rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/50 px-8 py-3 flex items-center gap-12 w-fit max-w-4xl mx-auto transition-all hover:shadow-lg">
        
        {/* Brand */}
        <div className="flex items-center gap-2 cursor-pointer group select-none">
          <div className="w-8 h-8 bg-[#C15B2C] rounded-lg rotate-3 flex items-center justify-center text-white font-[900] text-lg shadow-sm">K</div>
          <span className="text-2xl font-[900] text-[#5D4037] tracking-tight group-hover:text-[#C15B2C] transition-colors">
              Kangru
          </span>
        </div>
        
        {/* Action */}
        <button className="bg-[#5D4037] hover:bg-[#3E2B24] text-white px-5 py-2.5 rounded-full font-[800] text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all whitespace-nowrap">
          Book Demo
        </button>
      </header>
    </div>
  );
}
