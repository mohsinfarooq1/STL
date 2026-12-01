import React from 'react';
import {
  Heart,
  Sparkles,
  MessageSquareText,
  Compass,
  ShieldCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Phone
} from 'lucide-react';
import {
  photoValueEventStage,
  photoValueThreeFriendsHome,
  photoValueCafeIndependence,
  photoValueParkBubbles,
  photoCelebrationStars,
  photoMainCivicEvent
} from '../assets/photos';
import { CONTACT_INFO } from '../data/careData';
import { motion } from 'motion/react';
import { Card, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Separator } from '@/src/components/ui/separator';

interface MissionPageProps {
  onOpenReferral: () => void;
  easyRead: boolean;
}

export const ValuesPage: React.FC<MissionPageProps> = ({ onOpenReferral, easyRead }) => {
  const values = [
    {
      number: '1',
      title: 'Putting People First',
      headlineSentence: 'We put people first in every single decision we make.',
      easyTitle: 'Putting You First',
      icon: Heart,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50',
      description: 'We listen deeply to each person’s wishes, cultural identity, and daily preferences. Support is co-produced and tailored to what truly matters to you in your home and daily routine.',
      easyDescription: 'Our friendly carers listen to what you want. We help you live life your way, celebrating every happy moment.',
      commitments: [
        'Personalised support plans co-created directly with you and your family',
        'Respect for cultural heritage, faith, and personal beliefs',
        'Permanent familiar teams matched and suited to you'
      ],
      easyCommitments: [
        'You tell us what you want to do each day',
        'We respect your culture and family traditions',
        'Support is planned around your wishes'
      ],
      image: photoValueEventStage,
      imageAlt: 'Celebrating achievements on stage with dedicated support workers'
    },
    {
      number: '2',
      title: 'Going the Extra Mile',
      headlineSentence: 'We go the extra mile for every person and family we support.',
      easyTitle: 'Going the Extra Mile',
      icon: Sparkles,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-50',
      description: 'Whether resolving complex housing needs, finding accessible leisure facilities, or celebrating personal milestones, our dedicated staff never settle for the bare minimum. We bring genuine warmth, passion, and extra care to every single day.',
      easyDescription: 'Our team does everything we can to make you happy. We help you try new things and celebrate your achievements.',
      commitments: [
        'Proactive solutions that overcome barriers to health, leisure, and home comfort',
        'Dedicated staff who treat you like family with warmth and empathy',
        'Celebrating birthdays, achievements, and everyday joys together'
      ],
      easyCommitments: [
        'Friendly staff who always care deeply about you',
        'Helping you solve problems and feel safe at home',
        'Celebrating parties, milestones, and happy days together'
      ],
      image: photoValueThreeFriendsHome,
      imageAlt: 'Friends smiling together at home in celebration attire'
    },
    {
      number: '3',
      title: 'Being Transparent',
      headlineSentence: 'We are transparent, honest, and accountable in all our care practice.',
      easyTitle: 'Being Honest & Open',
      icon: MessageSquareText,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-50',
      description: 'We operate with total honesty, transparent communication, and high clinical governance standards. Our approachable registered management team welcomes questions and feedback, treating every voice with respect and acting immediately.',
      easyDescription: 'If you feel worried, tell us and we listen. We fix things straight away and plan happy activities together.',
      commitments: [
        'Open-door management team always approachable to you and your family',
        'Transparent communication, clinical governance, and robust safeguarding',
        'Continuous reflection and feedback-driven improvements'
      ],
      easyCommitments: [
        'Tell us if anything is on your mind and we help',
        'We listen carefully and take you seriously',
        'Our managers are always friendly and happy to speak to you'
      ],
      image: photoValueCafeIndependence,
      imageAlt: 'Young man smiling at cafe table enjoying independence'
    },
    {
      number: '4',
      title: 'Being Creative',
      headlineSentence: 'We are creative in designing person-centred support and activities.',
      easyTitle: 'Being Creative & Fun',
      icon: Compass,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
      description: 'No two people are alike. We reject one-size-fits-all routines and creatively adapt support around individual passions—from bespoke sensory profiles and communication tools to fun leisure routines and community adventures.',
      easyDescription: 'You choose where you go, what you eat, and what you wear. We help you learn new skills, try creative hobbies, and feel proud.',
      commitments: [
        'Tailored communication profiles, sensory plans, and creative routines',
        'Engaging leisure routines: sports, music, swimming, and arts in your community',
        'Exploring creative solutions for domestic independence in your own home'
      ],
      easyCommitments: [
        'Try arts, music, sports, and fun projects',
        'Learn new skills in your kitchen and home',
        'Creative outings planned around your favourite hobbies'
      ],
      image: photoValueParkBubbles,
      imageAlt: 'Smiling individual playing with soap bubbles in the park'
    },
    {
      number: '5',
      title: 'Being Adaptable',
      headlineSentence: 'We are adaptable and flexible to meet your changing needs and routines.',
      easyTitle: 'Being Flexible with You',
      icon: ShieldCheck,
      iconColor: 'text-indigo-600',
      iconBg: 'bg-indigo-50',
      description: 'Life changes, and your care should too. We adapt support hours, daily routines, and care plans as your health, goals, and confidence evolve, ensuring you always feel secure, respected, and supported.',
      easyDescription: 'If you want to change your plans or do something different today, we flex around you. Your care fits your schedule.',
      commitments: [
        'Flexible support schedules tailored around your appointments, moods, and choices',
        'Seamlessly stepping up or stepping down support as your independence grows',
        'Coordinating rotas closely with families, social workers, and health teams'
      ],
      easyCommitments: [
        'Support works on your schedule, whenever you need it',
        'We adapt when your plans change or appointments come up',
        'We help you become more independent step-by-step'
      ],
      image: photoCelebrationStars,
      imageAlt: 'Celebrating achievements with gold stars and certificates'
    },
    {
      number: '6',
      title: 'Promoting Inclusion, Advocating & Giving People a Voice',
      headlineSentence: 'We promote inclusion, advocate fearlessly, and ensure your voice is heard.',
      easyTitle: 'Your Voice & Community Inclusion',
      icon: Users,
      iconColor: 'text-purple-600',
      iconBg: 'bg-purple-50',
      description: 'We stand alongside the people we support as fierce advocates for equality and inclusion. We ensure every individual has choice and control over their lives, active participation in local communities across Oldham and Greater Manchester, and a powerful voice that is heard and respected.',
      easyDescription: 'You have the right to speak up, make your own choices, and make great friends. We stand by you and help you belong.',
      commitments: [
        'Empowering people with genuine choice, control, and self-advocacy',
        'Active community inclusion, lifelong friendships, and local belonging',
        'Ensuring every voice is respected and heard by health and social care services'
      ],
      easyCommitments: [
        'You choose where to go and who to see',
        'Make good friends and be part of community life',
        'We make sure doctors and councils listen to what you want'
      ],
      image: photoMainCivicEvent,
      imageAlt: 'Empowered individual with local leaders at community event'
    }
  ];

  return (
    <div className="py-12 sm:py-18 bg-editorial-linen min-h-[70vh] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 relative z-10">

        {/* Page Hero Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight leading-tight text-balance">
            {easyRead ? 'Our Guiding Promises' : 'Our Values in Practice'}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground font-normal leading-relaxed max-w-2xl mx-auto">
            {easyRead
              ? 'These are our 6 promises to you. They guide our friendly carers every single day.'
              : 'Our 6 core values define everything we do. They shape how we support individuals, work with families, and foster independence across Oldham and Greater Manchester.'}
          </p>
        </div>

        {/* 6 Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val, idx) => {
            const IconComp = val.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <Card className="w-full p-6 justify-between gap-4 hover:border-primary/40 transition-colors">
                  <CardContent className="space-y-4">
                    {/* Top Row: Icon, Title & Image */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className={`w-10 h-10 rounded-xl ${val.iconBg} ${val.iconColor} flex items-center justify-center shrink-0 border border-border`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-semibold text-foreground leading-snug pt-0.5">
                          {easyRead ? val.easyTitle : val.title}
                        </h3>
                      </div>
                      <div className="w-16 h-16 rounded-xl overflow-hidden border border-border shrink-0 bg-secondary p-1 flex items-center justify-center">
                        <img
                          src={val.image}
                          alt={val.imageAlt}
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-primary leading-snug">
                        {val.headlineSentence}
                      </p>
                      <p className="text-xs text-muted-foreground font-normal mt-2 leading-relaxed">
                        {easyRead ? val.easyDescription : val.description}
                      </p>
                    </div>

                    <Separator />

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                        {easyRead ? 'Our Commitments' : 'Key Practice Commitments'}
                      </span>
                      <ul className="space-y-1.5 text-xs text-foreground font-medium">
                        {(easyRead ? val.easyCommitments : val.commitments).map((c, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                            <span className="leading-snug">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Mission Statement Box */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="p-7 sm:p-10 rounded-2xl bg-cobalt-blueprint text-white border border-white/15 relative overflow-hidden"
        >
          <div className="max-w-3xl space-y-3 relative z-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-balance">
              Empowering people to lead fulfilling, independent lives in their own homes and communities.
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 font-normal leading-relaxed">
              We deliver compassionate, person-centred domiciliary care across Oldham and Greater Manchester, ensuring every person has the voice, respect, and support they need to thrive.
            </p>
          </div>
        </motion.div>

        {/* Closing Contact & Callout */}
        <Card className="p-6 sm:p-8 text-center items-center gap-4 max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 text-amber-300" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-display text-lg sm:text-xl font-semibold text-foreground">
              {easyRead ? 'Want to Talk to Us?' : 'Speak With Our Management Team'}
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
              {easyRead
                ? 'You or your family can ring us anytime. We are friendly and happy to help you.'
                : 'Whether you are a commissioner, social worker, or family member seeking support across Oldham & Greater Manchester, our team is here for you.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button type="button" asChild>
              <a href={`tel:${CONTACT_INFO.mobile}`} className="tabular-nums">
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Call {CONTACT_INFO.mobileFormatted}</span>
              </a>
            </Button>
            <Button type="button" variant="outline" onClick={onOpenReferral}>
              <span>{easyRead ? 'Ask For Support' : 'Referral Enquiry'}</span>
              <ArrowRight className="w-4 h-4 text-primary" />
            </Button>
          </div>
        </Card>

      </div>
    </div>
  );
};

