import React, { useState } from 'react';
import { videoData } from '../data/mockData';

const CarouselSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === videoData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? videoData.length - 1 : prevIndex - 1
    );
  };

  const getVisibleVideos = () => {
    const videos = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % videoData.length;
      videos.push(videoData[index]);
    }
    return videos;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Video Tarian Terpopuler
        </h2>
        
        <div className="relative">
          <div className="flex items-center justify-center space-x-6">
            <button
              onClick={prevSlide}
              className="absolute left-0 z-10 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/80 transition-all duration-300 transform hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-16">
              {getVisibleVideos().map((video, index) => (
                <div
                  key={video.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.danceName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg">{video.danceName}</h3>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between group"
                    >
                      <span className="text-primary font-semibold group-hover:text-secondary transition-colors duration-300">
                        {video.username}
                      </span>
                      <span className="text-xs bg-secondary text-gray-800 px-3 py-1 rounded-full font-semibold">
                        {video.platform === 'tiktok' ? 'TikTok' : 'Instagram'}
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="absolute right-0 z-10 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/80 transition-all duration-300 transform hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {videoData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarouselSection;
