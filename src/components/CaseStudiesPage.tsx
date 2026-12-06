import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/careData';
import {
  AlertCircle,
  Lightbulb,
  Trophy,
  Quote,
  CheckCircle2,
  HeartHandshake
} from 'lucide-react';
import { easyReadActivitiesFun } from '../assets/images';
import { Card, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/src/components/ui/tabs';

interface CaseStudiesPageProps {
  onOpenReferral: () => void;
  easyRead: boolean;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({
  onOpenReferral,
  easyRead
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'STOMP & Medication',
    'Community & Leisure',
    'Communication & Voice',
    'Cultural Identity & Family'
  ];

  const filteredStudies = selectedCategory === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category === selectedCategory);

  return (
    <div className="py-12 md:py-16 bg-paper-ruled min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
            Case Studies
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-normal pt-1">
            Real stories highlighting the positive impact of person-centred support, collaborative healthcare partnerships, and dignity for every person we support.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner */}
        {easyRead && (
          <Card className="bg-amber-50 border-amber-300 p-6 sm:p-8">
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-36 sm:w-44 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-card">
                <img
                  src={easyReadActivitiesFun}
                  alt="Easy Read case study activity illustration"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = './assets/images/easy_read_activities_fun_1793108163820.jpg';
                  }}
                />
              </div>
              <div className="space-y-2 text-foreground">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
                  Easy Read
                </span>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Stories of What People Achieve
                </h2>
                <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                  <li>• We help people swim, cook, and go out into town.</li>
                  <li>• Doctors and nurses help us make sure medicines are right.</li>
                  <li>• We make photo books so you can always tell staff what you want.</li>
                  <li>• You do what makes you happy!</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Category Filter Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="items-center">
          <TabsList className="bg-secondary">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Case Studies Stack */}
        <div className="space-y-8">
          {filteredStudies.map((study, idx) => (
            <Card key={study.id} className="p-6 sm:p-8 gap-6">
              {/* Study Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-border">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-bold tabular-nums text-primary">
                      Case Study {idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-foreground">
                      {study.category}
                    </span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                    {study.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                    {study.tagline}
                  </p>
                </div>

                <div className="w-28 sm:w-36 aspect-video sm:aspect-square rounded-xl overflow-hidden border border-border shrink-0 bg-card">
                  <img
                    src={study.heroImage}
                    alt={study.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.src = './assets/images/hero_care_support_1793106360617.jpg';
                    }}
                  />
                </div>
              </div>

              {/* 3 Pillars: Problem, Solution, Results */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Problem */}
                <div className="bg-secondary/70 border border-border rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                    {study.problem.summary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-muted-foreground pt-1">
                    {study.problem.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-rose-600 font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solution */}
                <div className="bg-secondary/70 border border-border rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4 text-primary" />
                    <span>Person-Centred Action</span>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                    {study.solution.summary}
                  </p>
                  <div className="pt-2 border-t border-border">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                      Partnership Team
                    </span>
                    <p className="text-xs text-foreground font-medium">
                      {study.solution.multidisciplinaryTeam.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Results */}
                <div className="bg-secondary/70 border border-border rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                    <Trophy className="w-4 h-4 text-emerald-700" />
                    <span>Positive Outcomes</span>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground font-semibold leading-relaxed">
                    {study.results.summary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-muted-foreground pt-1">
                    {study.results.keyOutcomes.map((r, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Editorial Quote Plaque */}
              {study.results.quote && (
                <div className="bg-secondary border border-border rounded-xl p-6 flex items-start gap-3.5">
                  <Quote className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs sm:text-sm">
                    <p className="font-display text-base text-foreground italic">
                      "{study.results.quote.text}"
                    </p>
                    <p className="text-xs font-bold text-primary">
                      — {study.results.quote.author} · {study.results.quote.role}
                    </p>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Bottom Referral Banner */}
        <div className="bg-cobalt-blueprint text-white rounded-2xl p-6 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-5 border border-white/15">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold">
              Looking for tailored, person-centred support?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 mt-1">
              Contact our registered care team in Oldham to discuss care packages and placements.
            </p>
          </div>

          <Button type="button" variant="amber" onClick={onOpenReferral}>
            <HeartHandshake className="w-4 h-4" />
            <span>Make a Referral</span>
          </Button>
        </div>

      </div>
    </div>
  );
};
