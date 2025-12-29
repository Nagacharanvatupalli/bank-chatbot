
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import Features from './components/Features';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import LoginModal from './components/LoginModal';
import { UserRole, Language } from './types';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(null);
  const [lang, setLang] = useState<Language>('en');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [initialBotQuery, setInitialBotQuery] = useState<string | null>(null);

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setRole(null);
    setInitialBotQuery(null);
  };

  const handleFeatureClick = (featureId: string) => {
    let query = "";
    let targetRole: UserRole = 'client';

    switch(featureId) {
      case 'instant-info':
        query = lang === 'hi' ? "नमस्ते, मैं खाता प्रकारों, केवाईसी प्रक्रिया और आवश्यक दस्तावेजों के बारे में जानना चाहता हूं।" : 
                lang === 'te' ? "నమస్కారం, నేను బ్యాంక్ ఖాతా రకాలు, KYC ప్రక్రియ మరియు అవసరమైన పత్రాల గురించి తెలుసుకోవాలనుకుంటున్నాను." :
                "Hello, I'd like to learn about bank account types, the KYC process, and required documents.";
        targetRole = 'client';
        break;
      case 'staff-training':
        query = lang === 'hi' ? "प्रशिक्षण मोड सक्रिय करें। कृपया मानक शाखा कार्यप्रवाह समझाएं।" :
                lang === 'te' ? "శిక్షణా మోడ్‌ను ప్రారంభించండి. దయచేసి ప్రామాణిక శాఖ వర్క్ ఫ్లోలను వివరించండి." :
                "Activate training mode. Please explain standard branch workflows.";
        targetRole = 'staff';
        break;
      case 'voice-multi':
        query = lang === 'hi' ? "मैं आवाज सहायक का उपयोग कैसे करूं?" :
                lang === 'te' ? "నేను వాయిస్ అసిస్టెంట్‌ని ఎలా ఉపయోగించాలి?" :
                "How do I use the voice assistant?";
        targetRole = 'client';
        break;
    }

    setInitialBotQuery(query);

    if (!role) {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-slate-50">
      <Header 
        lang={lang} 
        setLang={setLang} 
        onLoginClick={() => {
          setInitialBotQuery(null);
          setIsLoginModalOpen(true);
        }}
        onLogout={handleLogout}
        currentRole={role}
      />
      
      <main className="flex-grow">
        <HeroCarousel lang={lang} />
        <Features lang={lang} onFeatureClick={handleFeatureClick} />
        
        <section id="about" className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We aim to provide transparent and accessible banking information to everyone. Our AI-powered assistant is here to guide you through complex banking workflows with ease.
            </p>
          </div>
        </section>
      </main>

      <Footer lang={lang} />

      {isLoginModalOpen && (
        <LoginModal 
          lang={lang} 
          onClose={() => setIsLoginModalOpen(false)} 
          onLogin={handleLogin} 
        />
      )}

      {role && (
        <Chatbot 
          lang={lang} 
          role={role} 
          initialQuery={initialBotQuery} 
          onClearInitialQuery={() => setInitialBotQuery(null)}
        />
      )}
    </div>
  );
};

export default App;
