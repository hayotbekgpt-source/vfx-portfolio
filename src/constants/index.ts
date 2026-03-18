// src/constants/index.ts

// 1. Shaxsiy ma'lumotlar
export const PERSONAL_INFO = {
  name: "OYATILLO",
  role: "saytni demo versia xolati",
  email: "oyatillo2027@gmail.com",
  telegram: "@qulayuser", 
  year: new Date().getFullYear(),
};

// 2. Skillar ro'yxati
export const SKILLS = [
  "HOUDINI FX", "NUKE", "REDSHIFT", "MANTRA", "VEX", "PYTHON", "UNREAL ENGINE 5", "VFX PIPELINE"
];

// 3. TypeScript Qolipi
export interface PortfolioItem {
  id: number;
  type: 'video' | 'image';
  src: string;
  title: string;
  category: 'PYRO' | 'RBD' | 'FLIP' | 'COMP' | 'ENV';
  description: string;
  software: string;
  tasks: string[];
}

// 4. BARCHA FAYLLARNI IMPORT QILISH (Sizning papkangizdagi fayllar)
import bgLogo from '../assets/1.jpg'; // Orqa fon uchun
import video1 from '../assets/2.mp4';
import video2 from '../assets/3.mp4';
import video3 from '../assets/4.mp4';
import video4 from '../assets/5.mp4';
import img1 from '../assets/6.jpg';
import img2 from '../assets/7.jpg';

// Orqa fon rasmini eksport qilish
export const HERO_BG_IMAGE = bgLogo;

// 5. TO'LIQ LOYIHALAR RO'YXATI (6 ta loyiha)
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { 
    id: 1, type: 'video', src: video1, category: 'PYRO', title: 'LARGE SCALE PYRO',
    description: "Katta hajmdagi portlash va yong'in simulyatsiyasi. Sparse Pyro solver yordamida realistik olov harakati ko'rsatilgan.", 
    software: "Houdini FX, Mantra, Nuke",
    tasks: ["Sparse Pyro solver", "Custom VEX velocity field", "Color Grading & Glow"]
  },
  { 
    id: 2, type: 'video', src: video2, category: 'RBD', title: 'BUILDING DESTRUCTION',
    description: "RBD Material Fracture va Bullet solver yordamida binoning qulashi. Chang (dust) va debris effektlari kombinatsiyasi.", 
    software: "Houdini FX, RBD Solver, Redshift",
    tasks: ["RBD Material Fracture", "Debris & Dust particles", "GPU Rendering"]
  },
  { 
    id: 3, type: 'video', src: video3, category: 'FLIP', title: 'OCEAN STORM',
    description: "FLIP fluid simulation va Whitewater (oq ko'pik) effektlari yordamida yaratilgan suv simulyatsiyasi.", 
    software: "Houdini FX, FLIP Solver",
    tasks: ["Whitewater solver", "Ocean Spectrum", "Large scale fluid"]
  },
  { 
    id: 4, type: 'video', src: video4, category: 'PYRO', title: 'MAGIC SMOKE',
    description: "Sehrli aura, tutun simulyatsiyasi va zarrachalar dinamikasi.", 
    software: "Houdini FX, UE5",
    tasks: ["POP simulation", "Niagara system export", "VEX fields"]
  },
  { 
    id: 5, type: 'image', src: img1, category: 'COMP', title: 'CHROMA KEY SHOT',
    description: "Professional keying va ranglarni birlashtirish (compositing) ishlari.", 
    software: "Nuke",
    tasks: ["Rotoscope & Keying", "Clean plate generation", "Color matching"]
  },
  { 
    id: 6, type: 'image', src: img2, category: 'ENV', title: 'SCIFI ENVIRONMENT',
    description: "To'liq 3D formatdagi kelajak shahar muhiti.", 
    software: "Maya, Redshift",
    tasks: ["Environment Modeling", "PBR Texturing", "Global Illumination"]
  }
];