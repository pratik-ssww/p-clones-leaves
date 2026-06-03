import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Building2, Sprout, Network, Flower, Hexagon, Sun, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-transparent">
      {/* Section 1: Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
        
        <div className="relative z-10 container mx-auto px-12">
          <div className="w-1/2 text-[#ecd4b4] pl-8">
            <h1 className="text-7xl font-bold mb-6 leading-tight font-sans tracking-tight">Rennale<br/>Renuelly</h1>
            <p className="text-lg mb-10 opacity-90 max-w-md font-light leading-relaxed">
              Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
            <button className="bg-gradient-to-b from-[#e8c69e] to-[#d6aa7c] text-[#4a331c] px-10 py-3 rounded-full font-medium text-lg shadow-strong hover:shadow-glow transition-all transform hover:-translate-y-1">
              Heses Roge
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Features Block */}
      <section className="w-full">
        {/* Full width dark green block with curved corners or wavy top/bottom if we had the exact SVG. For now, solid block matching design. */}
        <div className="bg-[#1f4031] w-full py-16 shadow-2xl relative overflow-hidden">
          {/* Subtle wavy texture overlay using one of the backgrounds if we want, or just plain */}
          <div className="absolute inset-0 opacity-20 bg-tex-1 mix-blend-overlay pointer-events-none"></div>
          
          <div className="container mx-auto px-8 relative z-10">
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center px-4 border-r border-[#2d5a45] last:border-0 border-opacity-50">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Leaf className="text-white opacity-90" size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-white text-lg font-medium mb-3">Exetgar is</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Dep elosdolutio emenusdiping on enim loptio mine locating dond.
                </p>
              </div>
              <div className="text-center px-4 border-r border-[#2d5a45] last:border-0 border-opacity-50">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Building2 className="text-white opacity-90" size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-white text-lg font-medium mb-3">Narcomersi</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Ergolitpog rer dialor itop elabiter atv let dolori resent dodolore des.
                </p>
              </div>
              <div className="text-center px-4 border-r border-[#2d5a45] last:border-0 border-opacity-50">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Sprout className="text-white opacity-90" size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-white text-lg font-medium mb-3">Cleorews</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Dalior disesmogn onat inis dol tow sat mimcho tempour cimosches.
                </p>
              </div>
              <div className="text-center px-4">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Network className="text-white opacity-90" size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-white text-lg font-medium mb-3">Weohe sloeoarcion</h3>
                <p className="text-white/60 text-xs leading-relaxed">
                  Uenomod tiosih sicnomemil hec sostones los inome ulomouhus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Cards Grid */}
      <section className="py-20 px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-tex-1 rounded-3xl p-8 h-72 shadow-strong card-hover flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="w-16 h-16 mb-4 flex items-center justify-center bg-white/20 rounded-full shadow-lg backdrop-blur-md border border-white/30 transform group-hover:scale-110 transition-transform">
                <Flower className="text-white" size={32} />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Siare Seador</h3>
              <p className="text-white/80 text-[10px]">Lorem ipsum dolor sit amet consectetur.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-tex-2 rounded-3xl p-8 h-72 shadow-strong card-hover flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="w-16 h-16 mb-4 flex items-center justify-center bg-black/30 rounded-full shadow-lg backdrop-blur-md border border-white/10 transform group-hover:scale-110 transition-transform">
                <Leaf className="text-white" size={32} />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Teavnt</h3>
              <p className="text-white/80 text-[10px]">Lorem ipsum dolor sit amet consectetur.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-tex-3 rounded-3xl p-8 h-72 shadow-strong card-hover flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f2dfc5] transform group-hover:scale-110 transition-transform">
                <Leaf size={40} fill="currentColor" />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2 uppercase tracking-wider">Vouehiuercs</h3>
              <p className="text-white/80 text-[10px]">Lorem ipsum dolor sit amet consectetur.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-tex-4 rounded-3xl p-8 h-72 shadow-strong card-hover flex flex-col items-center justify-center text-center relative overflow-hidden group">
              {/* If this is the image placeholder texture, it just acts as background. Assuming it's dark green based on previous layout, or uses the cropped texture */}
              <div className="w-16 h-16 mb-4 flex items-center justify-center text-white transform group-hover:scale-110 transition-transform">
                <Sun size={40} />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Pestres 1</h3>
            </div>

            {/* Card 5 */}
            <div className="bg-tex-5 rounded-3xl p-8 h-72 shadow-strong card-hover flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="w-16 h-16 mb-4 flex items-center justify-center bg-white/20 rounded-full shadow-lg backdrop-blur-md border border-white/30 transform group-hover:scale-110 transition-transform">
                <Flower className="text-white" size={32} />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">Ssoel Fias te</h3>
              <p className="text-white/80 text-[10px]">Lorem ipsum dolor sit amet consectetur.</p>
            </div>

            {/* Card 6 */}
            <div className="bg-tex-6 rounded-3xl p-8 h-72 shadow-strong card-hover flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#5c3a24] transform group-hover:scale-110 transition-transform">
                <Hexagon size={48} fill="currentColor" />
              </div>
              <h3 className="text-[#3a2010] text-xl font-bold mb-2">Blisstdare</h3>
              <p className="text-[#3a2010]/80 text-[10px]">Lorem ipsum dolor sit amet consectetur.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-transparent text-center">
        <p className="text-white/60 text-sm">Pestres 1</p>
      </footer>
    </div>
  );
};

export default Home;
