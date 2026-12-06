import React from 'react';
import { motion } from 'motion/react';
import { Heart, UserCheck, Stethoscope, ArrowRight } from 'lucide-react';
import { easyReadHappyHome } from '../assets/images';
import { Card } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';

interface AboutSectionProps {
  onLearnMoreServices: () => void;
  easyRead: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreServices, easyRead }) => {
  return (
    <section id="about" className="py-12 md:py-16 bg-paper-ruled border-b border-border relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center space-y-2 mb-10">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-foreground tracking-tight">
            Care That Puts People First
          </h2>
        </div>

        {/* Narrative & Values Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed"
          >
            {easyRead ? (
              <Card className="bg-amber-50 border-amber-300 p-6 gap-3 text-foreground">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
                  Easy Read
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  How We Help You Every Day
                </h3>
                <ul className="space-y-1.5 text-sm sm:text-base font-medium text-foreground">
                  <li>• You live in your own home safely and happily.</li>
                  <li>• We listen to your wishes and help you make choices.</li>
                  <li>• You see the same friendly carers who know your routine.</li>
                  <li>• Our managers are always here to help you and your family.</li>
                </ul>
              </Card>
            ) : (
              <>
                <p>
                  Support to Lead is a person-centred care organisation supporting people with learning disabilities, autism, and mental health needs across Oldham and Greater Manchester to lead high-quality lives with genuine choice, control, and independence.
                </p>
                <p>
                  We believe every person is of equal worth with an inherent right to dignity, compassion, and respect. Rather than imposing top-down institutional models, we explore what people and their families want to achieve together, focusing the energy and creativity of our team on achieving better life outcomes and real community belonging.
                </p>
                <p className="font-medium text-foreground">
                  Through active listening and thoughtful practice, we provide <strong>permanent familiar teams matched and suited to each person we support</strong>, ensuring deep consistency, stability, and trusted relationships.
                </p>
              </>
            )}

            <div className="pt-2">
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={onLearnMoreServices}
                className="px-0 h-auto text-xs font-bold"
              >
                <span>Why choose us &amp; our services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {easyRead ? (
              <div className="rounded-2xl overflow-hidden border border-amber-300 bg-card">
                <img
                  src={easyReadHappyHome}
                  alt="Safe and happy home illustration"
                  className="w-full h-56 object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = './assets/images/easy_read_happy_home_1793108162625.jpg';
                  }}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <Card className="p-5 flex-row items-start gap-4 hover:border-primary/45 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-200/60">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-foreground">Co-Produced Support</h4>
                    <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                      Personalised plans co-created directly with individuals and families.
                    </p>
                  </div>
                </Card>

                <Card className="p-5 flex-row items-start gap-4 hover:border-primary/45 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200/60">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-foreground">Permanent Familiar Teams</h4>
                    <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                      Staff matched and suited to the person's routines and language.
                    </p>
                  </div>
                </Card>

                <Card className="p-5 flex-row items-start gap-4 hover:border-primary/45 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0 border border-border">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-foreground">Clinical Lead Oversight</h4>
                    <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                      Hands-on supervision for complex needs, dysphagia, and STOMP reviews.
                    </p>
                  </div>
                </Card>
              </div>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

