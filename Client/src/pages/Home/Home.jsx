import React from 'react'
import { motion } from 'framer-motion'
import {ArrowRight} from "lucide-react"

export default function Home() {
  return (
        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-20 lg:py-28 flex flex-col-reverse md:grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full h-[400px] md:h-[550px] rounded-[2rem] overflow-hidden shadow-2xl shadow-rose-100"
          >
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=1200" 
              alt="Artisanal Chocolate Cake" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-start space-y-6 md:space-y-8"
          >
            <span className="text-[#FF4D6D] font-bold text-xs tracking-[0.2em] uppercase bg-rose-50 px-4 py-1.5 rounded-full border border-rose-100">
              Est. 2024
            </span>
            <h1 className="text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter text-[#1A1A1A]">
              Deep<br /><span className="text-[#FF4D6D]">Cakes</span>
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-md leading-relaxed">
              Indulge in modern elegance with our artisanal handcrafted creations. Every cake is a masterpiece of flavor and minimalist design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <button className="bg-[#FF4D6D] text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#EF233C] transition-all transform hover:-translate-y-1 shadow-lg shadow-rose-200 flex items-center justify-center gap-2 group">
                Browse Cakes <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white border-2 border-rose-50 px-10 py-4 rounded-2xl font-bold hover:border-rose-200 transition-all text-gray-700">
                Our Story
              </button>
            </div>
          </motion.div>
        </section>
  )
}
