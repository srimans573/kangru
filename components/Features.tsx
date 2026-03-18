import React from 'react';
import { Bot, Map, GraduationCap, MessagesSquare, CheckCircle } from 'lucide-react';

export default function Features() {
  return (
    <section className="w-full bg-[#FFFBF0] text-[#5D4037] font-sans pb-24 overflow-hidden relative">
      
      {/* Decorative Aboriginal-inspired dots (Subtle) */}
      <div className="absolute top-20 right-0 w-64 h-64 opacity-5 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#C15B2C] to-transparent bg-contain" />

      {/* 1. Track Strengths & Weaknesses (Map/Tracking Theme) */}
      <div className="max-w-7xl mx-auto px-6 py-24 border-b border-[#C15B2C]/10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Visual: Growth Map */}
            <div className="relative group mx-auto">
                <div className="bg-white p-8 rounded-3xl shadow-[8px_8px_0_#F4A460] border-4 border-[#C15B2C] transform rotate-[-1deg] group-hover:rotate-0 transition-all max-w-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#C15B2C] rounded-full flex items-center justify-center text-white font-bold">L</div>
                            <span className="font-[900] text-lg">Leo's Journey</span>
                        </div>
                        <span className="bg-[#6B8E23] text-white px-2 py-1 text-xs font-bold rounded uppercase">Year 3</span>
                    </div>

                    <div className="space-y-4">
                        {/* Strength */}
                        <div className="flex items-center gap-3">
                            <CheckCircle className="text-[#6B8E23]" size={24} />
                            <div className="flex-1">
                                <div className="flex justify-between text-sm font-bold mb-1">
                                    <span>Fractions</span>
                                    <span className="text-[#6B8E23]">Mastered!</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full w-[95%] bg-[#6B8E23] rounded-full" />
                                </div>
                            </div>
                        </div>

                         {/* Weakness */}
                         <div className="flex items-center gap-3 opacity-80">
                            <Map className="text-[#F4A460]" size={24} />
                            <div className="flex-1">
                                <div className="flex justify-between text-sm font-bold mb-1">
                                    <span>Geometry</span>
                                    <span className="text-[#F4A460]">Needs Focus</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full w-[40%] bg-[#F4A460] rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copy */}
            <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 text-[#C15B2C] font-[800] uppercase tracking-wider text-xs bg-[#FFE4C4] px-3 py-1 rounded-full w-fit mx-auto md:mx-0">
                    <Map size={14} /> Progress Tracking
                </div>
                <h2 className="text-4xl md:text-5xl font-[900] text-[#8B3A1A] tracking-tight leading-[1.0] drop-shadow-sm">
                    Track strengths &<br/> weaknesses.
                </h2>
                <p className="text-xl text-[#8B3A1A]/70 font-bold leading-relaxed max-w-lg mx-auto md:mx-0">
                    See exactly where your child is thriving and where they might need a friendly nudge. No confusing report cards—just clear, actionable maps.
                </p>
            </div>
        </div>
      </div>

      {/* 2. Personalized Practice (Resources) */}
      <div className="max-w-7xl mx-auto px-6 py-24 border-b border-[#C15B2C]/10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 md:order-1 space-y-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 text-[#C15B2C] font-[800] uppercase tracking-wider text-xs bg-[#FFE4C4] px-3 py-1 rounded-full w-fit mx-auto md:mx-0">
                    <GraduationCap size={14} /> Personalized Resources
                </div>
                <h2 className="text-4xl md:text-5xl font-[900] text-[#8B3A1A] tracking-tight leading-[1.0] drop-shadow-sm">
                    Personalized practice<br/> made simple.
                </h2>
                <p className="text-xl text-[#8B3A1A]/70 font-bold leading-relaxed max-w-lg mx-auto md:mx-0">
                    Get custom worksheets and fun videos tailored specifically to your child's current topics. Turn "I don't get it" into "I did it!"
                </p>
            </div>

            {/* Visual: Worksheet/Video Card */}
            <div className="order-1 md:order-2 relative mx-auto">
                <div className="bg-white p-6 rounded-3xl shadow-[8px_8px_0_#6B8E23] border-4 border-[#556B2F] transform rotate-2 hover:rotate-0 transition-all max-w-sm relative z-10">
                    <div className="h-40 bg-gray-100 rounded-xl mb-4 overflow-hidden relative group">
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-all">
                             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                                 <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-[#C15B2C] border-b-[8px] border-b-transparent ml-1" />
                             </div>
                        </div>
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="font-[900] text-lg mb-1">Shape Adventures</h4>
                            <p className="text-xs font-bold text-gray-400 uppercase">Video • 5 Mins</p>
                        </div>
                        <button className="bg-[#C15B2C] text-white px-3 py-1 rounded-lg text-xs font-bold shadow-sm hover:translate-y-px">
                            Play
                        </button>
                    </div>
                </div>
                {/* Stacked paper effect */}
                <div className="absolute top-2 left-2 w-full h-full bg-[#FAFAFA] rounded-3xl border-4 border-[#C15B2C] -z-10" />
            </div>
        </div>
      </div>

      {/* 3. Simple Parent Updates (Communication) */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Visual: Chat Bubble Style */}
            <div className="relative group mx-auto max-w-sm w-full">
                <div className="bg-[#87CEEB] p-6 rounded-t-3xl rounded-br-3xl rounded-bl-sm shadow-lg mb-4 transform -translate-x-4">
                    <p className="text-white font-[800] text-lg">"How did Sarah do today?"</p>
                </div>
                
                <div className="bg-white p-6 rounded-t-3xl rounded-bl-3xl rounded-br-sm shadow-[8px_8px_0_rgba(0,0,0,0.05)] border-4 border-[#87CEEB] transform translate-x-4">
                    <div className="flex items-center gap-2 mb-2">
                        <Bot size={16} className="text-[#C15B2C]" />
                        <span className="text-xs font-bold text-gray-400 uppercase">Kangru Update</span>
                    </div>
                    <p className="text-[#5D4037] font-bold">
                        "She aced her spelling test! You might want to practice the word 'Environment' at dinner."
                    </p>
                </div>
            </div>

            {/* Copy */}
            <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 text-[#C15B2C] font-[800] uppercase tracking-wider text-xs bg-[#FFE4C4] px-3 py-1 rounded-full w-fit mx-auto md:mx-0">
                    <MessagesSquare size={14} /> Parent Updates
                </div>
                <h2 className="text-4xl md:text-5xl font-[900] text-[#8B3A1A] tracking-tight leading-[1.0] drop-shadow-sm">
                    Simple parent<br/> updates.
                </h2>
                <p className="text-xl text-[#8B3A1A]/70 font-bold leading-relaxed max-w-lg mx-auto md:mx-0">
                    Stay in the loop without the hassle. Get bite-sized notifications about what matters most, sent directly to your phone.
                </p>
            </div>
        </div>
      </div>

    </section>
  );
}