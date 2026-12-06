import React, { useMemo } from 'react';
import {
  Heart,
  Sparkles,
  MessageSquareText,
  Palette,
  Compass,
  Users
} from 'lucide-react';
import {
  photoValueEventStage,
  photoValueThreeFriendsHome,
  photoValueCafeIndependence,
  photoValueParkBubbles,
  photoCelebrationStars,
  photoMainCivicEvent
} from '../assets/photos';
import StickyContentWrapper, { type StickyContentItem } from './ui/sticky-content-wrapper';
import { TextGenerateEffect } from './ui/text-generate-effect';

interface HeroSectionProps {
  onNavigate: (page: 'home' | 'values' | 'case-studies' | 'feedback' | 'why-choose-us' | 'working-with-us' | 'faq' | 'about' | 'contact') => void;
  onOpenReferral?: () => void;
  easyRead: boolean;
}

export interface ValueItem {
  id: string;
  index: number;
  numberLabel: string;
  title: string;
  headlineSentence: string;
  easyTitle: string;
  easyHeadlineSentence: string;
  subtitle: string;
  easySubtitle: string;
  description: string;
  easyDescription: string;
  bullets: string[];
  easyBullets: string[];
  image: string;
  fallbackImage: string;
  imageAlt: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

export const SUPPORT_TO_LEAD_VALUES: ValueItem[] = [
  {
    id: 'putting-people-first',
    index: 0,
    numberLabel: '1',
    title: 'Putting People First',
    headlineSentence: 'We put people first in every single decision we make.',
    easyTitle: 'Putting You First',
    easyHeadlineSentence: 'You are number one in everything we do.',
    subtitle: 'Every individual is of equal worth with an inherent right to respect and dignity.',
    easySubtitle: 'We listen to what makes you happy',
    description: 'We listen deeply to each person’s wishes, cultural identity, and daily preferences. Support is co-produced and tailored to what truly matters to you in your own home.',
    easyDescription: 'Our friendly carers listen to what you want. We help you live life your way, celebrating every happy moment.',
    bullets: [
      'Personalised support plans co-created directly with you and your family',
      'Respect for cultural heritage, faith, and personal beliefs',
      'Permanent familiar teams matched and suited to you'
    ],
    easyBullets: [
      'You tell us what you want to do each day',
      'We respect your culture and family traditions',
      'Support is planned around your wishes'
    ],
    image: photoValueEventStage,
    fallbackImage: './assets/aistudio/WhatsApp_Image_2026-11-12_at_14.11.40_52eca499.jpeg',
    imageAlt: 'Celebrating achievements on stage with dedicated support workers',
    icon: Heart,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50'
  },
  {
    id: 'going-the-extra-mile',
    index: 1,
    numberLabel: '2',
    title: 'Going the Extra Mile',
    headlineSentence: 'We go the extra mile for every person and family we support.',
    easyTitle: 'Going the Extra Mile',
    easyHeadlineSentence: 'We go above and beyond to help you smile.',
    subtitle: 'Above and beyond standard care to protect dignity, warmth, and real outcomes.',
    easySubtitle: 'We treat you with love and extra care',
    description: 'Whether resolving complex housing needs, finding accessible leisure facilities, or celebrating personal milestones, our dedicated staff never settle for the bare minimum.',
    easyDescription: 'Our team does everything we can to make you happy. We help you try new things and celebrate your achievements.',
    bullets: [
      'Proactive solutions that overcome barriers to health, leisure, and home comfort',
      'Dedicated staff who treat you with patience, warmth, and consistency',
      'Celebrating birthdays, milestones, and everyday joys together'
    ],
    easyBullets: [
      'Friendly staff who always care deeply about you',
      'Helping you solve problems and feel safe at home',
      'Celebrating parties, milestones, and happy days together'
    ],
    image: photoValueThreeFriendsHome,
    fallbackImage: './assets/aistudio/WhatsApp_Image_2026-10-28_at_11.05.14__1__09a95f2c.jpeg',
    imageAlt: 'Friends smiling together at home in celebration attire',
    icon: Sparkles,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50'
  },
  {
    id: 'being-transparent',
    index: 2,
    numberLabel: '3',
    title: 'Being Transparent',
    headlineSentence: 'We are transparent, honest, and accountable in all our care practice.',
    easyTitle: 'Being Honest & Open',
    easyHeadlineSentence: 'We are open, honest, and listen to you.',
    subtitle: 'High clinical governance standards paired with approachable, honest communication.',
    easySubtitle: 'Tell us anything and we listen carefully',
    description: 'Our approachable registered management team welcomes questions and feedback, treating every voice with respect, safeguarding rigour, and immediate action.',
    easyDescription: 'If you feel worried, tell us and we listen. We fix things straight away and plan happy activities together.',
    bullets: [
      'Open-door management team always approachable to you and your family',
      'Transparent communication, clinical governance, STOMP reviews, and safeguarding rigour',
      'Continuous reflection and feedback-driven improvements'
    ],
    easyBullets: [
      'Tell us if anything is on your mind and we help',
      'We listen carefully and take you seriously',
      'Our managers are always friendly and happy to speak to you'
    ],
    image: photoValueCafeIndependence,
    fallbackImage: './assets/aistudio/WhatsApp_Image_2026-10-28_at_18.04.06_b8d4ab23.jpeg',
    imageAlt: 'Young man smiling at cafe table enjoying independence',
    icon: MessageSquareText,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50'
  },
  {
    id: 'being-creative',
    index: 3,
    numberLabel: '4',
    title: 'Being Creative',
    headlineSentence: 'We find creative, thoughtful ways to help you build confidence and joy.',
    easyTitle: 'Being Creative & Fun',
    easyHeadlineSentence: 'We find creative ways to do fun activities.',
    subtitle: 'Designing support around individual passions rather than one-size-fits-all routines.',
    easySubtitle: 'Creative activities planned around you',
    description: 'Every person communicates and thrives differently. We build living communication dictionaries, bespoke activity plans, and practical everyday skills that foster confidence.',
    easyDescription: 'You choose where you go, what you eat, and what you wear. We help you learn new skills, try creative hobbies, and feel proud.',
    bullets: [
      'Living communication profiles and accessible Easy Read tools',
      'Community sports, park walks, arts, cafes, and social hobbies built for you',
      'Practical, unhurried skill building inside your kitchen and daily life'
    ],
    easyBullets: [
      'Try arts, music, sports, and fun projects',
      'Learn new skills in your kitchen and home',
      'Creative outings planned around your favourite hobbies'
    ],
    image: photoValueParkBubbles,
    fallbackImage: './assets/aistudio/WhatsApp_Image_2026-10-19_at_13.37.43__1__b3692906.jpeg',
    imageAlt: 'Smiling individual playing with soap bubbles in the park',
    icon: Palette,
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50'
  },
  {
    id: 'being-adaptable',
    index: 4,
    numberLabel: '5',
    title: 'Being Adaptable',
    headlineSentence: 'We stay flexible and adaptable as your health, goals, and routines evolve.',
    easyTitle: 'Being Flexible with You',
    easyHeadlineSentence: 'We change and adapt around your routine.',
    subtitle: 'Responsive domiciliary support that fits your day—not the other way around.',
    easySubtitle: 'Care that fits your day and your mood',
    description: 'As confidence grows or appointments shift, we flex hours, routines, and support intensity seamlessly alongside families and multidisciplinary health teams.',
    easyDescription: 'If you want to change your plans or do something different today, we flex around you. Your care fits your schedule.',
    bullets: [
      'Flexible hours tailored around health appointments, energy levels, and personal plans',
      'Smoothly stepping up or stepping back support as your independence grows',
      'Close coordination with families, social workers, and NHS clinicians'
    ],
    easyBullets: [
      'Support works on your schedule, whenever you need it',
      'We adapt when your plans change or appointments come up',
      'We help you become more independent step-by-step'
    ],
    image: photoCelebrationStars,
    fallbackImage: './assets/aistudio/IMG-20260905-WA0005_16bb88df.jpg',
    imageAlt: 'Celebrating achievements with gold stars and certificates',
    icon: Compass,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50'
  },
  {
    id: 'promoting-inclusion-voice',
    index: 5,
    numberLabel: '6',
    title: 'Promoting Inclusion, Advocating & Giving People a Voice',
    headlineSentence: 'We promote inclusion, advocate for rights, and give every person a voice.',
    easyTitle: 'Your Voice & Community Inclusion',
    easyHeadlineSentence: 'You have a strong voice and great friends.',
    subtitle: 'Empowering adults to live as valued, respected citizens with real choice and control.',
    easySubtitle: 'You decide and speak up for yourself',
    description: 'We stand beside every person as committed advocates for inclusion and equality—ensuring clinicians, councils, and local communities respect their rights and personal voice.',
    easyDescription: 'You have the right to speak up, make your own choices, and make great friends. We stand by you and help you belong.',
    bullets: [
      'Supported self-advocacy so your own preferences lead health and care decisions',
      'Genuine friendships, social belonging, and active presence across Oldham',
      'Upholding equality, dignity, and human rights every single day'
    ],
    easyBullets: [
      'You choose where to go and who to see',
      'Make good friends and be part of community life',
      'We make sure doctors and councils listen to what you want'
    ],
    image: photoMainCivicEvent,
    fallbackImage: './assets/aistudio/jkbn_9f0859fc.jpg',
    imageAlt: 'Empowered individual with local leaders at community event',
    icon: Users,
    iconColor: 'text-teal-600',
    iconBg: 'bg-teal-50'
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  easyRead
}) => {
  const stickyItems: StickyContentItem[] = useMemo(
    () =>
      SUPPORT_TO_LEAD_VALUES.map((val) => {
        const Icon = val.icon;
        return {
          id: val.id,
          kicker: 'Our Values',
          icon: <Icon className={`w-4 h-4 ${val.iconColor}`} />,
          heading: easyRead ? `${val.numberLabel}. ${val.easyTitle}` : `${val.numberLabel}. ${val.title}`,
          paragraph: easyRead
            ? `${val.easyHeadlineSentence} ${val.easyDescription}`
            : `${val.headlineSentence} ${val.description}`,
          list: easyRead ? val.easyBullets : val.bullets,
          image: val.image,
          fallbackImage: val.fallbackImage,
          alt: val.imageAlt,
        };
      }),
    [easyRead]
  );

  return (
    <section
      id="hero"
      className="bg-paper-ruled border-b border-[var(--hairline)] relative overflow-x-clip"
    >
      {/* Editorial Mission Statement Masthead */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 lg:pt-11 pb-2 hero-stagger-1">
        <div className="relative stl-clay-card px-5 py-4 sm:px-8 sm:py-6">
          <div className="space-y-1.5 max-w-5xl">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-[var(--cobalt)] tracking-widest uppercase">
              <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600 shrink-0" />
              <span>{easyRead ? 'Our Mission Statement' : 'Our Mission Statement · Oldham & Greater Manchester'}</span>
            </div>
            <TextGenerateEffect
              key={easyRead ? 'mission-easy' : 'mission-standard'}
              words={
                easyRead
                  ? 'To empower you to live happily, safely, and independently in your own home with real choice and control. We listen to what you want, treat you with kindness, and help you make good friends.'
                  : 'To empower individuals with mental health needs and learning disabilities to lead fulfilling, independent lives in their own homes and communities—delivering person-centred care founded on kindness, dignity, choice, and trusted continuity.'
              }
              duration={0.45}
              staggerDelay={0.04}
              textClassName="font-display text-base sm:text-lg lg:text-[1.2rem] leading-relaxed text-[var(--ink)] font-medium text-balance"
            />
          </div>
        </div>
      </div>

      {/* Sticky Split-Pane Values Showcase (GSAP ScrollTrigger) */}
      <div className="hero-stagger-2">
        <StickyContentWrapper
          items={stickyItems}
          containerHeight={`${stickyItems.length * 75}vh`}
          enableImageScaleFlow={false}
        />
      </div>
    </section>
  );
};

