import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#5c8374] bg-new-texture bg-blend-overlay text-beige-100 font-sans relative overflow-x-hidden">
        
        {/* Global Animated Scattered & Blurred Leaves */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <img src="/src/assets/leaf_1.png" alt="" className="absolute top-[10%] -right-[5%] w-48 opacity-60 blur-[3px] animate-float-1 transform -rotate-12 mix-blend-multiply" />
          <img src="/src/assets/leaf_2.png" alt="" className="absolute top-[35%] right-[10%] w-64 opacity-50 blur-md animate-float-2 mix-blend-multiply" />
          <img src="/src/assets/leaf_3.png" alt="" className="absolute top-[70%] right-[15%] w-72 opacity-70 blur-sm animate-float-3 transform rotate-45 mix-blend-multiply" />
          <img src="/src/assets/leaf_4.png" alt="" className="absolute bottom-[-10%] right-[30%] w-56 opacity-60 blur-md animate-float-1 transform rotate-90 mix-blend-multiply" />
          
          <img src="/src/assets/leaf_1.png" alt="" className="absolute top-[50%] left-[5%] w-40 opacity-40 blur-lg animate-float-2 transform rotate-[160deg] mix-blend-multiply" />
          <img src="/src/assets/leaf_2.png" alt="" className="absolute top-[15%] -left-[5%] w-32 opacity-30 blur-sm animate-float-3 transform -rotate-45 mix-blend-multiply" />
          <img src="/src/assets/leaf_3.png" alt="" className="absolute bottom-[20%] left-[10%] w-48 opacity-50 blur-[4px] animate-float-1 transform rotate-12 mix-blend-multiply" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
