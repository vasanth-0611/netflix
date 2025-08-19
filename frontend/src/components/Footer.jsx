import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    ['FAQ', 'Help Centre', 'Account', 'Media Centre'],
    ['Investor Relations', 'Jobs', 'Ways to Watch', 'Terms of Use'],
    ['Privacy', 'Cookie Preferences', 'Corporate Information', 'Contact Us'],
    ['Speed Test', 'Legal Notices', 'Only on Netflix']
  ];

  return (
    <footer className="bg-black text-gray-400 px-4 lg:px-16 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Social Icons */}
        <div className="flex space-x-6 mb-8">
          <Facebook className="w-6 h-6 hover:text-white cursor-pointer transition-colors" />
          <Instagram className="w-6 h-6 hover:text-white cursor-pointer transition-colors" />
          <Twitter className="w-6 h-6 hover:text-white cursor-pointer transition-colors" />
          <Youtube className="w-6 h-6 hover:text-white cursor-pointer transition-colors" />
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {footerLinks.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-3">
              {column.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-sm hover:text-white transition-colors cursor-pointer"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Service Code Button */}
        <button className="border border-gray-600 text-gray-400 px-4 py-2 text-sm mb-6 hover:text-white hover:border-gray-400 transition-colors">
          Service Code
        </button>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © 1997-2025 Netflix, Inc.
        </p>
      </div>
    </footer>
  );
};

export default Footer;