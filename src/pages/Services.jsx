import React from 'react';
import { Palette, Layout, Smartphone, Globe, Search, Zap, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Brand Identity',
      description: 'Create a memorable brand that resonates with your audience and stands out from the competition.',
      features: ['Logo Design', 'Color Palette', 'Typography', 'Brand Guidelines'],
      color: 'bg-dark-teal',
    },
    {
      icon: Layout,
      title: 'Web Design',
      description: 'Beautiful, responsive websites that provide exceptional user experiences across all devices.',
      features: ['UI/UX Design', 'Responsive Layouts', 'Wireframing', 'Prototyping'],
      color: 'bg-rich-brown',
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Intuitive mobile applications designed for optimal performance and user engagement.',
      features: ['iOS & Android', 'User Testing', 'App Store Optimization', 'Maintenance'],
      color: 'bg-dark-green',
    },
    {
      icon: Globe,
      title: 'Digital Marketing',
      description: 'Strategic marketing solutions to increase your online presence and drive growth.',
      features: ['SEO', 'Social Media', 'Content Strategy', 'Analytics'],
      color: 'bg-light-brown',
    },
    {
      icon: Search,
      title: 'Research & Strategy',
      description: 'Data-driven insights to inform design decisions and business strategies.',
      features: ['Market Research', 'User Research', 'Competitor Analysis', 'Strategy Development'],
      color: 'bg-dark-teal',
    },
    {
      icon: Zap,
      title: 'Consulting',
      description: 'Expert guidance to help you achieve your design and business goals.',
      features: ['Design Audits', 'Process Improvement', 'Team Training', 'Ongoing Support'],
      color: 'bg-rich-brown',
    },
  ];

  const process = [
    { step: '01', title: 'Discovery', description: 'We learn about your business, goals, and target audience.' },
    { step: '02', title: 'Strategy', description: 'We develop a comprehensive plan tailored to your needs.' },
    { step: '03', title: 'Design', description: 'We create beautiful, functional designs that bring your vision to life.' },
    { step: '04', title: 'Development', description: 'We build your solution using the latest technologies.' },
    { step: '05', title: 'Testing', description: 'We rigorously test to ensure quality and performance.' },
    { step: '06', title: 'Launch', description: 'We launch your project and provide ongoing support.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-green-100 via-soft-green-200 to-dark-green-100 texture-overlay pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-teal-700 via-dark-teal-600 to-rich-brown-700 opacity-90 texture-overlay"></div>
        <div className="relative z-10 container mx-auto text-center text-beige">
          <h1 className="text-5xl font-bold mb-6 text-shadow-lg">Our Services</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Comprehensive design solutions tailored to your unique needs and goals.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`${service.color} rounded-2xl p-8 shadow-strong card-hover texture-overlay`}>
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center shadow-soft">
                  <service.icon className="text-beige-100" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-beige-100 mb-4 text-shadow">{service.title}</h3>
                <p className="text-beige-200/90 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-beige-200/90 text-sm">
                      <CheckCircle size={16} className="mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-200 to-soft-green-300 texture-overlay">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-teal-800 mb-12 text-shadow">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-beige-50 rounded-2xl p-6 shadow-medium card-hover texture-overlay">
                <div className="text-4xl font-bold text-dark-teal-600/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-dark-teal-800 mb-2 text-shadow-sm">{item.title}</h3>
                <p className="text-gray-700 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-300 to-soft-green-100 texture-overlay">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-dark-teal-700 via-dark-teal-600 to-dark-teal-800 rounded-3xl p-12 shadow-strong texture-overlay text-center">
            <h2 className="text-4xl font-bold text-beige-100 mb-4 text-shadow-lg">Ready to Get Started?</h2>
            <p className="text-beige-200/90 mb-8 max-w-2xl mx-auto">
              Let's work together to bring your vision to life. Contact us today to discuss your project.
            </p>
            <button className="bg-gradient-to-r from-beige-200 to-beige-300 text-dark-teal-900 px-8 py-3 rounded-full font-semibold text-lg shadow-strong hover:shadow-glow transition-all transform hover:-translate-y-1 inline-flex items-center">
              Get in Touch
              <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
