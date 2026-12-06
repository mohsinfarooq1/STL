import React from 'react';
import { motion } from 'motion/react';
import { BookOpenCheck } from 'lucide-react';
import {
  easyReadFriendlyCare,
  easyReadHappyHome,
  easyReadActivitiesFun,
  easyReadListeningVoice
} from '../assets/images';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';

interface EasyReadGuideProps {
  onOpenReferral: () => void;
}

export const EasyReadGuide: React.FC<EasyReadGuideProps> = ({ onOpenReferral }) => {
  const cards = [
    {
      title: 'Friendly Staff Who Care',
      text: 'The same friendly carers come to help you every day so you always know who is visiting.',
      image: easyReadFriendlyCare,
      fallback: './assets/images/easy_read_friendly_care_1793108162969.jpg',
      alt: 'Illustration of care support worker helping a person'
    },
    {
      title: 'Safe and Happy at Home',
      text: 'We help you with cooking, keeping your home nice and clean, and living independently.',
      image: easyReadHappyHome,
      fallback: './assets/images/easy_read_happy_home_1793108162625.jpg',
      alt: 'Illustration of happy person waving from home'
    },
    {
      title: 'Fun Activities & Swimming',
      text: 'Go swimming at the leisure centre, visit the shops, meet friends, and do hobbies you enjoy.',
      image: easyReadActivitiesFun,
      fallback: './assets/images/easy_read_activities_fun_1793108163820.jpg',
      alt: 'Illustration of swimming and fun community activities'
    },
    {
      title: 'We Listen to Your Voice',
      text: 'You make the choices. We listen to what you want and give you choices every day.',
      image: easyReadListeningVoice,
      fallback: './assets/images/easy_read_listening_voice_1793108163430.jpg',
      alt: 'Illustration of two people talking with speech bubble'
    }
  ];

  return (
    <section className="bg-[#FFFBEB] border-b border-amber-300/80 py-9 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Banner Title */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--marigold)] flex items-center justify-center text-white shadow-2xs shrink-0">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Easy Read: How We Help You
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-0.5">
                Simple words and clear pictures to explain our support.
              </p>
            </div>
          </div>

          <Button type="button" onClick={onOpenReferral}>
            Talk to Us / Ask for Support
          </Button>
        </div>

        {/* 4 Easy Read Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="flex"
            >
              <Card className="w-full border-amber-300/70 p-4 justify-between gap-3 hover:border-amber-400 hover:shadow-md transition-all">
                <div className="w-full aspect-square rounded-lg overflow-hidden border border-border bg-secondary">
                  <img
                    src={c.image}
                    alt={c.alt}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      if (c.fallback) {
                        e.currentTarget.src = c.fallback;
                      }
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {c.text}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
