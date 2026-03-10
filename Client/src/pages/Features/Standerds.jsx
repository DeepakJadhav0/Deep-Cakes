import React from 'react'
import { motion } from 'framer-motion'
import { Leaf , Clock , PenTool } from 'lucide-react'

export default function Standard() {
  return (
            <section className="max-w-7xl mx-auto px-4 sm:px-8 py-24">
          <div className="bg-[#FFF0F3] rounded-[3rem] p-8 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-16 items-center border border-rose-100/50">
            <div className="lg:w-1/3 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">The Deep Cakes Standard</h2>
              <p className="text-gray-600 mb-8 text-lg">Experience the finest ingredients and meticulous craftsmanship in every bite.</p>
              <div className="w-20 h-1.5 bg-[#FF4D6D] rounded-full mx-auto lg:mx-0"></div>
            </div>
            <div className="lg:w-2/3 grid sm:grid-cols-3 gap-6">
              <StandardCard icon={<Leaf size={22}/>} title="Premium Ingredients" desc="Organic ingredients sourced from local farms." />
              <StandardCard icon={<Clock size={22}/>} title="Handcrafted Daily" desc="Small batches to ensure peak flavor." />
              <StandardCard icon={<PenTool size={22}/>} title="Elegant Designs" desc="Modern minimalist aesthetics for special occasions." />
            </div>
          </div>
        </section>
  )
}


const StandardCard = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group">
    <div className="text-[#FF4D6D] bg-rose-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#FF4D6D] group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <h4 className="font-black mb-3 text-sm tracking-tight">{title}</h4>
    <p className="text-gray-500 text-xs leading-relaxed font-medium">{desc}</p>
  </div>
);