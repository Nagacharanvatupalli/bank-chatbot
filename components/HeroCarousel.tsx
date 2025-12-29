
import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface HeroCarouselProps {
  lang: Language;
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: t.heroAccountTitle,
      desc: t.heroAccountDesc,
      image: 'https://picsum.photos/seed/bank1/1600/600',
      color: 'bg-blue-600'
    },
    {
      title: t.heroInsuranceTitle,
      desc: t.heroInsuranceDesc,
      image: 'https://picsum.photos/seed/bank2/1600/600',
      color: 'bg-indigo-600'
    },
    {
      title: t.heroLoanTitle,
      desc: t.heroLoanDesc,
      image: 'https://picsum.photos/seed/bank3/1600/600',
      color: 'bg-emerald-600'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[400px] md:h-[600px] overflow-hidden bg-slate-900">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover opacity-60 scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-xl text-white">
              <span className={`${slide.color} px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block shadow-lg`}>
                Featured Offering
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-md">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
                {slide.desc}
              </p>
              <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-all shadow-xl hover:-translate-y-1">
                Learn More
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === currentSlide ? 'bg-white w-8' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
