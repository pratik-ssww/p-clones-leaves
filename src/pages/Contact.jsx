import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'info@rennale.com' },
    { icon: Phone, title: 'Phone', value: '+1 234 567 890' },
    { icon: MapPin, title: 'Address', value: '123 Nature Street, Green City' },
    { icon: Clock, title: 'Hours', value: 'Mon - Fri: 9AM - 6PM' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-green-100 via-soft-green-200 to-dark-green-100 texture-overlay pt-16">
      {/* Hero Section */}
      <section className="relative py-20 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-teal-700 via-dark-teal-600 to-rich-brown-700 opacity-90 texture-overlay"></div>
        <div className="relative z-10 container mx-auto text-center text-beige">
          <h1 className="text-5xl font-bold mb-6 text-shadow-lg">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Have a project in mind? We'd love to hear from you. Let's create something amazing together.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-100 to-soft-green-200 texture-overlay">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-dark-teal-700 via-dark-teal-600 to-dark-teal-800 rounded-3xl p-8 shadow-strong texture-overlay">
                <h2 className="text-3xl font-bold text-beige-100 mb-6 text-shadow">Get in Touch</h2>
                <p className="text-beige-200/90 mb-8">
                  We're here to help with your design needs. Reach out to us through any of the channels below.
                </p>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-beige-200 to-beige-300/20 rounded-full flex items-center justify-center shadow-soft">
                        <info.icon className="text-beige-100" size={24} />
                      </div>
                      <div>
                        <div className="text-beige-200/60 text-sm">{info.title}</div>
                        <div className="text-beige-100 font-semibold">{info.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-rich-brown-700 via-rich-brown-600 to-rich-brown-800 rounded-3xl p-8 shadow-strong texture-overlay">
                <h3 className="text-2xl font-bold text-beige-100 mb-4 text-shadow">Office Location</h3>
                <div className="bg-gradient-to-br from-beige-200/10 to-beige-300/10 rounded-2xl h-48 flex items-center justify-center">
                  <div className="text-center text-beige-100">
                    <MapPin size={48} className="mx-auto mb-2" />
                    <p className="text-sm text-shadow-sm">Interactive Map</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-white to-beige-50 rounded-3xl p-8 shadow-medium texture-overlay">
              <h2 className="text-3xl font-bold text-dark-teal-800 mb-6 text-shadow">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-dark-teal-800 font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-dark-teal-600 focus:outline-none transition-colors shadow-soft"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-dark-teal-800 font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-dark-teal-600 focus:outline-none transition-colors shadow-soft"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-dark-teal-800 font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-dark-teal-600 focus:outline-none transition-colors shadow-soft"
                    placeholder="Project inquiry"
                  />
                </div>
                <div>
                  <label className="block text-dark-teal-800 font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-dark-teal-600 focus:outline-none transition-colors resize-none shadow-soft"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-dark-teal-700 to-dark-teal-800 text-beige-100 px-8 py-4 rounded-xl font-semibold text-lg shadow-strong hover:shadow-glow transition-all transform hover:-translate-y-1 inline-flex items-center justify-center"
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-8 bg-gradient-to-b from-soft-green-200 to-soft-green-300 texture-overlay">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-teal-800 mb-12 text-shadow">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white to-beige-50 rounded-2xl p-6 shadow-medium card-hover texture-overlay">
              <div className="flex items-start space-x-4">
                <MessageSquare className="text-dark-teal-700 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-dark-teal-800 mb-2 text-shadow-sm">What services do you offer?</h3>
                  <p className="text-gray-700 text-sm">We offer brand identity, web design, mobile apps, digital marketing, and consulting services.</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-white to-beige-50 rounded-2xl p-6 shadow-medium card-hover texture-overlay">
              <div className="flex items-start space-x-4">
                <MessageSquare className="text-dark-teal-700 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-dark-teal-800 mb-2 text-shadow-sm">How long does a project take?</h3>
                  <p className="text-gray-700 text-sm">Project timelines vary based on scope, typically ranging from 2-8 weeks.</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-white to-beige-50 rounded-2xl p-6 shadow-medium card-hover texture-overlay">
              <div className="flex items-start space-x-4">
                <MessageSquare className="text-dark-teal-700 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-dark-teal-800 mb-2 text-shadow-sm">What is your pricing structure?</h3>
                  <p className="text-gray-700 text-sm">We offer competitive pricing based on project requirements. Contact us for a quote.</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-white to-beige-50 rounded-2xl p-6 shadow-medium card-hover texture-overlay">
              <div className="flex items-start space-x-4">
                <MessageSquare className="text-dark-teal-700 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-dark-teal-800 mb-2 text-shadow-sm">Do you offer ongoing support?</h3>
                  <p className="text-gray-700 text-sm">Yes, we provide maintenance and support packages for all our projects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
