import React from 'react';
import { Users, Award, Target, Heart, Leaf, Sprout } from 'lucide-react';

const About = () => {
  const team = [
    { name: 'Sarah Johnson', role: 'Founder & CEO', icon: Users },
    { name: 'Michael Chen', role: 'Creative Director', icon: Award },
    { name: 'Emily Davis', role: 'Lead Designer', icon: Target },
    { name: 'David Wilson', role: 'Sustainability Expert', icon: Heart },
  ];

  const values = [
    { icon: Leaf, title: 'Sustainability', description: 'We prioritize eco-friendly practices in all our designs.' },
    { icon: Sprout, title: 'Growth', description: 'Continuous improvement and learning drive our success.' },
    { icon: Heart, title: 'Passion', description: 'We love what we do and it shows in our work.' },
    { icon: Award, title: 'Excellence', description: 'Quality and attention to detail are our standards.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-green-100 via-soft-green-200 to-dark-green-100 texture-overlay pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-teal-700 via-dark-teal-600 to-rich-brown-700 opacity-90 texture-overlay"></div>
        <div className="absolute top-10 right-20 text-green-300 opacity-30">
          <Leaf size={120} className="transform rotate-45" />
        </div>
        <div className="relative z-10 container mx-auto text-center text-beige">
          <h1 className="text-5xl font-bold mb-6 text-shadow-lg">About Us</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            We are a team of passionate designers dedicated to creating beautiful, sustainable solutions inspired by nature.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-dark-teal-700 via-dark-teal-600 to-dark-teal-800 rounded-3xl p-8 shadow-strong texture-overlay">
              <h2 className="text-3xl font-bold text-beige-100 mb-4 text-shadow">Our Story</h2>
              <p className="text-beige-200/90 mb-4">
                Founded in 2020, Rennale Renuelly started with a simple vision: to bring the beauty of nature into modern design.
              </p>
              <p className="text-beige-200/90 mb-4">
                Our journey began in a small studio where we experimented with organic shapes and natural color palettes.
              </p>
              <p className="text-beige-200/90">
                Today, we've grown into a full-service design agency, but our commitment to nature-inspired creativity remains unchanged.
              </p>
            </div>
            <div className="bg-gradient-to-br from-rich-brown-700 via-rich-brown-600 to-rich-brown-800 rounded-3xl p-8 shadow-strong texture-overlay">
              <h2 className="text-3xl font-bold text-beige-100 mb-4 text-shadow">Our Mission</h2>
              <p className="text-beige-200/90 mb-4">
                To create designs that not only look beautiful but also contribute to a more sustainable future.
              </p>
              <p className="text-beige-200/90 mb-4">
                We believe that great design should be accessible, ethical, and environmentally conscious.
              </p>
              <p className="text-beige-200/90">
                Every project we undertake is an opportunity to make a positive impact on the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-200 to-soft-green-300 texture-overlay">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-teal-800 mb-12 text-shadow">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-beige-50 rounded-2xl p-6 shadow-medium card-hover texture-overlay">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-dark-teal-600 to-dark-teal-700 rounded-full flex items-center justify-center shadow-soft">
                  <value.icon className="text-beige-100" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-dark-teal-800 text-center mb-2 text-shadow-sm">{value.title}</h3>
                <p className="text-gray-700 text-center text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-300 to-soft-green-100 texture-overlay">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-teal-800 mb-12 text-shadow">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-gradient-to-br from-dark-green-600 to-dark-green-800 rounded-2xl p-6 shadow-strong card-hover texture-overlay text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-beige-200 to-beige-300 rounded-full flex items-center justify-center shadow-soft">
                  <member.icon className="text-dark-teal-800" size={40} />
                </div>
                <h3 className="text-xl font-semibold text-beige-100 mb-1 text-shadow">{member.name}</h3>
                <p className="text-beige-200/90 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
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
                <div className="text-5xl font-bold text-beige-100 mb-2 text-shadow-lg">15</div>
                <div className="text-beige-200/90">Team Members</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-beige-100 mb-2 text-shadow-lg">4</div>
                <div className="text-beige-200/90">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
