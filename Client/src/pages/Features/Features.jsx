import React from 'react'
import { motion } from 'framer-motion';
import CardCake from './CardCake';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

export default function Features() {
  return (
        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20 bg-white/50 rounded-[3rem]">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-3">Featured Creations</h2>
              <p className="text-gray-400 font-medium">Hand-picked seasonal favorites from our studio</p>
            </div>
            <a href="#" className="group text-[#FF4D6D] font-bold text-sm flex items-center gap-2">
              View All Menu <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12"
          >
            <CardCake name="Blushing Berry" price="$45.00" rating="4.9" img="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=600" />
            <CardCake name="Midnight Cocoa" price="$52.00" rating="5.0" img="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=600" />
            <CardCake name="Vanilla Dream" price="$40.00" rating="4.8" img="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=600" />
          </motion.div>
        </section>
  )
}
