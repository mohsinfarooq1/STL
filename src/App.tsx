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
import { ContactSection } from './components/ContactSection';
import { ValuesPage } from './components/ValuesPage';
import { EasyReadGuide } from './components/EasyReadGuide';
import { Footer } from './components/Footer';
import { ReferralModal } from './components/ReferralModal';
import { Phone, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from './data/careData';

export type AppPage = 
  | 'home' 
  | 'values' 
  | 'case-studies' 
  | 'feedback' 
  | 'why-choose-us' 
  | 'working-with-us' 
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
    <div className={`min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900 ${
      highContrast ? 'contrast-125 saturate-110' : ''
    } ${getTextSizeClass()}`}>
      
      {/* Top Accessible Utility Bar (Now fully responsive and accessible on mobile browsers) */}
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

      {/* Website-Wide Easy Read Guide Header (Shown when Easy Read is ON) */}
      {easyRead && (
        <EasyReadGuide onOpenReferral={() => handleOpenReferral()} />
      )}

      {/* Main Content Area based on current page */}
      <main id="main-content">
        {currentPage === 'home' && (
          <>
            {/* Condensed Hero with direct page buttons */}
            <HeroSection
              onNavigate={handleNavigate}
              onOpenReferral={() => handleOpenReferral()}
              easyRead={easyRead}
            />

            {/* Photo Grid of Real Moments & Achievements */}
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

            {/* Compact Call & Consultation Strip */}
            <section className="bg-white py-8 border-b border-slate-200">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-r from-blue-900 via-[#0A3679] to-blue-900 text-white rounded-xl p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xs">
                  <div className="space-y-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-semibold text-blue-200">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>CQC Regulated Provider (Rating: Good)</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold">
                      Ready to Discuss a Care Package in Oldham?
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl">
                      Call our team or send a referral for supported living or domiciliary care.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`tel:${CONTACT_INFO.mobile}`}
                      className="px-4 py-2.5 bg-white text-[#0A3679] hover:bg-blue-50 text-xs sm:text-sm font-bold rounded-lg shadow-xs flex items-center gap-2 cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{CONTACT_INFO.mobileFormatted}</span>
                    </a>

                    <button
                      onClick={() => handleNavigate('contact')}
                      className="px-4 py-2.5 bg-blue-800/80 hover:bg-blue-800 text-white border border-blue-400/30 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Contact & Referrals</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Dedicated "Our Values" Page */}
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
          <div className="py-6 bg-white min-h-[70vh]">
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

        {/* Dedicated "About Us" Page */}
        {currentPage === 'about' && (
          <div className="py-6 bg-white min-h-[70vh]">
            <AboutSection
              onLearnMoreServices={() => handleNavigate('why-choose-us')}
              easyRead={easyRead}
            />
          </div>
        )}

        {/* Dedicated "Contact & Referrals" Page */}
        {currentPage === 'contact' && (
          <div className="py-6 bg-white min-h-[70vh]">
            <ContactSection
              initialService={selectedReferralService}
              easyRead={easyRead}
            />
          </div>
        )}
      </main>

      {/* Template Replica Footer with Good Rating next to CQC ID */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Mobile Easy Read Quick Button (Guarantees 1-tap toggle on all mobile browsers anywhere on the screen) */}
      <div className="sm:hidden fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setEasyRead(!easyRead)}
          className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full shadow-lg border text-xs font-extrabold cursor-pointer transition-all active:scale-95 ${
            easyRead 
              ? 'bg-amber-400 text-slate-950 border-amber-500 ring-2 ring-amber-300' 
              : 'bg-[#0A3679] text-white border-blue-400/50 hover:bg-blue-800'
          }`}
          aria-label="Toggle Easy Read Mode on mobile"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Easy Read: {easyRead ? 'ON' : 'OFF'}</span>
        </button>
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
