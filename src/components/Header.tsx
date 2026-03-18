import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export default function Header() {
  return (
    // Xato to'g'irlandi: bg-gradient-to-b -> bg-linear-to-b
    <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-linear-to-b from-[#050505]/90 to-transparent pointer-events-none">
      
      <motion.span 
        initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        className="text-white font-bold tracking-[0.3em] text-[10px] sm:text-xs uppercase drop-shadow-lg"
      >
        {PERSONAL_INFO.name} FX
      </motion.span>
      
      <motion.div 
        initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        className="flex gap-4 sm:gap-6 items-center pointer-events-auto"
      >
        <a href="#work" className="text-[10px] tracking-[0.3em] uppercase text-gray-400 hover:text-white transition-colors mr-2 hidden sm:block">Work</a>
        
        <a 
          href={`https://t.me/${PERSONAL_INFO.telegram.replace('@', '')}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-blue-900/30 text-blue-200 border border-blue-500/30 hover:bg-blue-600 hover:text-white rounded-sm text-[9px] font-bold tracking-[0.2em] uppercase transition-all backdrop-blur-md shadow-[0_0_10px_rgba(59,130,246,0.2)]"
        >
          <MessageCircle size={14} />
          <span className="hidden sm:inline">Telegram</span>
        </a>
        
        <a 
          href={`mailto:${PERSONAL_INFO.email}`}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 text-white border border-white/20 hover:bg-white hover:text-black rounded-sm text-[9px] font-bold tracking-[0.2em] uppercase transition-all backdrop-blur-md"
        >
          <Mail size={14} />
          <span className="hidden sm:inline">Email</span>
        </a>
      </motion.div>

    </nav>
  );
}