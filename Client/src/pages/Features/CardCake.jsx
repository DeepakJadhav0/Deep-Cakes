import React from 'react'
import { motion } from 'framer-motion'
import { 
  ShoppingBag, Star
} from 'lucide-react';


const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

export default function CardCake({name , price , rating , img}) {
  return (
      <motion.div variants={itemVariants} className="group cursor-pointer">
    <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-5 shadow-lg group-hover:shadow-2xl transition-all duration-500">
      <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
      <button className="absolute bottom-6 right-6 bg-white p-4 rounded-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
        <ShoppingBag size={20} className="text-[#FF4D6D]" />
      </button>
    </div>
    <div className="flex justify-between items-start px-2">
      <div>
        <h3 className="font-black text-xl group-hover:text-[#FF4D6D] transition-colors">{name}</h3>
        <p className="text-gray-400 font-bold mt-1">{price}</p>
      </div>
      <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full shadow-sm border border-rose-50">
        <Star size={14} className="fill-yellow-400 text-yellow-400" /> 
        <span className="text-xs font-black">{rating}</span>
      </div>
    </div>
  </motion.div>
  )
}


