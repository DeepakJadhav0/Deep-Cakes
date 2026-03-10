import React from 'react'
import { motion } from 'framer-motion'

export default function NewsLetter() {
  return (
        <section className="py-32 px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto bg-white rounded-[4rem] p-8 md:p-16 shadow-xl shadow-rose-100/50 border border-rose-50"
          >
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6 tracking-tight text-balance">Sweet moments delivered to your inbox.</h2>
            <p className="text-gray-500 mb-10 text-lg">Join 10,000+ dessert lovers for early access and 10% off.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                required
                placeholder="Enter your email address" 
                className="flex-1 px-8 py-5 rounded-2xl bg-rose-50/50 border-2 border-transparent focus:border-[#FF4D6D] focus:bg-white transition-all outline-none font-medium" 
              />
              <button className="bg-[#FF4D6D] text-white px-8 py-5 rounded-2xl font-bold hover:bg-[#EF233C] transition-all shadow-lg shadow-rose-200 active:scale-95">
                Subscribe
              </button>
            </form>
          </motion.div>
        </section>
  )
}
