// src/components/ContactSection.tsx
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 flex flex-col items-center justify-center bg-[#030303] border-t border-gray-900/50">
      <motion.h2 
        whileInView={{ opacity: [0, 1] }} transition={{ duration: 1 }}
        className="text-[10px] sm:text-xs font-light text-gray-500 mb-12 uppercase tracking-[0.4em] text-center"
      >
        Building Virtual Worlds
      </motion.h2>
      
      <div className="flex flex-col sm:flex-row items-center gap-10">
        {/* Email havolasi */}
        <a 
          href={`mailto:${PERSONAL_INFO.email}`}
          className="text-white text-xl sm:text-2xl font-light tracking-[0.2em] hover:text-blue-500 transition-colors uppercase"
        >
          {PERSONAL_INFO.email}
        </a>
        
        {/* Telegram havolasi */}
        <a 
          href={`https://t.me/${PERSONAL_INFO.telegram.replace('@', '')}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="text-gray-500 text-lg font-mono tracking-widest hover:text-white transition-colors"
        >
          {PERSONAL_INFO.telegram}
        </a>
      </div>
    </section>
  );
}