/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudiesSlideshow } from './components/CaseStudiesSlideshow';
import { PhotoGridSection } from './components/PhotoGridSection';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { FeedbackSlideshow } from './components/FeedbackSlideshow';
import { FeedbackPage } from './components/FeedbackPage';
import { WorkingWithUsPage } from './components/WorkingWithUsPage';
import { FAQPage } from './components/FAQPage';
import { ContactSection } from './components/ContactSection';
import { ValuesPage } from './components/ValuesPage';
import { OurPartnersSection } from './components/OurPartnersSection';
import { Footer } from './components/Footer';
import { ReferralModal } from './components/ReferralModal';
import { BookOpenCheck } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

export type AppPage =
  | 'home'
  | 'values'
  | 'case-studies'
  | 'feedback'
  | 'why-choose-us'
  | 'working-with-us'
  | 'faq'
  | 'about'
  | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [easyRead, setEasyRead] = useState(false);

  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const [selectedReferralService, setSelectedReferralService] = useState('Supported Living');

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenReferral = (serviceName?: string) => {
    if (serviceName) {
      setSelectedReferralService(serviceName);
    }
    setIsReferralOpen(true);
  };

  const getTextSizeClass = () => {
    if (textSize === 'large') return 'text-[17px]';
    if (textSize === 'xlarge') return 'text-[19px]';
    return 'text-base';
  };

  return (
    <div className={`min-h-screen bg-background font-sans text-foreground antialiased selection:bg-amber-100 selection:text-amber-950 ${
      highContrast ? 'high-contrast' : ''
    } ${getTextSizeClass()}`}>

      {/* Top Accessible Utility Bar */}
      <TopBar
        textSize={textSize}
        setTextSize={setTextSize}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        easyRead={easyRead}
        setEasyRead={setEasyRead}
      />

      {/* Primary Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenReferral={() => handleOpenReferral()}
        easyRead={easyRead}
        setEasyRead={setEasyRead}
      />

      {/* Main Content Area based on current page */}
      <main id="main-content">
        {currentPage === 'home' && (
          <>
            {/* Values Hero with sticky showcase & mission statement */}
            <HeroSection
              onNavigate={handleNavigate}
              onOpenReferral={() => handleOpenReferral()}
              easyRead={easyRead}
            />

            {/* Photo Grid of Real Moments & Achievements with Captions */}
            <PhotoGridSection easyRead={easyRead} />

            {/* Case Studies Compact Slideshow (with direct link to full Case Studies page) */}
            <CaseStudiesSlideshow
              onOpenReferral={() => handleOpenReferral()}
              easyRead={easyRead}
              onViewAll={() => handleNavigate('case-studies')}
            />

            {/* Feedback Automatic Slideshow (with direct link to full Feedback page) */}
            <FeedbackSlideshow
              easyRead={easyRead}
              onViewAll={() => handleNavigate('feedback')}
            />

            {/* Our Partners Logo Cloud */}
            <OurPartnersSection easyRead={easyRead} variant="white" />
          </>
        )}

        {/* Dedicated "Our Mission Statement" Page */}
        {currentPage === 'values' && (
          <ValuesPage
            onOpenReferral={() => handleOpenReferral()}
            easyRead={easyRead}
          />
        )}

        {/* Dedicated "Case Studies" Page */}
        {currentPage === 'case-studies' && (
          <CaseStudiesPage
            onOpenReferral={() => handleOpenReferral()}
            easyRead={easyRead}
          />
        )}

        {/* Dedicated "Feedback" Page */}
        {currentPage === 'feedback' && (
          <FeedbackPage
            easyRead={easyRead}
          />
        )}

        {/* Dedicated "Why Choose Us" (Care Services & Support) Page */}
        {currentPage === 'why-choose-us' && (
          <div className="py-6 bg-card min-h-[70vh]">
            <ServicesSection
              onSelectServiceForReferral={(serviceTitle) => handleOpenReferral(serviceTitle)}
              easyRead={easyRead}
            />
          </div>
        )}

        {/* Dedicated "Working With Us" Page */}
        {currentPage === 'working-with-us' && (
          <WorkingWithUsPage
            easyRead={easyRead}
          />
        )}

        {/* Dedicated "FAQ" Page */}
        {currentPage === 'faq' && (
          <FAQPage
            easyRead={easyRead}
            onOpenReferral={() => handleOpenReferral()}
            onNavigate={handleNavigate}
          />
        )}

        {/* Dedicated "About Us" Page */}
        {currentPage === 'about' && (
          <div className="py-6 bg-card min-h-[70vh]">
            <AboutSection
              onLearnMoreServices={() => handleNavigate('why-choose-us')}
              easyRead={easyRead}
            />
          </div>
        )}

        {/* Dedicated "Contact & Referrals" Page */}
        {currentPage === 'contact' && (
          <div className="pt-6 bg-card min-h-[70vh]">
            <ContactSection
              initialService={selectedReferralService}
              easyRead={easyRead}
            />
          </div>
        )}
      </main>

      {/* Footer with Good Rating next to CQC ID */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Mobile Easy Read Quick Button */}
      <div className="sm:hidden fixed bottom-4 right-4 z-50">
        <Button
          type="button"
          variant={easyRead ? 'amber' : 'default'}
          size="sm"
          onClick={() => setEasyRead(!easyRead)}
          className="shadow-lg"
          aria-label="Toggle Easy Read Mode on mobile"
        >
          <BookOpenCheck className="w-4 h-4 shrink-0" />
          <span>Easy Read: {easyRead ? 'ON' : 'OFF'}</span>
        </Button>
      </div>

      {/* Quick Referral Dialog */}
      <ReferralModal
        isOpen={isReferralOpen}
        onClose={() => setIsReferralOpen(false)}
        preselectedService={selectedReferralService}
      />

    </div>
  );
}
