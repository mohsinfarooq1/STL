import React, { useState } from 'react';
import { Send, CheckCircle2, HeartHandshake, Shield } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Textarea } from '@/src/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select';
import { Separator } from '@/src/components/ui/separator';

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
  const [formError, setFormError] = useState<string | null>(null);

  React.useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide a valid email address so we can respond.');
      return;
    }
    if (!phone.trim() || phone.trim().replace(/\D/g, '').length < 9) {
      setFormError('Please enter a valid telephone number (at least 9 digits).');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormError(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="p-6 sm:p-8 gap-5">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-secondary border border-border text-primary flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <DialogTitle>Make a Care Referral</DialogTitle>
          </div>
          <DialogDescription className="pt-1">
            Submit a care enquiry for Supported Living, Domiciliary Care, or Personal Care in Oldham &amp; Greater Manchester.
          </DialogDescription>
        </DialogHeader>

        <Separator />

        {submitted ? (
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
            <h4 className="font-display text-xl font-semibold text-emerald-950">Referral Received</h4>
            <p className="text-sm text-emerald-900 leading-relaxed">
              Thank you, <strong>{name}</strong>. Our registered care manager will review the referral for <strong>{service}</strong> and connect with you within 24 hours.
            </p>
            <Button type="button" onClick={handleClose} className="mt-2">
              Close Window
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {formError && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/30 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-destructive"
              >
                {formError}
              </div>
            )}
            <div className="bg-secondary p-3.5 rounded-lg border border-border flex items-center gap-2.5 text-xs text-foreground">
              <Shield className="w-4 h-4 text-primary shrink-0" />
              <span>We accept referrals from Social Workers, NHS Continuing Healthcare, and Families.</span>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="referral-name">Your Full Name *</Label>
              <Input
                id="referral-name"
                type="text"
                required
                placeholder="e.g. David Williams"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="referral-email">Email Address *</Label>
                <Input
                  id="referral-email"
                  type="email"
                  required
                  placeholder="e.g. david@council.gov.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="referral-phone">Telephone *</Label>
                <Input
                  id="referral-phone"
                  type="tel"
                  required
                  placeholder="e.g. 07738 549752"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="referral-role">Referrer Role</Label>
                <Select value={referralType} onValueChange={setReferralType}>
                  <SelectTrigger id="referral-role">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Social Worker">Local Authority Social Worker</SelectItem>
                    <SelectItem value="NHS Continuing Healthcare">NHS Continuing Healthcare</SelectItem>
                    <SelectItem value="Family Member / Guardian">Family Member / Guardian</SelectItem>
                    <SelectItem value="Person We Could Support">Person We Could Support (Self-Referral)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="referral-service">Service Package</Label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger id="referral-service">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Supported Living">Supported Living</SelectItem>
                    <SelectItem value="Living in Your Own Home">Living in Your Own Home</SelectItem>
                    <SelectItem value="Personal Care">Personal Care</SelectItem>
                    <SelectItem value="Community Support & Inclusion">Community Support &amp; Inclusion</SelectItem>
                    <SelectItem value="Specialist Clinical & Complex Support">Specialist Clinical Support</SelectItem>
                    <SelectItem value="Care Assessment & Planning">Care Assessment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="referral-notes">
                Summary of Support Needs / Location in Oldham or Greater Manchester
              </Label>
              <Textarea
                id="referral-notes"
                rows={3}
                placeholder="Briefly describe the individual's needs, support hours, language preferences, or mobility requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit">
                <Send className="w-4 h-4" />
                <span>Submit Referral</span>
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
