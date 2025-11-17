import React from 'react';

const HeroSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-secondary/10 to-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Nusantara Menari
          </h2>
          <p className="text-2xl text-primary font-semibold mb-8 italic">
            "Mari menari untuk kelestarian budaya negeri"
          </p>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              Platform digital yang menghubungkan generasi muda dengan kekayaan tarian tradisional Indonesia. 
              Bergabunglah dengan ribuan penari lainnya dalam melestarikan warisan budaya bangsa melalui 
              gerakan, video, dan komunitas yang penuh semangat.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🎭</div>
              <h3 className="text-xl font-bold text-primary mb-2">500+ Tarian</h3>
              <p className="text-gray-600">Koleksi lengkap tarian dari seluruh nusantara</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold text-primary mb-2">10,000+ Penari</h3>
              <p className="text-gray-600">Komunitas penari aktif dari berbagai daerah</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-primary mb-2">Kompetisi Rutin</h3>
              <p className="text-gray-600">Ajang unjuk kebolehan dan apresiasi budaya</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
