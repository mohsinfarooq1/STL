import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';

interface ContactSectionProps {
  initialService?: string;
  easyRead: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService = '', easyRead }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Family Member');
  const [service, setService] = useState(initialService || 'Supported Living');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-10 md:py-14 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center space-y-1.5 mb-8">
          <span className="text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            CONTACT & REFERRALS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch With Us
          </h2>
          <div className="w-10 h-1 bg-[#0A3679] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Office & Direct Contact (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Support to Lead Registered Office
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-[#0A3679] flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 block">Mobile & Telephone</span>
                    <a href={`tel:${CONTACT_INFO.mobile}`} className="text-sm font-bold text-[#0A3679] hover:underline">
                      {CONTACT_INFO.mobileFormatted}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-[#0A3679] flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 block">Email</span>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#0A3679]">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 text-[#0A3679] flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 block">Office Address</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug block">
                      {CONTACT_INFO.address}
                    </span>
                  </div>
                </div>
              </div>

              {/* CQC Link Badge */}
              <div className="pt-2 border-t border-slate-200">
                <a
                  href={CONTACT_INFO.cqcUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200 text-xs text-slate-800 hover:border-blue-400 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block leading-tight">
                        CQC Registered · Rating: Good
                      </span>
                      <span className="text-[10px] text-slate-500">
                        Location ID: {CONTACT_INFO.cqcLocationId}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Send an Enquiry or Referral
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Our care coordinator will respond promptly to discuss support options.
                </p>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-emerald-950">Thank you, {name}</h4>
                  <p className="text-xs text-emerald-800">
                    Your enquiry for <strong>{service}</strong> has been received. We will contact you at {phone} or {email} shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="text-xs font-semibold text-emerald-900 underline pt-1"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-0.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. David Williams"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-0.5">
                        I am contacting as: *
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-xs sm:text-sm bg-white"
                      >
                        <option value="Social Worker">Local Authority Social Worker</option>
                        <option value="NHS CHC Lead">NHS Continuing Healthcare</option>
                        <option value="Family Member">Family Member / Carer</option>
                        <option value="Person We Could Support">Person Seeking Support</option>
                        <option value="Healthcare Professional">Healthcare Professional</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-0.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-0.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 07738 549752"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-0.5">
                      Required Support Service
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-xs sm:text-sm bg-white"
                    >
                      <option value="Supported Living">Supported Living</option>
                      <option value="Personal Care">Personal Care</option>
                      <option value="Community Support">Community Support</option>
                      <option value="Specialist Support">Specialist Support</option>
                      <option value="Care Planning">Care Planning</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-0.5">
                      Brief Message or Referral Notes
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Share any key goals, support hours, or communication preferences..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-xs sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-bold text-white bg-[#0A3679] hover:bg-[#082a5e] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
