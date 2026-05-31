import React, { useState } from 'react';
import { Filter, ExternalLink, Heart, Eye, Leaf, Flower, TreePine, Sun } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [liked, setLiked] = useState({});

  const projects = [
    {
      id: 1,
      title: 'Eco Brand Identity',
      category: 'branding',
      image: 'bg-gradient-to-br from-green-400 to-green-600',
      icon: Leaf,
      description: 'Complete brand identity for an eco-friendly startup.',
    },
    {
      id: 2,
      title: 'Nature App UI',
      category: 'mobile',
      image: 'bg-gradient-to-br from-teal-400 to-teal-600',
      icon: Flower,
      description: 'Mobile app design for nature enthusiasts.',
    },
    {
      id: 3,
      title: 'Forest Website',
      category: 'web',
      image: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
      icon: TreePine,
      description: 'Corporate website for a forestry company.',
    },
    {
      id: 4,
      title: 'Solar Dashboard',
      category: 'web',
      image: 'bg-gradient-to-br from-amber-400 to-amber-600',
      icon: Sun,
      description: 'Dashboard design for solar energy monitoring.',
    },
    {
      id: 5,
      title: 'Green Packaging',
      category: 'branding',
      image: 'bg-gradient-to-br from-lime-400 to-lime-600',
      icon: Leaf,
      description: 'Sustainable packaging design for organic products.',
    },
    {
      id: 6,
      title: 'Wellness App',
      category: 'mobile',
      image: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
      icon: Flower,
      description: 'Health and wellness mobile application.',
    },
    {
      id: 7,
      title: 'Garden E-commerce',
      category: 'web',
      image: 'bg-gradient-to-br from-green-500 to-green-700',
      icon: TreePine,
      description: 'E-commerce platform for garden supplies.',
    },
    {
      id: 8,
      title: 'Organic Brand',
      category: 'branding',
      image: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
      icon: Leaf,
      description: 'Brand identity for organic food company.',
    },
    {
      id: 9,
      title: 'Fitness Tracker',
      category: 'mobile',
      image: 'bg-gradient-to-br from-orange-400 to-orange-600',
      icon: Flower,
      description: 'Fitness tracking mobile application.',
    },
  ];

  const categories = ['all', 'branding', 'web', 'mobile'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const toggleLike = (id) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-green-100 via-soft-green-200 to-dark-green-100 texture-overlay pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-teal-700 via-dark-teal-600 to-rich-brown-700 opacity-90 texture-overlay"></div>
        <div className="relative z-10 container mx-auto text-center text-beige">
          <h1 className="text-5xl font-bold mb-6 text-shadow-lg">Our Portfolio</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Explore our collection of creative projects that showcase our passion for design and innovation.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === category
                    ? 'bg-dark-teal-700 text-beige-100 shadow-strong'
                    : 'bg-gradient-to-br from-white to-beige-50 text-dark-teal-800 hover:bg-dark-teal-700 hover:text-beige-100 shadow-soft'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-8 px-8 bg-gradient-to-b from-soft-green-200 to-soft-green-300 texture-overlay">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group relative bg-gradient-to-br from-white to-beige-50 rounded-2xl overflow-hidden shadow-medium card-hover texture-overlay">
                <div className={`${project.image} h-64 flex items-center justify-center`}>
                  <project.icon className="text-white/80" size={64} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark-teal-800 mb-2 text-shadow-sm">{project.title}</h3>
                  <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-dark-teal-600/60 uppercase">
                      {project.category}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => toggleLike(project.id)}
                        className={`p-2 rounded-full transition-colors shadow-soft ${
                          liked[project.id] ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Heart size={20} fill={liked[project.id] ? 'currentColor' : 'none'} />
                      </button>
                      <button className="p-2 bg-dark-teal-700 text-beige-100 rounded-full hover:bg-rich-brown-700 transition-colors shadow-soft">
                        <Eye size={20} />
                      </button>
                      <button className="p-2 bg-dark-teal-700 text-beige-100 rounded-full hover:bg-rich-brown-700 transition-colors shadow-soft">
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-300 to-soft-green-100 texture-overlay">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-rich-brown-700 via-rich-brown-600 to-rich-brown-800 rounded-3xl p-12 shadow-strong texture-overlay">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold text-beige-100 mb-2 text-shadow-lg">150+</div>
                <div className="text-beige-200/90">Projects Completed</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-beige-100 mb-2 text-shadow-lg">50+</div>
                <div className="text-beige-200/90">Happy Clients</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-beige-100 mb-2 text-shadow-lg">25+</div>
                <div className="text-beige-200/90">Awards Won</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-beige-100 mb-2 text-shadow-lg">4</div>
                <div className="text-beige-200/90">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-dark-teal-700 via-dark-teal-600 to-dark-teal-800 rounded-3xl p-12 shadow-strong texture-overlay text-center">
            <h2 className="text-4xl font-bold text-beige-100 mb-4 text-shadow-lg">Have a Project in Mind?</h2>
            <p className="text-beige-200/90 mb-8 max-w-2xl mx-auto">
              Let's work together to bring your vision to life. Contact us today to discuss your project.
            </p>
            <button className="bg-gradient-to-r from-beige-200 to-beige-300 text-dark-teal-900 px-8 py-3 rounded-full font-semibold text-lg shadow-strong hover:shadow-glow transition-all transform hover:-translate-y-1">
              Start a Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
