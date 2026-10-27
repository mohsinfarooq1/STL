import React, { useState } from 'react';
import { X, Send, CheckCircle2, HeartHandshake, Shield } from 'lucide-react';

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({
  isOpen,
  onClose,
  preselectedService = 'Supported Living'
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referralType, setReferralType] = useState('Social Worker');
  const [service, setService] = useState(preselectedService);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 space-y-5">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A3679] flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#0A3679] uppercase tracking-wider">
                Support to Lead Referral
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                Make a Care Referral
              </h3>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close referral dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="text-lg font-bold text-emerald-950">Referral Received</h4>
            <p className="text-sm text-emerald-800 leading-relaxed">
              Thank you, <strong>{name}</strong>. Our registered care manager will review the referral for <strong>{service}</strong> and connect with you within 24 hours.
            </p>
            <button
              onClick={handleClose}
              className="mt-2 px-5 py-2.5 text-xs font-bold text-white bg-[#0A3679] rounded-lg shadow-sm"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="bg-blue-50/70 p-3 rounded-lg border border-blue-100 flex items-center gap-2 text-blue-900">
              <Shield className="w-4 h-4 text-[#0A3679] shrink-0" />
              <span>We accept referrals from Social Workers, NHS Continuing Healthcare, and Families.</span>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. David Williams"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. david@council.gov.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Telephone *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 07738 549752"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Referrer Role
                </label>
                <select
                  value={referralType}
                  onChange={(e) => setReferralType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-sm bg-white"
                >
                  <option value="Social Worker">Local Authority Social Worker</option>
                  <option value="NHS Continuing Healthcare">NHS Continuing Healthcare</option>
                  <option value="Family Member / Guardian">Family Member / Guardian</option>
                  <option value="Person We Could Support">Person We Could Support (Self-Referral)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Service Package
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-sm bg-white"
                >
                  <option value="Supported Living">Supported Living</option>
                  <option value="Personal Care">Personal Care</option>
                  <option value="Community Support & Inclusion">Community Support & Inclusion</option>
                  <option value="Specialist Clinical & Complex Support">Specialist Clinical Support</option>
                  <option value="Care Assessment & Planning">Care Assessment</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Summary of Support Needs / Location in Oldham or Greater Manchester
              </label>
              <textarea
                rows={3}
                placeholder="Briefly describe the individual's needs, support hours, language preferences, or mobility requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0A3679] text-sm"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#0A3679] hover:bg-[#082a5e] rounded-lg shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Referral</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
