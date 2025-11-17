import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-secondary mb-2">Nusantara Menari</h3>
          <p className="text-gray-400 mb-4">Melestarikan budaya melalui tarian</p>
          <div className="flex justify-center space-x-6 mb-4">
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300">
              Tentang Kami
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300">
              Kontak
            </a>
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors duration-300">
              Kebijakan Privasi
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 Nusantara Menari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
