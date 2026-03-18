import { motion } from 'framer-motion';
// Xato to'g'irlandi: PortfolioItem uchun "type" so'zi qo'shildi
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../constants';

interface Props {
  setActiveItem: (item: PortfolioItem | null) => void;
}

export default function PortfolioGrid({ setActiveItem }: Props) {
  return (
    <section id="work" className="px-4 sm:px-6 py-20 max-w-450 mx-auto border-gray-900/30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
        {PORTFOLIO_ITEMS.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            onClick={() => setActiveItem(item)}
            className="group relative w-full aspect-video bg-[#0a0a0a] overflow-hidden cursor-pointer border border-transparent hover:border-gray-700 transition-colors transform-gpu rounded-sm"
          >
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>

            {item.type === 'video' ? (
              <video 
                src={item.src} muted loop playsInline preload="metadata"
                className="w-full h-full object-cover grayscale-[0.8] group-hover:grayscale-0 transition-all duration-700 rounded-sm"
                onMouseEnter={(e) => e.currentTarget.play()}
                onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
              />
            ) : (
              <img src={item.src} alt={item.title} className="w-full h-full object-cover grayscale-[0.8] group-hover:grayscale-0 transition-all duration-700 hover:scale-105 rounded-sm loading-lazy" />
            )}
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none rounded-sm">
              <span className="text-white border border-white/20 px-6 py-2 text-[9px] tracking-[0.4em] uppercase backdrop-blur-md">View Case Study</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}