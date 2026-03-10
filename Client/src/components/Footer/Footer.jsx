import React from 'react'
import { motion } from 'framer-motion';
import { Globe , Instagram , Mail , ShoppingBag  } from 'lucide-react';

export default function Footer() {
  return (
      <footer className="bg-white border-t border-rose-50 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#FF4D6D] p-1.5 rounded">
                <ShoppingBag className="text-white w-4 h-4" />
              </div>
              <span className="font-black text-xl text-[#C9184A]">Deep Cakes</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-base">Crafting elegance through the art of baking since 2024. Based in the heart of the city.</p>
          </div>
          <FooterLinks title="Quick Links" links={['Shop Cakes', 'Wedding Specials', 'Custom Orders', 'Gift Cards']} />
          <FooterLinks title="Support" links={['Shipping Info', 'Care Guide', 'FAQs', 'Contact Us']} />
          <div className="space-y-6">
            <h4 className="font-black uppercase tracking-widest text-xs text-gray-900">Follow Us</h4>
            <div className="flex gap-4">
              <SocialIcon icon={<Globe size={20} />} />
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Mail size={20} />} />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-20 pt-8 border-t border-rose-50 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-gray-400 uppercase tracking-[0.2em] font-bold">
          <p>© 2024 Deep Cakes. All rights reserved.</p>
          <p>Designed for absolute elegance.</p>
        </div>
      </footer>
  )
};


const FooterLinks = ({ title, links }) => (
  <div className="space-y-6">
    <h4 className="font-black uppercase tracking-widest text-xs text-gray-900">{title}</h4>
    <ul className="space-y-3 font-medium text-gray-400">
      {links.map((link, i) => (
        <li key={i}>
          <a href="#" className="hover:text-[#FF4D6D] hover:translate-x-1 inline-block transition-all">{link}</a>
        </li>
      ))}
    </ul>
  </div>
);

const SocialIcon = ({ icon }) => (
  <div className="p-3 bg-rose-50 text-[#FF4D6D] rounded-xl hover:bg-[#FF4D6D] hover:text-white transition-all cursor-pointer transform hover:rotate-6 active:scale-90">
    {icon}
  </div>
);