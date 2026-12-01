import React, { useState, useMemo } from 'react';
import {
  HelpCircle,
  Search,
  ShieldCheck,
  HeartHandshake,
  Phone,
  Briefcase,
  Users,
  Home,
  FileCheck,
  X
} from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';
import { Card, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/src/components/ui/accordion';
import { Separator } from '@/src/components/ui/separator';

interface FAQPageProps {
  easyRead: boolean;
  onOpenReferral: () => void;
  onNavigate: (page: any) => void;
}

interface FAQItem {
  id: string;
  category: 'all' | 'families' | 'services' | 'referrals' | 'recruitment';
  question: string;
  easyQuestion?: string;
  answer: string;
  easyAnswer?: string;
}

export const FAQPage: React.FC<FAQPageProps> = ({ easyRead, onOpenReferral }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'families' | 'services' | 'referrals' | 'recruitment'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const faqData: FAQItem[] = [
    {
      id: 'cqc-rating',
      category: 'services',
      question: "What is Support to Lead's CQC inspection rating?",
      easyQuestion: 'Is Support to Lead checked by CQC?',
      answer: `Support to Lead is registered and rated "Good" overall by the Care Quality Commission (CQC ID: ${CONTACT_INFO.cqcLocationId}). We meet rigorous standards across all five core inspection key lines of enquiry: Safe, Effective, Caring, Responsive, and Well-led. Our latest inspection report confirms our person-centred care culture and strong governance.`,
      easyAnswer: 'Yes! CQC checked us and gave us a "Good" rating. This means we are safe, kind, and well managed.'
    },
    {
      id: 'services-difference',
      category: 'services',
      question: 'What is the difference between Supported Living and Domiciliary Care?',
      easyQuestion: 'What is Supported Living and Home Care?',
      answer: 'In Supported Living, individuals hold their own tenancy in shared or single-occupancy homes with 24/7 on-site support workers assisting with independent living skills, budgeting, cooking, and community participation. In Domiciliary Care, our carers visit people in their existing family home for scheduled visits (such as personal care, medication administration, companionship, or social outings).',
      easyAnswer: 'Supported Living means living in your own flat or house with support workers there to help you. Home Care means support workers visit you at your own family house.'
    },
    {
      id: 'staff-matching',
      category: 'families',
      question: 'How are support workers matched to individuals?',
      easyQuestion: 'Do I get the same friendly support workers?',
      answer: 'We operate permanent, familiar teams tailored specifically to each individual. During the transition phase, our Clinical Lead and Registered Manager assess personal preferences, communication styles, cultural background, and shared interests to introduce compatible carers. We do not use random agency staff.',
      easyAnswer: 'Yes! You get familiar support workers who know you well and know what you like. We do not send strangers.'
    },
    {
      id: 'funding-options',
      category: 'referrals',
      question: 'How is care funded? Can I use Direct Payments or Personal Health Budgets?',
      easyQuestion: 'How is care paid for?',
      answer: 'Yes, we accept multiple funding pathways: Local Authority social care contracts (e.g. Oldham Council and Greater Manchester authorities), NHS Continuing Healthcare (CHC) funding, Direct Payments, Personal Health Budgets, and private self-funding arrangements. We assist families with paperwork and individual service funds (ISF).',
      easyAnswer: 'The council, NHS, or Direct Payments can pay for your care. We help you and your family sort out the paperwork.'
    },
    {
      id: 'referral-process',
      category: 'referrals',
      question: 'How do referrals work and what happens during the transition?',
      easyQuestion: 'How do I start receiving care?',
      answer: 'Referrals can be made by social workers, healthcare professionals, advocates, or families directly via our online referral form or phone. We conduct an unhurried, person-centred assessment, arrange introductory visits with familiar staff, and develop an individualised care plan before any service commences.',
      easyAnswer: 'You or your social worker contact us. We come out to have a friendly chat with you, see what support you need, and plan your transition calmly.'
    },
    {
      id: 'overnight-care',
      category: 'services',
      question: 'Can Support to Lead provide waking nights or 24/7 care?',
      easyQuestion: 'Can someone stay with me at night?',
      answer: 'Yes. We provide both sleep-in support and waking-night staff depending on assessed needs. In supported living environments, 24/7 on-site care is standard. For domiciliary packages, overnight care can be arranged to provide safety, medication support, and respite for families.',
      easyAnswer: 'Yes! A support worker can stay in your house overnight so you are safe and supported while you sleep.'
    },
    {
      id: 'family-involvement',
      category: 'families',
      question: 'How are families kept informed and involved?',
      easyQuestion: 'Can my family stay involved in my care?',
      answer: "We treat families as essential partners. With the individual's consent, we conduct regular reviews, invite relatives to care plan updates, maintain digital daily notes, and provide direct 24/7 access to our registered management team in Oldham.",
      easyAnswer: 'Yes! Your family is always welcome. We listen to what you and your family want.'
    },
    {
      id: 'staff-training',
      category: 'recruitment',
      question: 'What training do Support to Lead workers receive?',
      easyQuestion: 'Are staff well trained?',
      answer: 'All members of our frontline team complete specialized care training modules tailored to their specific roles, alongside the 15 standards of the Care Certificate. Our Registered Clinical Lead conducts regular observational competency checks and supports ongoing professional development.',
      easyAnswer: 'Yes! All staff get proper training and support so they know how to support you kindly and safely.'
    },
    {
      id: 'complaints-feedback',
      category: 'families',
      question: 'What should I do if I have a question, concern, or compliment?',
      easyQuestion: 'What if I want to tell you something?',
      answer: 'We operate an open-door policy. You can contact our Registered Manager directly at any time. We conduct annual quality assurance surveys, respond within 24 hours to any concerns, and take proactive action to continually improve our care.',
      easyAnswer: 'You can talk to our manager anytime. We will listen carefully and help you right away.'
    }
  ];

  const filteredFaqs = useMemo(() => {
    return faqData.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.easyQuestion && item.easyQuestion.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.easyAnswer && item.easyAnswer.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="py-12 md:py-16 bg-editorial-linen min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
            {easyRead ? 'Questions You Might Have' : 'Frequently Asked Questions'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-normal">
            {easyRead
              ? 'Tap any question below to read the answer in plain English. If you want to know anything else, phone us anytime!'
              : 'Clear, honest answers about our CQC Good care services, supported living accommodation, referral steps, and career opportunities in Oldham.'}
          </p>
        </div>

        {/* Search Input & Category Tabs */}
        <div className="space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. CQC rating, funding, night care, vacancies)..."
              className="pl-10 pr-16 h-11 bg-card rounded-xl"
            />
            {searchQuery && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 px-2 text-xs text-muted-foreground"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </Button>
            )}
          </div>

          <Tabs
            value={activeCategory}
            onValueChange={(val) => setActiveCategory(val as typeof activeCategory)}
            className="items-center"
          >
            <TabsList>
              <TabsTrigger value="all">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>All Questions</span>
              </TabsTrigger>
              <TabsTrigger value="families">
                <Users className="w-3.5 h-3.5" />
                <span>Families &amp; Individuals</span>
              </TabsTrigger>
              <TabsTrigger value="services">
                <Home className="w-3.5 h-3.5" />
                <span>Supported Living &amp; Care</span>
              </TabsTrigger>
              <TabsTrigger value="referrals">
                <FileCheck className="w-3.5 h-3.5" />
                <span>Referrals &amp; Funding</span>
              </TabsTrigger>
              <TabsTrigger value="recruitment">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Careers &amp; Team</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* shadcn/ui Accordion List */}
        {filteredFaqs.length === 0 ? (
          <Card className="p-8 text-center items-center gap-3">
            <HelpCircle className="w-8 h-8 text-muted-foreground" />
            <h3 className="font-display text-base font-semibold text-foreground">No questions found</h3>
            <p className="text-xs text-muted-foreground max-w-sm">
              We couldn't find a question matching "{searchQuery}". Try a different keyword or contact our registered manager directly.
            </p>
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
            >
              Reset Search Filters
            </Button>
          </Card>
        ) : (
          <Accordion type="multiple" defaultValue={['cqc-rating', 'referral-process']} className="space-y-3.5">
            {filteredFaqs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>
                  {easyRead && item.easyQuestion ? item.easyQuestion : item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p>{easyRead && item.easyAnswer ? item.easyAnswer : item.answer}</p>

                  {item.id === 'referral-process' && (
                    <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        onClick={onOpenReferral}
                        className="px-0 h-auto text-xs font-bold"
                      >
                        <HeartHandshake className="w-3.5 h-3.5 text-amber-600" />
                        <span>Open Online Referral Form</span>
                      </Button>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}

        {/* Still Have Questions Contact Banner */}
        <Card className="p-6 sm:p-8 gap-5">
          <CardContent className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                Have a question not listed here?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Whether you are a social worker arranging an urgent placement, a family exploring supported living, or looking to join our care team, we are always ready to chat.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <Button type="button" onClick={onOpenReferral}>
                <HeartHandshake className="w-4 h-4 text-amber-300" />
                <span>Make a Referral</span>
              </Button>

              <Button type="button" variant="secondary" asChild>
                <a href={`tel:${CONTACT_INFO.mobile}`} className="tabular-nums">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Call {CONTACT_INFO.mobileFormatted}</span>
                </a>
              </Button>
            </div>
          </CardContent>

          <Separator />

          <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground gap-3">
            <div><strong className="text-foreground">Registered Office:</strong> {CONTACT_INFO.address}</div>
            <div><strong className="text-foreground">Email:</strong> <a href={`mailto:${CONTACT_INFO.email}`} className="text-primary font-bold hover:underline">{CONTACT_INFO.email}</a></div>
            <div className="tabular-nums"><strong className="text-foreground">CQC Rating:</strong> Good (ID: {CONTACT_INFO.cqcLocationId})</div>
          </div>
        </Card>

      </div>
    </div>
  );
};
