import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';
import { OurPartnersSection } from './OurPartnersSection';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/src/components/ui/card';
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

interface ContactSectionProps {
  initialService?: string;
  easyRead: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService = '', easyRead }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Family Member');
  const [service, setService] = useState(initialService || 'Living in Your Own Home');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  React.useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setFormError('Please enter your full name so we know who to ask for.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please provide a valid email address so our coordinator can reply.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, '').length < 9) {
      setFormError('Please provide a valid contact phone number (at least 9 digits).');
      return;
    }

    setFormError(null);
    setSubmitted(true);
  };

  return (
    <>
      <section id="contact" className="py-12 md:py-16 bg-paper-ruled">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="max-w-xl mx-auto text-center space-y-2 mb-10">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-foreground tracking-tight">
              {easyRead ? 'How to Contact Us' : 'Get in Touch With Us'}
            </h2>
            {easyRead && (
              <p className="text-xs sm:text-sm text-muted-foreground font-medium pt-1">
                You can call us on the phone, send an email, or write a quick message below. We are always happy to talk to you!
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* Left Column: Office & Direct Contact (5 cols) */}
            <div className="lg:col-span-5">
              <Card className="bg-secondary/70 p-6 gap-4">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Support to Lead Registered Office
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Direct phone and office details for families, social workers, and NHS commissioners.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-card border border-border text-primary flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-muted-foreground block">
                        Mobile &amp; Telephone
                      </span>
                      <a href={`tel:${CONTACT_INFO.mobile}`} className="text-sm font-bold tabular-nums text-primary hover:underline">
                        {CONTACT_INFO.mobileFormatted}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-card border border-border text-primary flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-muted-foreground block">
                        Email
                      </span>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-xs sm:text-sm font-semibold text-foreground hover:text-primary">
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-card border border-border text-primary flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-muted-foreground block">
                        Office Address
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-foreground leading-snug block">
                        {CONTACT_INFO.address}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div className="p-4 bg-card rounded-xl border border-border text-xs space-y-1">
                    <span className="font-bold block leading-tight text-primary">
                      Domiciliary Care &amp; Home Support
                    </span>
                    <span className="text-[11px] text-muted-foreground block leading-relaxed">
                      Supporting adults primarily with mental health needs and learning disabilities across Oldham and Greater Manchester.
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Structured Enquiry Form Card (7 cols) */}
            <div className="lg:col-span-7">
              <Card className="p-6 gap-5">
                <CardHeader>
                  <CardTitle className="text-xl">
                    Send an Enquiry or Referral
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Our care coordinator will respond promptly to discuss support options.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {submitted ? (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-2.5">
                      <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                      <h4 className="font-display text-base font-semibold text-emerald-950">
                        Thank you, {name}
                      </h4>
                      <p className="text-xs text-emerald-800">
                        Your enquiry for <strong>{service}</strong> has been received. We will contact you at {phone} or {email} shortly.
                      </p>
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage('');
                        }}
                        className="text-emerald-900"
                      >
                        Send another enquiry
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
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="contact-name">Full Name *</Label>
                          <Input
                            id="contact-name"
                            type="text"
                            required
                            placeholder="e.g. David Williams"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (formError) setFormError(null);
                            }}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <Label htmlFor="contact-role">I am contacting as *</Label>
                          <Select value={role} onValueChange={setRole}>
                            <SelectTrigger id="contact-role">
                              <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Social Worker">Local Authority Social Worker</SelectItem>
                              <SelectItem value="NHS CHC Lead">NHS Continuing Healthcare</SelectItem>
                              <SelectItem value="Family Member">Family Member / Carer</SelectItem>
                              <SelectItem value="Person We Could Support">Person Seeking Support</SelectItem>
                              <SelectItem value="Healthcare Professional">Healthcare Professional</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="contact-email">Email Address *</Label>
                          <Input
                            id="contact-email"
                            type="email"
                            required
                            placeholder="e.g. name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <Label htmlFor="contact-phone">Phone Number *</Label>
                          <Input
                            id="contact-phone"
                            type="tel"
                            required
                            placeholder="e.g. 07738 549752"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-service">Required Support Service</Label>
                        <Select value={service} onValueChange={setService}>
                          <SelectTrigger id="contact-service">
                            <SelectValue placeholder="Choose support service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Living in Your Own Home">Living in Your Own Home</SelectItem>
                            <SelectItem value="Supported Living">Supported Living</SelectItem>
                            <SelectItem value="Personal Care">Personal Care</SelectItem>
                            <SelectItem value="Community Support">Community Support</SelectItem>
                            <SelectItem value="Mental Health & Specialist Care">Mental Health &amp; Specialist Care</SelectItem>
                            <SelectItem value="Care Planning">Care Planning</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-message">Brief Message or Referral Notes</Label>
                        <Textarea
                          id="contact-message"
                          rows={3}
                          placeholder="Share any key goals, support hours, or communication preferences..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                      </div>

                      <Button type="submit" className="w-full">
                        <Send className="w-4 h-4" />
                        <span>Submit Enquiry</span>
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </section>
      <OurPartnersSection easyRead={easyRead} variant="cream" />
    </>
  );
};
