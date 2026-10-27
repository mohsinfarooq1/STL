import React from 'react';
import { Sparkles } from 'lucide-react';

interface EasyReadGuideProps {
  onOpenReferral: () => void;
}

export const EasyReadGuide: React.FC<EasyReadGuideProps> = ({ onOpenReferral }) => {
  const cards = [
    {
      title: 'Friendly Staff Who Care',
      text: 'The same friendly carers come to help you every day so you always know who is visiting.',
      image: '/src/assets/images/easy_read_friendly_care_1793108162969.jpg',
      alt: 'Illustration of care support worker helping a person'
    },
    {
      title: 'Safe and Happy at Home',
      text: 'We help you with cooking, keeping your home nice and clean, and living independently.',
      image: '/src/assets/images/easy_read_happy_home_1793108162625.jpg',
      alt: 'Illustration of happy person waving from home'
    },
    {
      title: 'Fun Activities & Swimming',
      text: 'Go swimming at the leisure centre, visit the shops, meet friends, and do hobbies you enjoy.',
      image: '/src/assets/images/easy_read_activities_fun_1793108163820.jpg',
      alt: 'Illustration of swimming and fun community activities'
    },
    {
      title: 'We Listen to Your Voice',
      text: 'You make the choices. We listen to what you want and give you choices every day.',
      image: '/src/assets/images/easy_read_listening_voice_1793108163430.jpg',
      alt: 'Illustration of two people talking with speech bubble'
    }
  ];

  return (
    <section className="bg-amber-50/90 border-b-2 border-amber-300 py-8 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-200">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Banner Title */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Easy Read: How We Help You
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                Simple words and clear pictures to explain our support.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenReferral}
            className="px-4 py-2 bg-[#0A3679] hover:bg-[#082a5e] text-white text-xs sm:text-sm font-bold rounded-lg shadow-xs cursor-pointer"
          >
            Talk to Us / Ask for Support
          </button>
        </div>

        {/* 4 Easy Read Cards with Easy-on-the-i style illustrations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c) => (
            <div 
              key={c.title}
              className="bg-white rounded-xl border-2 border-amber-200 p-4 flex flex-col justify-between space-y-3 shadow-xs hover:border-amber-400 transition-all"
            >
              <div className="w-full aspect-square rounded-lg overflow-hidden border border-slate-100 bg-slate-50">
                <img
                  src={c.image}
                  alt={c.alt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {c.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {c.text}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
