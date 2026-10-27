import React, { useState } from 'react';
import { 
  Heart, 
  GraduationCap, 
  CalendarClock, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Mail, 
  Phone, 
  Send, 
  ArrowRight, 
  Quote, 
  Users 
} from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';

interface WorkingWithUsPageProps {
  easyRead: boolean;
}

export const WorkingWithUsPage: React.FC<WorkingWithUsPageProps> = ({ easyRead }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    position: 'Support Worker (Full-Time)',
    hasExperience: 'no',
    hasCareCertificate: 'no',
    canDrive: 'no',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="py-10 md:py-16 bg-white min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            CAREERS & TEAM CULTURE
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Working With Us
          </h1>
          <div className="w-12 h-1 bg-[#0A3679] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-slate-600 font-normal pt-1">
            Join a supportive, values-led care provider in Oldham. We invest in our people, respect your personal commitments, and help you build a meaningful career in social care.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner & Illustration (When Easy Read is ON) */}
        {easyRead && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xs">
            <div className="w-36 sm:w-44 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-white">
              <img
                src="/src/assets/images/easy_read_friendly_care_1793108162969.jpg"
                alt="Easy Read friendly support worker illustration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                Easy Read
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Join Our Friendly Team
              </h2>
              <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                <li>• We are kind to our staff and help you learn new skills.</li>
                <li>• You get proper training and support every day.</li>
                <li>• We listen to you and give you flexible times to work.</li>
                <li>• You help people do the things they love!</li>
              </ul>
            </div>
          </div>
        )}

        {/* 4 Pillars of Working at Support to Lead */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-blue-100/80 text-[#0A3679] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Values-Based Recruitment
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We prioritize compassion, dignity, respect, and commitment over previous care experience alone. If you care deeply about people, we will provide all the mentoring and qualifications you need to thrive.
            </p>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-amber-100/80 text-amber-800 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Training & Funded Qualifications
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Full induction, complete Care Certificate, and funded Level 2, 3, and 5 Diplomas in Health and Social Care. Our Clinical Lead provides hands-on observation and pathways into nursing and specialized care roles.
            </p>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-emerald-100/80 text-emerald-800 flex items-center justify-center">
              <CalendarClock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Flexible Rotas for Real Life
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We understand family life. We accommodate staff with school-age children and caring duties with predictable hours, plus thoughtful rota adjustments for religious observances including Ramadan, Eid, and Christmas.
            </p>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-11 h-11 rounded-lg bg-purple-100/80 text-purple-800 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Permanent Familiar Teams
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Permanent familiar teams and staff matched and suited to each person we support. 100% of staff receive regular one-to-one supervision, alongside responsive 24/7 management support.
            </p>
          </div>
        </div>

        {/* What Our Support Workers Say - Authentic Survey Quotes */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
              ANNUAL QUALITY ASSURANCE SURVEY
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              What Our Support Workers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <Quote className="w-5 h-5 text-blue-500/70" />
              <p className="text-sm text-slate-700 italic leading-relaxed">
                "Whenever I have any problems either my house routine, my kids, and my job, my organisation helps me. The company gives workers flexibility so staff can work without pressure."
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">Support Worker</span>
                <span className="text-slate-500">Annual Quality Assurance Survey</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <Quote className="w-5 h-5 text-blue-500/70" />
              <p className="text-sm text-slate-700 italic leading-relaxed">
                "Management listens to concerns and is supportive in difficult times. I know concerns are listened to, taken seriously, and action is taken. I've seen real change after feedback."
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">Support Worker</span>
                <span className="text-slate-500">Annual Quality Assurance Survey</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <Quote className="w-5 h-5 text-blue-500/70" />
              <p className="text-sm text-slate-700 italic leading-relaxed">
                "The company has been good to me especially when I needed support during difficult times in my personal life. Personal beliefs and values are genuinely respected here."
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">Support Worker</span>
                <span className="text-slate-500">Annual Quality Assurance Survey</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <Quote className="w-5 h-5 text-blue-500/70" />
              <p className="text-sm text-slate-700 italic leading-relaxed">
                "I'm proud to be learning and doing things I never expected to do in my life. Management is helpful with staff in trainings... we get courses regularly to update our knowledge."
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">Support Worker</span>
                <span className="text-slate-500">Annual Quality Assurance Survey</span>
              </div>
            </div>
          </div>
        </div>

        {/* Current Vacancies & Application Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Vacancy Details (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A3679]">
              <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded font-bold">
                Actively Hiring
              </span>
              <span>Oldham & Greater Manchester</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Support Worker (Full-Time & Part-Time)
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We are seeking caring, dependable individuals to support adults with learning disabilities, physical disabilities, and health needs in their homes and community.
            </p>

            <div className="space-y-2 text-xs text-slate-700 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Competitive hourly rates above National Living Wage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Comprehensive paid induction & shadowing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Fully funded NVQ / Health & Social Care Diplomas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Predictable shift patterns & caring-friendly hours</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Direct Clinical Lead oversight & 24/7 on-call</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
              <div><strong>Office Location:</strong> {CONTACT_INFO.address}</div>
              <div><strong>Email:</strong> <a href={`mailto:${CONTACT_INFO.email}`} className="text-[#0A3679] hover:underline font-semibold">{CONTACT_INFO.email}</a></div>
              <div><strong>Direct Phone:</strong> <a href={`tel:${CONTACT_INFO.mobile}`} className="text-[#0A3679] hover:underline font-semibold">{CONTACT_INFO.mobileFormatted}</a></div>
            </div>
          </div>

          {/* Quick Application Form (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7">
            {isSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Application Received!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you for your interest in joining Support to Lead. Our registered recruitment team in Oldham will review your details and contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 text-xs text-[#0A3679] font-bold underline cursor-pointer"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    Apply or Register Your Interest
                  </h3>
                  <p className="text-xs text-slate-600">
                    No complicated forms needed. Fill in your details and we will get in touch for an informal discussion.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Khan"
                      className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 07738 549752"
                      className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@example.co.uk"
                      className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Role Preference
                    </label>
                    <select
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                    >
                      <option>Support Worker (Full-Time)</option>
                      <option>Support Worker (Part-Time)</option>
                      <option>Support Worker (Weekend / Flexible)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Do you drive?</label>
                    <select
                      value={formData.canDrive}
                      onChange={(e) => setFormData({ ...formData, canDrive: e.target.value })}
                      className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    >
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Care experience?</label>
                    <select
                      value={formData.hasExperience}
                      onChange={(e) => setFormData({ ...formData, hasExperience: e.target.value })}
                      className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    >
                      <option value="yes">Yes</option>
                      <option value="no">No / New to care</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Care Certificate?</label>
                    <select
                      value={formData.hasCareCertificate}
                      onChange={(e) => setFormData({ ...formData, hasCareCertificate: e.target.value })}
                      className="w-full px-2 py-1.5 bg-white border border-slate-300 rounded text-xs"
                    >
                      <option value="yes">Yes</option>
                      <option value="no">Not yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tell us a little about yourself or your availability
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Looking for school-friendly hours, live locally in Oldham..."
                    className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-[#0A3679] hover:bg-[#082a5e] text-white text-xs sm:text-sm font-bold rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Application...' : 'Submit Application'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
