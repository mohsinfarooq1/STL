import React, { useState } from 'react';
import { TESTIMONIALS, QA_STATS, CONTACT_INFO } from '../data/careData';
import { Testimonial } from '../types';
import { 
  Quote, 
  Star, 
  CheckCircle2, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  MessageSquare, 
  Send 
} from 'lucide-react';

interface FeedbackPageProps {
  easyRead: boolean;
}

export const FeedbackPage: React.FC<FeedbackPageProps> = ({ easyRead }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    role: 'Family Member',
    feedback: '',
    rating: 5
  });
  const [isSent, setIsSent] = useState(false);

  const filterOptions = ['All', 'People We Support', 'Family Members', 'Support Workers'];

  const filteredTestimonials = selectedFilter === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => {
        if (selectedFilter === 'People We Support') return t.category === 'Person We Support';
        if (selectedFilter === 'Family Members') return t.category === 'Family Member';
        if (selectedFilter === 'Support Workers') return t.category === 'Care Staff';
        return true;
      });

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="py-10 md:py-16 bg-white min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            VOICES & EXPERIENCES
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Feedback
          </h1>
          <div className="w-12 h-1 bg-[#0A3679] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-slate-600 font-normal pt-1">
            Real feedback from the people we support, families, and our dedicated team from the Annual Quality Assurance Survey.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner & Illustration (When Easy Read is ON) */}
        {easyRead && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-xs">
            <div className="w-36 sm:w-44 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-white">
              <img
                src="/src/assets/images/easy_read_listening_voice_1793108163430.jpg"
                alt="Easy Read listening and feedback illustration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                Easy Read
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                What People Say About Us
              </h2>
              <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                <li>• People told us they feel happy and safe with our staff.</li>
                <li>• 10 out of 10 people say our workers are kind and helpful.</li>
                <li>• We listen to you if you want to change anything.</li>
                <li>• You can always tell us your feelings!</li>
              </ul>
            </div>
          </div>
        )}

        {/* 4 Key QA Metrics from Annual Survey */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {QA_STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center space-y-1 hover:border-blue-300 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0A3679]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-800">
                {stat.metric}
              </div>
              <div className="text-[11px] text-slate-500">
                {stat.subtext}
              </div>
              <div className="text-[10px] font-semibold text-emerald-700 pt-1">
                ✓ {stat.source}
              </div>
            </div>
          ))}
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedFilter === opt
                  ? 'bg-[#0A3679] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs hover:border-blue-300 hover:shadow-xs transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating stars & Category badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#0A3679]">
                    {item.category}
                  </span>
                </div>

                <Quote className="w-5 h-5 text-blue-400/80" />

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{item.author}</div>
                  <div className="text-slate-500">{item.role}</div>
                </div>
                <div className="text-[10px] text-emerald-700 font-medium text-right">
                  {item.verifiedSource}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Share Feedback Form */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto space-y-4">
          <div className="text-center space-y-1">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Share Your Feedback With Us
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              We continually review and learn from your feedback to keep our care responsive and person-centred.
            </p>
          </div>

          {isSent ? (
            <div className="py-6 text-center space-y-2 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="text-base font-bold text-emerald-900">Thank you for your feedback!</h4>
              <p className="text-xs text-emerald-800">
                Your comments have been received by our management team in Oldham and will be reviewed with our Clinical Lead.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={feedbackForm.name}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                    placeholder="e.g. Family member or individual"
                    className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    I am a...
                  </label>
                  <select
                    value={feedbackForm.role}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, role: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                  >
                    <option>Person We Support</option>
                    <option>Family Member</option>
                    <option>Support Worker</option>
                    <option>Social Worker / Commissioner</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Comments or Experience *
                </label>
                <textarea
                  required
                  rows={3}
                  value={feedbackForm.feedback}
                  onChange={(e) => setFeedbackForm({ ...feedbackForm, feedback: e.target.value })}
                  placeholder="How has your experience with Support to Lead been? What went well or could be improved?"
                  className="w-full text-xs sm:text-sm px-3 py-2 bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-[#0A3679] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#0A3679] hover:bg-[#082a5e] text-white text-xs sm:text-sm font-bold rounded-lg shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Feedback</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
