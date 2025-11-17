import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">Nusantara Menari</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="px-6 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-300 font-semibold">
              Masuk
            </button>
            <button className="px-6 py-2 bg-secondary text-gray-800 rounded-lg hover:bg-opacity-90 transition-all duration-300 font-semibold shadow-md">
              Daftar
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
