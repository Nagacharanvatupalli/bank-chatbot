
import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface FeaturesProps {
  lang: Language;
  onFeatureClick: (featureId: string) => void;
}

const Features: React.FC<FeaturesProps> = ({ lang, onFeatureClick }) => {
  const t = TRANSLATIONS[lang];

  const features = [
    {
      id: 'instant-info',
      title: t.feature1Title,
      desc: t.feature1Desc,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      cta: lang === 'hi' ? 'अभी शुरू करें' : lang === 'te' ? 'ఇప్పుడే ప్రారంభించండి' : 'Get Started'
    },
    {
      id: 'staff-training',
      title: t.feature2Title,
      desc: t.feature2Desc,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      cta: lang === 'hi' ? 'प्रशिक्षण पोर्टल' : lang === 'te' ? 'శిక్షణ పోర్టల్' : 'Training Portal'
    },
    {
      id: 'voice-multi',
      title: t.feature3Title,
      desc: t.feature3Desc,
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      ),
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      cta: lang === 'hi' ? 'आवाज मोड' : lang === 'te' ? 'వాయిస్ మోడ్' : 'Voice Mode'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">{t.featuresTitle}</h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <div key={i} className="group p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:shadow-2xl transition-all duration-300 flex flex-col">
              <div className={`${f.bg} ${f.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg mb-8 flex-grow">
                {f.desc}
              </p>
              <button 
                onClick={() => onFeatureClick(f.id)}
                className={`w-full py-3 rounded-xl font-bold transition-all border-2 ${
                  f.id === 'instant-info' ? 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white' :
                  f.id === 'staff-training' ? 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white' :
                  'border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white'
                }`}
              >
                {f.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
