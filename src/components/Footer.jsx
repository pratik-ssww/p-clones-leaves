import React from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-teal text-beige py-12">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="text-beige" size={28} />
              <span className="text-xl font-bold">Rennale</span>
            </div>
            <p className="text-sm opacity-80">
              Creating beautiful, sustainable designs inspired by nature.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="/" className="hover:text-light-beige">Home</a></li>
              <li><a href="/about" className="hover:text-light-beige">About</a></li>
              <li><a href="/services" className="hover:text-light-beige">Services</a></li>
              <li><a href="/portfolio" className="hover:text-light-beige">Portfolio</a></li>
              <li><a href="/contact" className="hover:text-light-beige">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <span>info@rennale.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+1 234 567 890</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>123 Nature Street</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-light-beige"><Facebook size={24} /></a>
              <a href="#" className="hover:text-light-beige"><Twitter size={24} /></a>
              <a href="#" className="hover:text-light-beige"><Instagram size={24} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-beige/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>© 2024 Rennale Renuelly. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
