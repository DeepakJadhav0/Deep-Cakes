import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, User, Star, Leaf, Clock, 
  PenTool, Instagram, Mail, Globe, Menu, X, ArrowRight, 
  Feather
} from 'lucide-react';
import Navbar from './pages/Navbar/Navbar';
import Features from './pages/Features/Features';
import Home from './pages/Home/Home';
import Standard from './pages/Features/Standerds';
import Footer from './components/Footer/Footer';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

const DeepCakesApp = () => {
  
  return (
    <div className="min-h-screen bg-[#FFF9F9] text-[#1A1A1A] selection:bg-rose-200 selection:text-rose-900">
      
      {/* --- Navigation --- */}
      <Navbar/>
      <Home/>

      <main>
      <Features/>

      <Standard/>

        {/* --- Newsletter --- */}
      <Footer/>
      </main>
    </div>
    )
  }
export default DeepCakesApp;