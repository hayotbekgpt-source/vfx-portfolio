// src/App.tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// TypeScript xatosini to'g'irlash uchun "type" so'zi qo'shildi
import type { PortfolioItem } from './constants';

// Komponentlarni import qilish
import Header from './components/Header';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import ProjectModal from './components/ProjectModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. LOADER: Sayt ochilganda yuklanish ekrani
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Modal ochiq bo'lganda orqa fonni qotirib qo'yish
  useEffect(() => {
    document.body.style.overflow = (activeItem || loading) ? 'hidden' : 'auto';
  }, [activeItem, loading]);

  // Yuklanish ekrani (Loader)
  if (loading) {
    return (
      <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center font-mono text-[10px] tracking-[0.5em] text-gray-500">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}
        >
          INITIALIZING FX DATA...
        </motion.div>
        {/* h-[1px] o'rniga h-px ishlatildi */}
        <div className="w-48 h-px bg-gray-900 mt-4 overflow-hidden relative">
          <motion.div 
            className="absolute inset-0 bg-blue-600"
            initial={{ left: "-100%" }} animate={{ left: "100%" }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] min-h-screen text-gray-300 font-sans selection:bg-gray-600 selection:text-white overflow-x-hidden">
      
      {/* KOD ENDI JUDA TOZA VA TUSHUNARLI */}
      <Header />
      <Hero />
      <PortfolioGrid setActiveItem={setActiveItem} />
      <ContactSection />
      <Footer />

      <AnimatePresence>
        {activeItem && (
          <ProjectModal activeItem={activeItem} setActiveItem={setActiveItem} />
        )}
      </AnimatePresence>

    </div>
  );
}