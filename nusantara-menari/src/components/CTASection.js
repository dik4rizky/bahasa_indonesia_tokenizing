import React from 'react';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-blue-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Siap Bergabung dengan Nusantara Menari?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Jadilah bagian dari gerakan pelestarian budaya Indonesia. 
            Unggah video tarianmu dan raih poin untuk menjadi penari terbaik!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-10 py-4 bg-secondary text-gray-800 rounded-lg hover:bg-opacity-90 transition-all duration-300 font-bold text-lg shadow-2xl transform hover:scale-105">
              Daftar Sekarang
            </button>
            <button className="px-10 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary transition-all duration-300 font-bold text-lg shadow-2xl transform hover:scale-105">
              Masuk
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-white/80">Tarian Tradisional</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-white/80">Penari Aktif</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-white/80">Video Tarian</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
