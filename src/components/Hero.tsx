import { motion } from 'framer-motion';
import { PERSONAL_INFO, SKILLS, HERO_BG_IMAGE } from '../constants';

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-between overflow-hidden border-b border-gray-900/30">
      
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }} animate={{ scale: 1, opacity: 0.8 }} transition={{ duration: 2 }}
        className="absolute inset-0 bg-center bg-no-repeat bg-cover transform-gpu"
        style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
      />
      
      {/* Xato to'g'irlandi: bg-gradient-to-b -> bg-linear-to-b */}
      <div className="absolute inset-0 bg-linear-to-b from-[#050505]/50 via-transparent to-[#050505]/90 z-0 pointer-events-none" />

      <div className="h-32 w-full"></div>

      {/* Xato to'g'irlandi: flex-grow -> grow */}
      <div className="grow w-full"></div>

      <div className="relative z-10 w-full flex flex-col items-center mb-10 px-4">
        
        <motion.div 
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-light text-blue-50 tracking-[0.4em] uppercase text-center drop-shadow-[0_0_20px_rgba(59,130,246,0.6)]">
            {PERSONAL_INFO.role}
          </h1>
          
          {/* Xato to'g'irlandi: bg-gradient-to-b -> bg-linear-to-b */}
          <div className="w-px h-10 bg-linear-to-b from-blue-400 to-transparent my-6 opacity-50"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          className="w-full overflow-hidden flex justify-center opacity-50 hover:opacity-100 transition-opacity duration-500"
        >
           <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-[9px] sm:text-[10px] tracking-[0.4em] font-mono text-blue-200 uppercase px-4 text-center">
              {SKILLS.map((skill, index) => (
                <span key={index} className="cursor-default drop-shadow-md">{skill}</span>
              ))}
           </div>
        </motion.div>

      </div>
    </section>
  );
}