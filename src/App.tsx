import { useState } from 'react';

const PROJECTS = [
  { id: 1, title: "PYRO INFERNO", cat: "PYRO", yt: "dQw4w9WgXcQ", desc: "Houdini Sparse Pyro. 40 million voxel simulyatsiya." },
  { id: 2, title: "CITY DESTRUCTION", cat: "RBD", yt: "dQw4w9WgXcQ", desc: "Bullet solver va Vellum kombinatsiyasi." },
  { id: 3, title: "OCEAN STORM", cat: "FLIP", yt: "dQw4w9WgXcQ", desc: "Keng ko'lamli FLIP fluid va oq ko'pik generatsiyasi." },
  { id: 4, title: "MAGIC SMOKE", cat: "PYRO", yt: "dQw4w9WgXcQ", desc: "Aura effekti uchun custom VEX velocity field." },
];

export default function App() {
  const [filter, setFilter] = useState('ALL');
  const filteredProjects = filter === 'ALL' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      
      {/* HERO SECTION */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        {/* Yangilangan: w-150 va h-150 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-blue-900/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        {/* Yangilangan: bg-linear-to-b */}
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-center z-10 text-transparent bg-clip-text bg-linear-to-b from-white to-gray-600 uppercase">
          Oyatillo
        </h1>
        <h2 className="text-blue-500 tracking-[0.4em] sm:tracking-[0.8em] text-[10px] sm:text-sm mt-6 z-10 font-bold uppercase">
          Technical FX Director
        </h2>
      </section>

      {/* FILTRLAR QISMI */}
      <section className="w-full px-4 sm:px-8 py-8 sticky top-0 z-50 bg-[#030303]/90 backdrop-blur-md border-b border-gray-900">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2 sm:gap-4">
          {['ALL', 'PYRO', 'RBD', 'FLIP'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-bold tracking-[0.2em] transition-all duration-300 border ${
                filter === cat 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                  : 'bg-transparent text-gray-500 border-gray-800 hover:border-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* LOYIHALAR QISMI (Grid) */}
      <section className="w-full px-4 sm:px-8 md:px-16 py-20 min-h-screen">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group flex flex-col bg-[#0a0a0a] border border-gray-800 hover:border-blue-500/50 transition-colors duration-500 rounded-sm overflow-hidden shadow-2xl">
              
              {/* YouTube Video qismi */}
              <div className="relative w-full pt-[56.25%] bg-black overflow-hidden">
                <iframe
                  className="absolute top-0 left-0 w-full h-full grayscale-[0.4] group-hover:grayscale-0 transition-all duration-700"
                  src={`https://www.youtube.com/embed/${project.yt}?rel=0&modestbranding=1`}
                  title={project.title}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
              
              {/* Ma'lumot qismi - Yangilangan: grow */}
              <div className="p-6 sm:p-8 flex flex-col grow">
                <span className="text-blue-500 text-[10px] sm:text-xs font-bold tracking-[0.3em] mb-2 sm:mb-4">
                  {project.cat}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-gray-100 mb-2 sm:mb-4 group-hover:text-white uppercase transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mt-auto">
                  {project.desc}
                </p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-10 border-t border-gray-900 flex justify-center">
        <p className="text-gray-600 text-[10px] tracking-[0.4em] uppercase">
          © 2026 Oyatillo VFX | Houdini FX Artist
        </p>
      </footer>

    </div>
  );
}