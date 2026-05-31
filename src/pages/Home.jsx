import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Building2, Sprout, Network, Flower, Hexagon, Sun, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-green-100 via-soft-green-200 to-dark-green-100 texture-overlay">
      {/* Section 1: Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 flex">
          <div className="w-1/2 bg-gradient-to-br from-dark-teal-700 via-dark-teal-600 to-dark-teal-800 texture-overlay"></div>
          <div className="w-1/2 bg-gradient-to-br from-rich-brown-700 via-rich-brown-600 to-rich-brown-800 texture-overlay"></div>
        </div>
        
        {/* Curved divider */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M50 0 Q60 50 50 100 Q40 50 50 0" fill="none" />
          </svg>
        </div>

        {/* Decorative leaves */}
        <div className="absolute top-10 right-20 text-dark-teal-300 opacity-40">
          <Leaf size={80} className="transform rotate-45" />
        </div>
        <div className="absolute top-20 right-40 text-dark-teal-400 opacity-30">
          <Leaf size={60} className="transform -rotate-12" />
        </div>
        <div className="absolute bottom-20 right-10 text-rich-brown-300 opacity-40">
          <Leaf size={100} className="transform rotate-180" />
        </div>
        <div className="absolute bottom-10 left-1/2 text-rich-brown-400 opacity-30">
          <Leaf size={120} className="transform -rotate-45" />
        </div>

        <div className="relative z-10 container mx-auto px-8">
          <div className="w-1/2 text-beige">
            <h1 className="text-6xl font-bold mb-6 leading-tight text-shadow-lg">Rennale Renuelly</h1>
            <p className="text-xl mb-8 opacity-90 max-w-lg">
              We create beautiful, sustainable designs inspired by nature. Our team of passionate designers brings your vision to life with creativity and attention to detail.
            </p>
            <div className="flex space-x-4">
              <button className="bg-gradient-to-r from-beige-200 to-beige-300 text-rich-brown-900 px-8 py-3 rounded-full font-semibold text-lg shadow-strong hover:shadow-glow transition-all transform hover:-translate-y-1">
                Get Started
              </button>
              <Link 
                to="/services"
                className="glass-effect border-2 border-beige text-beige px-8 py-3 rounded-full font-semibold text-lg hover:bg-beige hover:text-rich-brown transition-all transform hover:-translate-y-1 inline-flex items-center"
              >
                Our Services
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Features */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-dark-teal-700 via-dark-teal-600 to-dark-teal-800 rounded-3xl p-12 shadow-strong texture-overlay">
            <div className="grid grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center shadow-soft">
                  <Leaf className="text-beige-100" size={32} />
                </div>
                <h3 className="text-beige-100 text-xl font-semibold mb-3 text-shadow">Sustainable Design</h3>
                <p className="text-beige-200/90 text-sm">
                  Eco-friendly design solutions that minimize environmental impact while maximizing beauty.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center shadow-soft">
                  <Building2 className="text-beige-100" size={32} />
                </div>
                <h3 className="text-beige-100 text-xl font-semibold mb-3 text-shadow">Creative Innovation</h3>
                <p className="text-beige-200/90 text-sm">
                  Cutting-edge design approaches that push boundaries and inspire new possibilities.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center shadow-soft">
                  <Sprout className="text-beige-100" size={32} />
                </div>
                <h3 className="text-beige-100 text-xl font-semibold mb-3 text-shadow">Expert Team</h3>
                <p className="text-beige-200/90 text-sm">
                  Skilled professionals with years of experience in design and development.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center shadow-soft">
                  <Network className="text-beige-100" size={32} />
                </div>
                <h3 className="text-beige-100 text-xl font-semibold mb-3 text-shadow">Client Focus</h3>
                <p className="text-beige-200/90 text-sm">
                  Dedicated to understanding and exceeding client expectations every time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Cards Grid */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-200 to-soft-green-300 texture-overlay">
        <div className="container mx-auto">
          <div className="grid grid-cols-3 gap-6">
            {/* Card 1 - Green */}
            <div className="bg-gradient-to-br from-dark-green-600 to-dark-green-800 rounded-2xl p-8 shadow-strong card-hover texture-overlay">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Flower className="text-beige-100" size={48} />
              </div>
              <h3 className="text-beige-100 text-2xl font-semibold mb-3 text-shadow">Nature Inspired</h3>
              <p className="text-beige-200/90 text-sm">
                Designs that draw inspiration from the natural world for organic, harmonious results.
              </p>
            </div>

            {/* Card 2 - Brown */}
            <div className="bg-gradient-to-br from-rich-brown-600 to-rich-brown-800 rounded-2xl p-8 shadow-strong card-hover texture-overlay">
              <div className="w-12 h-12 mb-4 flex items-center justify-center bg-gradient-to-br from-rich-brown-900 to-rich-brown-950 rounded-full shadow-soft">
                <Leaf className="text-beige-100" size={32} />
              </div>
              <h3 className="text-beige-100 text-2xl font-semibold mb-3 text-shadow">Modern Solutions</h3>
              <p className="text-beige-200/90 text-sm">
                Contemporary design approaches that meet today's digital challenges head-on.
              </p>
            </div>

            {/* Card 3 - Light Brown */}
            <div className="bg-gradient-to-br from-light-brown-400 to-light-brown-600 rounded-2xl p-8 shadow-strong card-hover texture-overlay">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Leaf className="text-light-brown-800" size={48} />
              </div>
              <h3 className="text-rich-brown-900 text-2xl font-semibold mb-3 text-shadow">User Centric</h3>
              <p className="text-rich-brown-700/90 text-sm">
                Putting users first with intuitive interfaces and seamless experiences.
              </p>
            </div>

            {/* Card 4 - Image placeholder */}
            <div className="bg-gradient-to-br from-dark-green-600 to-dark-green-800 rounded-2xl h-64 shadow-strong card-hover texture-overlay flex items-center justify-center">
              <div className="text-center text-beige-100">
                <Sun className="mx-auto mb-2" size={48} />
                <p className="text-sm opacity-80 text-shadow">Forest Scene</p>
              </div>
            </div>

            {/* Card 5 - Brown */}
            <div className="bg-gradient-to-br from-rich-brown-600 to-rich-brown-800 rounded-2xl p-8 shadow-strong card-hover texture-overlay">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Flower className="text-beige-100" size={48} />
              </div>
              <h3 className="text-beige-100 text-2xl font-semibold mb-3 text-shadow">Quality First</h3>
              <p className="text-beige-200/90 text-sm">
                Uncompromising commitment to excellence in every aspect of our work.
              </p>
            </div>

            {/* Card 6 - Light Brown */}
            <div className="bg-gradient-to-br from-light-brown-400 to-light-brown-600 rounded-2xl p-8 shadow-strong card-hover texture-overlay">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <Hexagon className="text-rich-brown-900" size={48} />
              </div>
              <h3 className="text-rich-brown-900 text-2xl font-semibold mb-3 text-shadow">Timely Delivery</h3>
              <p className="text-rich-brown-700/90 text-sm">
                Meeting deadlines without sacrificing quality or attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gradient-to-t from-dark-teal-900 to-dark-teal-800 text-center texture-overlay">
        <p className="text-beige-200 text-lg text-shadow">© 2024 Rennale Renuelly. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
