import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cake, Menu, X, Leaf } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF9F9]/80 backdrop-blur-md border-b border-rose-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        
        {/* --- Logo Side (Changed to Cake Icon) --- */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-[#FF4D6D] p-2 rounded-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md shadow-rose-100">
            <Cake className="text-white w-6 h-6" />
          </div>
          <span className="font-black text-xl  text-[#e63a6b]  xs:block">
            Deep Cakes
          </span>
        </div>

        {/* --- Desktop Navigation --- */}
        <div className="hidden md:flex gap-10 text-[12px] font-black uppercase tracking-[0.15em] text-gray-400">
          {['Home', 'Menu', 'About', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-[#FF4D6D] transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF4D6D] transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* --- Right Side (Veg Sticker & Menu) --- */}
        <div className="flex items-center gap-4">
          {/* 100% Veg Sticker */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-100 rounded-full shadow-sm">
            <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center p-0.5 rounded-sm">
              <div className="w-full h-full bg-green-600 rounded-full"></div>
            </div>
            <span className="text-[10px] font-black text-green-700 uppercase tracking-wider hidden sm:inline">
              100% Eggless
            </span>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-[#FF4D6D] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* --- Mobile Menu Overlay --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b border-rose-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-8 gap-6 font-black text-gray-800 uppercase tracking-widest text-sm">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  onClick={() => setIsMenuOpen(false)}
                  className="py-2 hover:text-[#FF4D6D] transition-colors flex justify-between items-center"
                >
                  {item}
                  <Leaf size={14} className="text-green-500 opacity-0 group-active:opacity-100" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}