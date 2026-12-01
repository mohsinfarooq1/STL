import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/careData';
import { ServiceItem } from '../types';
import {
  HeartHandshake,
  Users,
  Home,
  ClipboardList,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  Check
} from 'lucide-react';
import {
  easyReadFriendlyCare,
  easyReadActivitiesFun,
  easyReadHappyHome,
  easyReadListeningVoice,
  easyReadValuesRespect,
  easyReadDailySupport
} from '../assets/images';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Separator } from '@/src/components/ui/separator';

interface ServicesSectionProps {
  onSelectServiceForReferral: (serviceTitle: string) => void;
  easyRead: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForReferral,
  easyRead
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-primary" />;
      case 'Users':
        return <Users className="w-5 h-5 text-primary" />;
      case 'Home':
        return <Home className="w-5 h-5 text-primary" />;
      case 'ClipboardList':
        return <ClipboardList className="w-5 h-5 text-primary" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-primary" />;
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5 text-primary" />;
      default:
        return <HeartHandshake className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <section id="services" className="py-12 md:py-16 bg-editorial-linen border-b border-border relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center space-y-2.5 mb-12">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-foreground tracking-tight text-balance">
            {easyRead ? 'How We Can Support You' : 'Our Care & Support Services'}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground font-normal pt-0.5">
            {easyRead
              ? 'Look at the cards below to see what our friendly staff can help you do every day.'
              : "Permanent familiar teams, dedicated Clinical Lead oversight, and tailored support designed around each individual's goals and preferences."}
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const easyInfoMap: Record<string, { title: string; desc: string; bullets: string[]; image: string }> = {
              'personal-care': {
                title: 'Washing & Dressing',
                desc: 'Support workers help you get washed and dressed with kindness, privacy, and respect in your home.',
                bullets: ['Help with washing, bathing, or showering', 'Choosing your favourite clothes', 'Staff always respect your privacy'],
                image: easyReadFriendlyCare
              },
              'community-support': {
                title: 'Going Out & Having Fun',
                desc: 'Staff go with you to fun places in the community so you can do what you enjoy.',
                bullets: ['Trips to the park, cafes, and shops', 'Going swimming, bowling, or to the gym', 'Visiting family and making friends'],
                image: easyReadActivitiesFun
              },
              'supported-living': {
                title: 'Living in Your Own Home',
                desc: 'Live safely and happily in your own home with friendly domiciliary support workers helping you.',
                bullets: ['Cooking healthy meals together', 'Keeping your home nice, clean, and tidy', 'Friendly staff there whenever you need'],
                image: easyReadHappyHome
              },
              'care-planning': {
                title: 'You Make The Choices',
                desc: 'We write down what you like and do not like, so staff support you in your favourite way.',
                bullets: ['You tell us what you want to do', 'Simple pictures and easy words', 'We listen to your voice and wishes'],
                image: easyReadListeningVoice
              },
              'safeguarding': {
                title: 'Keeping You Safe',
                desc: 'We make sure you are always safe, protected, and treated with kindness and dignity.',
                bullets: ['Staff are kind, gentle, and friendly', 'Tell us if you are worried or upset', 'We help fix things right away'],
                image: easyReadValuesRespect
              },
              'specialist-support': {
                title: 'Health & Medicines',
                desc: 'Our nurse and managers help you take medicines, support mental health, and see doctors.',
                bullets: ['Help taking medicines safely on time', 'Support for mental health and learning needs', 'Going to doctor appointments together'],
                image: easyReadDailySupport
              }
            };

            const easyInfo = easyInfoMap[service.id] || {
              title: service.title,
              desc: service.shortDesc,
              bullets: service.features.slice(0, 3),
              image: easyReadFriendlyCare
            };

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <Card
                  className={`w-full justify-between p-6 gap-4 transition-colors duration-200 group ${
                    easyRead
                      ? 'border-amber-400 hover:border-amber-500'
                      : 'border-border hover:border-primary/45'
                  }`}
                >
                  <div className="space-y-4">
                    {easyRead && (
                      <div className="w-full h-44 sm:h-48 rounded-xl overflow-hidden border border-amber-200 bg-card">
                        <img
                          src={easyInfo.image}
                          alt={easyInfo.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}

                    <CardHeader className="gap-3">
                      <div className="flex items-center justify-between">
                        <div className="w-11 h-11 rounded-xl bg-secondary text-primary flex items-center justify-center border border-border">
                          {getServiceIcon(service.iconName)}
                        </div>
                        {easyRead && (
                          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                            Easy Read
                          </span>
                        )}
                      </div>

                      <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                        {easyRead ? easyInfo.title : service.title}
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm">
                        {easyRead ? easyInfo.desc : service.shortDesc}
                      </CardDescription>
                    </CardHeader>

                    {easyRead && (
                      <CardContent>
                        <ul className="space-y-1.5 pt-3 border-t border-amber-200/70 text-xs font-medium text-foreground">
                          {easyInfo.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    )}
                  </div>

                  <CardFooter className="mt-2">
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      onClick={() => setSelectedService(service)}
                      className="px-0 h-auto text-xs font-bold"
                    >
                      <span>{easyRead ? 'Read More Details' : 'Learn More'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* shadcn/ui Dialog for Detailed Service View */}
        <Dialog open={!!selectedService} onOpenChange={(open) => !open && setSelectedService(null)}>
          {selectedService && (
            <DialogContent className="p-6 gap-4">
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center text-primary shrink-0">
                    {getServiceIcon(selectedService.iconName)}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-primary uppercase tracking-[0.14em] block">
                      Support to Lead Service
                    </span>
                    <DialogTitle>{selectedService.title}</DialogTitle>
                  </div>
                </div>
                <DialogDescription className="pt-1">
                  Tailored, person-centred support delivered by permanent familiar care teams in Oldham &amp; Greater Manchester.
                </DialogDescription>
              </DialogHeader>

              <Separator />

              <div className="space-y-4 text-foreground text-xs sm:text-sm leading-relaxed">
                <p className="text-muted-foreground">{selectedService.fullDesc}</p>

                <div className="bg-secondary p-4 rounded-xl border border-border space-y-1">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
                    Who This Service Supports
                  </h4>
                  <p className="text-xs text-muted-foreground font-medium">
                    {selectedService.suitableFor}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-foreground">
                    Key Features
                  </h4>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {selectedService.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <DialogFooter>
                <Button type="button" variant="ghost" size="sm" onClick={() => setSelectedService(null)}>
                  Close
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onSelectServiceForReferral(title);
                  }}
                >
                  Enquire About {selectedService.title}
                </Button>
              </DialogFooter>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
};
