import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
// Xato to'g'irlandi: Faqatgina type sifatida import qilinmoqda
import type { PortfolioItem } from '../constants';

interface Props {
  activeItem: PortfolioItem;
  setActiveItem: (item: PortfolioItem | null) => void;
}

export default function ProjectModal({ activeItem, setActiveItem }: Props) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-100 bg-black/98 backdrop-blur-2xl flex items-center justify-center p-0 sm:p-12 transition-opacity"
      onClick={() => setActiveItem(null)}
    >
      <button 
        onClick={() => setActiveItem(null)}
        className="absolute top-4 right-6 text-gray-500 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors z-110"
      >
        [ CLOSE ]
      </button>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-[#050505] border border-white/5 w-full max-w-350 max-h-screen sm:max-h-[85vh] flex flex-col lg:flex-row overflow-hidden shadow-2xl rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full lg:w-2/3 bg-black flex items-center justify-center min-h-[40vh] border-b lg:border-b-0 lg:border-r border-white/5 p-4 rounded-sm transform-gpu">
          {activeItem.type === 'video' ? (
            <video 
              src={activeItem.src} autoPlay loop controls playsInline preload="auto"
              className="max-w-full max-h-full object-contain transform-gpu rounded-sm" 
              onCanPlayThrough={(e) => e.currentTarget.play()}
            />
          ) : (
            <img src={activeItem.src} className="max-w-full max-h-full object-contain rounded-sm" alt={activeItem.title} />
          )}
        </div>
        
        <div className="w-full lg:w-1/3 p-10 overflow-y-auto custom-scrollbar bg-[#050505] rounded-sm flex flex-col">
          <h2 className="text-2xl font-bold tracking-widest uppercase text-white mb-2">{activeItem.title}</h2>
          <span className="text-blue-500 text-[10px] font-bold tracking-[0.4em] mb-6 uppercase">{activeItem.category}</span>
          
          <div className="h-px w-full bg-gray-900 mb-8"></div>
          
          <div className="space-y-10">
            <div>
              <h4 className="flex items-center gap-3 text-[9px] text-gray-500 tracking-[0.3em] uppercase mb-4 pl-0">
                <Info size={14} className="text-gray-700" />
                <span>Brief & Concept</span>
              </h4>
              <p className="text-sm text-gray-300 font-light leading-relaxed">{activeItem.description}</p>
            </div>
            <div>
              <h4 className="flex items-center gap-3 text-[9px] text-gray-500 tracking-[0.3em] uppercase mb-4">
                 {/* Xato to'g'irlandi: h-px ishlatildi */}
                 <div className="w-3 h-px bg-gray-800"></div>
                 <span>Toolkit</span>
              </h4>
              <p className="text-sm text-blue-500 font-mono tracking-wider">{activeItem.software}</p>
            </div>
            <div>
              <h4 className="flex items-center gap-3 text-[9px] text-gray-500 tracking-[0.3em] uppercase mb-4">
                {/* Xato to'g'irlandi: h-px ishlatildi */}
                <div className="w-3 h-px bg-gray-800"></div>
                <span>Technical Breakdown</span>
              </h4>
              <ul className="text-[12px] text-gray-400 font-light space-y-4">
                {activeItem.tasks.map((task, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-blue-700 font-bold">/</span>
                    <span className="flex-1 leading-relaxed">{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}