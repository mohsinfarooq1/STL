import React, { useState, useRef } from 'react';
import {
  Heart,
  GraduationCap,
  CalendarClock,
  ShieldCheck,
  CheckCircle2,
  Send,
  ArrowRight,
  Quote,
  Users,
  Award,
  MapPin,
  Check,
  Mail,
  Copy
} from 'lucide-react';
import { CONTACT_INFO } from '../data/careData';
import { OurPartnersSection } from './OurPartnersSection';
import {
  buildMailtoFallback,
  submitSiteForm,
  type FormSubmissionPayload,
  type FormSubmissionResult,
} from '../lib/formSubmission';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui/table';

interface WorkingWithUsPageProps {
  easyRead: boolean;
}

export const WorkingWithUsPage: React.FC<WorkingWithUsPageProps> = ({ easyRead }) => {
  const applicationFormRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    position: 'Senior Carer – Supported Living (Vacancy 1 of 2)',
    qualification: 'NVQ / Level 3 Health & Social Care (or higher)',
    hasExperience: 'yes',
    hasCareCertificate: 'yes',
    canDrive: 'yes',
    notes: ''
  });
  const [submissionResult, setSubmissionResult] = useState<FormSubmissionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectRoleAndApply = (roleName: string) => {
    setFormData(prev => ({ ...prev, position: roleName }));
    if (applicationFormRef.current) {
      applicationFormRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().replace(/\D/g, '').length < 9) {
      setFormError('Please enter a valid contact phone number (at least 9 digits).');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const payload: FormSubmissionPayload = {
      subject: `Job Application: ${formData.position} – ${formData.name.trim()}`,
      senderName: formData.name.trim(),
      senderEmail: formData.email.trim(),
      fields: [
        { label: 'Form Type', value: 'Job Application' },
        { label: 'Full Name', value: formData.name.trim() },
        { label: 'Contact Phone', value: formData.phone.trim() },
        { label: 'Email Address', value: formData.email.trim() },
        { label: 'Role Applying For', value: formData.position },
        { label: 'Qualifications Held', value: formData.qualification },
        { label: 'Driving Licence & Car', value: formData.canDrive },
        { label: 'Prior Care Experience', value: formData.hasExperience },
        { label: 'Background & Availability', value: formData.notes.trim() || 'Not provided' },
      ],
    };

    setFormError(null);
    setFallbackMailto(null);
    setIsSubmitting(true);

    try {
      const result = await submitSiteForm(payload);
      setSubmissionResult(result);
    } catch {
      const { mailtoUrl } = buildMailtoFallback(payload);
      setFallbackMailto(mailtoUrl);
      setFormError(
        `We could not send your application automatically right now. Please click "Email ${CONTACT_INFO.email}" below or call ${CONTACT_INFO.mobileFormatted}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDetails = async () => {
    if (!submissionResult) return;
    try {
      await navigator.clipboard.writeText(submissionResult.plainTextSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures on restricted browsers
    }
  };

  const vacancyOverview = [
    {
      role: 'Senior Carer / Senior Support Worker',
      setting: 'Supported Living Services',
      hours: 'Full-Time (37.5 hrs)',
      pay: '£13.80 – £14.80 / hr + sleep-in',
      value: 'Senior Carer – Supported Living (Vacancy 1 of 2)',
    },
    {
      role: 'Senior Carer – Community & Domiciliary',
      setting: 'Domiciliary Home Visits',
      hours: 'Full-Time (37.5 hrs)',
      pay: '£13.80 – £14.80 / hr + 45p/mi',
      value: 'Senior Carer – Community & Domiciliary (Vacancy 2 of 2)',
    },
    {
      role: 'Support Worker',
      setting: 'Supported Living & Home Care',
      hours: 'Full-Time / Part-Time / Bank',
      pay: 'Paid induction & Care Certificate',
      value: 'Support Worker (Full-Time)',
    },
  ];

  return (
    <div className="pt-12 md:pt-16 bg-editorial-linen min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-12 md:pb-16">

        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
            Working With Us
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-normal max-w-xl mx-auto">
            Join a supportive, values-led care team in Oldham. We invest in our people, respect your personal commitments, and help you build a rewarding career in social care.
          </p>
        </div>

        {/* 4 Pillars of Working at Support to Lead */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className={`p-6 gap-4 transition-colors ${easyRead ? 'border-amber-400' : 'hover:border-primary/45'}`}>
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200/60">
              <Heart className="w-6 h-6" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">
                {easyRead ? 'Kindness & Caring Heart' : 'Values-Based Recruitment'}
              </CardTitle>
              <CardDescription>
                {easyRead
                  ? 'You do not need years of care experience to join us. If you are kind, polite, and truly care about helping people, we will teach you everything!'
                  : 'We prioritize compassion, dignity, respect, and commitment over previous care experience alone. If you care deeply about people, we will provide all the mentoring and qualifications you need to thrive.'}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className={`p-6 gap-4 transition-colors ${easyRead ? 'border-amber-400' : 'hover:border-primary/45'}`}>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200/60">
              <GraduationCap className="w-6 h-6" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">
                {easyRead ? 'Full Paid Training & Support' : 'Training & Professional Development'}
              </CardTitle>
              <CardDescription>
                {easyRead
                  ? 'We pay you while you train. Our Clinical Lead and managers show you step-by-step how to support people safely, take medicines, and learn new skills.'
                  : 'Full induction, complete Care Certificate, and specialist care training modules tailored to each role. Our Clinical Lead provides hands-on observation, regular supervision, and clear pathways into advanced care roles.'}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className={`p-6 gap-4 transition-colors ${easyRead ? 'border-amber-400' : 'hover:border-primary/45'}`}>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/60">
              <CalendarClock className="w-6 h-6" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">
                {easyRead ? 'Flexible Work Times' : 'Flexible Rotas for Real Life'}
              </CardTitle>
              <CardDescription>
                {easyRead
                  ? 'We understand family life. We give you predictable rotas that fit around your children and caring duties, plus time off for holidays and religious festivals.'
                  : 'We understand family life. We accommodate staff with school-age children and caring duties with predictable hours, plus thoughtful rota adjustments for religious observances including Ramadan, Eid, and Christmas.'}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className={`p-6 gap-4 transition-colors ${easyRead ? 'border-amber-400' : 'hover:border-primary/45'}`}>
            <div className="w-12 h-12 rounded-xl bg-secondary text-primary flex items-center justify-center border border-border">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">
                {easyRead ? 'Friendly Familiar Teams' : 'Permanent Familiar Teams'}
              </CardTitle>
              <CardDescription>
                {easyRead
                  ? 'You work with regular friendly colleagues and support the same familiar individuals. Our managers are on-call 24 hours a day to help and guide you.'
                  : 'Permanent familiar teams and staff matched and suited to each person we support. All staff receive regular one-to-one supervision, alongside responsive 24/7 management support.'}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* What Our Support Workers Say */}
        <Card className="p-6 sm:p-8 gap-6">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl sm:text-3xl">
              What Our Support Workers Say
            </CardTitle>
          </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '"Whenever I have any problems either my house routine, my kids, and my job, my organisation helps me. The company gives workers flexibility so staff can work without pressure."',
              '"Management listens to concerns and is supportive in difficult times. I know concerns are listened to, taken seriously, and action is taken. I\'ve seen real change after feedback."',
              '"The company has been good to me especially when I needed support during difficult times in my personal life. Personal beliefs and values are genuinely respected here."',
              '"I\'m proud to be learning and doing things I never expected to do in my life. Management is helpful with staff in trainings... we get courses regularly to update our knowledge."'
            ].map((quote, idx) => (
              <div key={idx} className="bg-secondary/70 p-5 rounded-xl border border-border space-y-3">
                <Quote className="w-5 h-5 text-primary/40" />
                <p className="font-display text-sm sm:text-base text-foreground italic leading-relaxed">
                  {quote}
                </p>
                <div className="pt-2.5 border-t border-border flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">Support Worker</span>
                  <span className="text-muted-foreground">Annual Quality Assurance Survey</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Current Vacancies */}
        <div className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
              Senior Carer Vacancies (2 Positions)
            </h2>
            <p className="text-sm text-muted-foreground font-normal">
              We are actively hiring two experienced, empathetic Senior Carers to guide our frontline teams, mentor support workers, and maintain our high standard of person-centred care in Oldham.
            </p>
          </div>

          {/* Open Roles Overview Table */}
          <Card className="p-6 gap-4">
            <CardHeader>
              <CardTitle className="text-lg">Current Opportunities Overview</CardTitle>
              <CardDescription className="text-xs">
                Compare open care roles across Supported Living and Domiciliary Services in Oldham.
              </CardDescription>
            </CardHeader>
            <CardContent className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Service Setting</TableHead>
                    <TableHead>Contract</TableHead>
                    <TableHead>Pay &amp; Benefits</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vacancyOverview.map((v) => (
                    <TableRow key={v.value}>
                      <TableCell className="font-semibold text-foreground">{v.role}</TableCell>
                      <TableCell className="text-muted-foreground">{v.setting}</TableCell>
                      <TableCell className="tabular-nums text-xs font-medium">{v.hours}</TableCell>
                      <TableCell className="tabular-nums text-xs text-primary font-semibold">{v.pay}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => selectRoleAndApply(v.value)}
                        >
                          Select
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Grid of the 2 Senior Carer Roles */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vacancy 1 */}
            <Card className="p-6 justify-between gap-5 hover:border-primary/45 transition-colors">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-border pb-3">
                  <span className="inline-flex items-center gap-1.5 font-bold text-amber-800 uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>Vacancy 1 of 2 · Supported Living</span>
                  </span>
                  <span className="font-semibold tabular-nums text-emerald-800">
                    Full-Time (37.5 hrs)
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Senior Carer / Senior Support Worker
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>Supported Living Services · Oldham &amp; Greater Manchester</span>
                  </div>
                </div>

                <div className="p-4 bg-secondary rounded-xl border border-border text-xs text-muted-foreground space-y-1">
                  <div className="font-bold tabular-nums text-foreground flex items-center gap-1.5 text-sm">
                    <span>£13.80 – £14.80 / hour</span>
                    <span className="text-xs font-normal text-muted-foreground">(DOE) + sleep-in allowance</span>
                  </div>
                  <p>Plus leadership progression pathways, paid breaks, and company pension.</p>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Lead shift teams supporting adults with learning disabilities and complex needs in our friendly supported living residences. You will foster an empowering home atmosphere where each person thrives.
                </p>

                <div className="space-y-2 text-xs text-foreground pt-3 border-t border-border">
                  <div className="font-bold">Key Responsibilities:</div>
                  {[
                    'Coordinate daily shift rotas, handovers, and community activities',
                    'Administer medication and lead MAR chart / compliance audits',
                    'Update person-centred care plans, outcome logs, and risk assessments',
                    'Direct liaison with Clinical Lead, family circles, and social workers'
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-muted-foreground bg-background p-3.5 rounded-xl border border-border">
                  <strong className="text-foreground">Requirements:</strong> NVQ / Level 3 in Health and Social Care (or near completion) + 1+ year experience in supported living / learning disabilities.
                </div>
              </div>

              <Button
                type="button"
                onClick={() => selectRoleAndApply('Senior Carer – Supported Living (Vacancy 1 of 2)')}
                className="w-full"
              >
                <span>Apply for Supported Living Senior Role</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Card>

            {/* Vacancy 2 */}
            <Card className="p-6 justify-between gap-5 hover:border-primary/45 transition-colors">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-border pb-3">
                  <span className="inline-flex items-center gap-1.5 font-bold text-primary uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5 text-primary" />
                    <span>Vacancy 2 of 2 · Community Care</span>
                  </span>
                  <span className="font-semibold tabular-nums text-emerald-800">
                    Full-Time (37.5 hrs)
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Senior Carer – Community &amp; Domiciliary
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>Domiciliary Home Visits · Oldham &amp; Surrounding Boroughs</span>
                  </div>
                </div>

                <div className="p-4 bg-secondary rounded-xl border border-border text-xs text-muted-foreground space-y-1">
                  <div className="font-bold tabular-nums text-primary flex items-center gap-1.5 text-sm">
                    <span>£13.80 – £14.80 / hour</span>
                    <span className="text-xs font-normal text-muted-foreground">+ paid mileage (45p/mi)</span>
                  </div>
                  <p>Plus paid travel time, weekend enhancements, and company smartphone.</p>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Support adults in their family homes across Oldham with dignity, respect, and high clinical safety. You will mentor new support workers and ensure our high CQC standards are maintained on every visit.
                </p>

                <div className="space-y-2 text-xs text-foreground pt-3 border-t border-border">
                  <div className="font-bold">Key Responsibilities:</div>
                  {[
                    'Conduct field spot checks, staff competencies, and care reviews',
                    'Coordinate community rounds and support complex clinical care calls',
                    'Shadow and mentor new support workers through their induction',
                    'Work directly with local GPs, District Nurses, and social care teams'
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-muted-foreground bg-background p-3.5 rounded-xl border border-border">
                  <strong className="text-foreground">Requirements:</strong> NVQ / Level 3 in Health and Social Care + UK Driving Licence &amp; car access + experience in domiciliary care.
                </div>
              </div>

              <Button
                type="button"
                onClick={() => selectRoleAndApply('Senior Carer – Community & Domiciliary (Vacancy 2 of 2)')}
                className="w-full"
              >
                <span>Apply for Community Senior Role</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Card>
          </div>

          {/* Also Hiring Support Workers Banner */}
          <Card className="p-6 flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-foreground">
                <Users className="w-4 h-4 text-emerald-700" />
                <span>Also Hiring: Support Workers (Full-Time &amp; Part-Time)</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-xl">
                New to care or looking for rewarding shifts? We provide full induction, paid training, and Care Certificate completion. Values come first!
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => selectRoleAndApply('Support Worker (Full-Time)')}
            >
              Apply as Support Worker
            </Button>
          </Card>
        </div>

        {/* Quick Application Form Card */}
        <div ref={applicationFormRef} id="application-form" className="scroll-mt-24">
          <Card className="p-6 sm:p-8 gap-6">
            {submissionResult ? (
              <div className="py-12 text-center space-y-4 max-w-md mx-auto">
                {submissionResult.mode === 'direct' ? (
                  <>
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-foreground">Application Sent!</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Thank you for applying to join Support to Lead. Your application has been sent to <strong>{CONTACT_INFO.email}</strong>, and our management team in Oldham will get in touch within 24–48 hours.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto">
                      <Mail className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-foreground">Send Your Application Email</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Your application details have been prepared for <strong>{CONTACT_INFO.email}</strong>. Click send in your email app to deliver it, or copy the details below to paste into webmail.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <Button asChild size="sm">
                        <a href={submissionResult.mailtoUrl}>
                          <Mail className="w-4 h-4" />
                          <span>Open Email App</span>
                        </a>
                      </Button>
                      <Button type="button" variant="outline" size="sm" onClick={handleCopyDetails}>
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? 'Details Copied' : 'Copy Details'}</span>
                      </Button>
                    </div>
                  </>
                )}
                <div className="p-3 bg-secondary rounded-xl text-xs text-muted-foreground">
                  Role Applied For: <strong className="text-foreground">{formData.position}</strong>
                </div>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={() => {
                    setSubmissionResult(null);
                    setCopied(false);
                  }}
                >
                  Submit another application or update details
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-border pb-4 space-y-1">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground">
                    Apply for Senior Carer or Support Worker Roles
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    No complicated forms or upload required. Share your contact details and qualifications, and we will arrange an informal call.
                  </p>
                </div>
                {formError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-destructive/30 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-destructive space-y-2"
                  >
                    <p>{formError}</p>
                    {fallbackMailto && (
                      <Button asChild size="sm" variant="outline" className="bg-white text-foreground">
                        <a href={fallbackMailto}>
                          <Mail className="w-3.5 h-3.5" />
                          <span>Email {CONTACT_INFO.email}</span>
                        </a>
                      </Button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="app-name">Full Name *</Label>
                    <Input
                      id="app-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rachel Jenkins"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="app-phone">Contact Phone *</Label>
                    <Input
                      id="app-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 07738 549752"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="app-email">Email Address *</Label>
                    <Input
                      id="app-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rachel@example.co.uk"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="app-position">Role Applying For *</Label>
                    <Select
                      value={formData.position}
                      onValueChange={(val) => setFormData({ ...formData, position: val })}
                    >
                      <SelectTrigger id="app-position">
                        <SelectValue placeholder="Choose role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Senior Carer – Supported Living (Vacancy 1 of 2)">
                          Senior Carer – Supported Living (Vacancy 1 of 2)
                        </SelectItem>
                        <SelectItem value="Senior Carer – Community & Domiciliary (Vacancy 2 of 2)">
                          Senior Carer – Community &amp; Domiciliary (Vacancy 2 of 2)
                        </SelectItem>
                        <SelectItem value="Support Worker (Full-Time)">Support Worker (Full-Time)</SelectItem>
                        <SelectItem value="Support Worker (Part-Time)">Support Worker (Part-Time)</SelectItem>
                        <SelectItem value="Bank / Flexible Support Worker">Bank / Flexible Support Worker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="app-qualification">Qualifications Held</Label>
                    <Select
                      value={formData.qualification}
                      onValueChange={(val) => setFormData({ ...formData, qualification: val })}
                    >
                      <SelectTrigger id="app-qualification">
                        <SelectValue placeholder="Select qualification" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NVQ / Level 3 Health & Social Care (or higher)">
                          NVQ / Level 3 Health &amp; Social Care (or higher)
                        </SelectItem>
                        <SelectItem value="NVQ / Level 2 Health & Social Care">
                          NVQ / Level 2 Health &amp; Social Care
                        </SelectItem>
                        <SelectItem value="Care Certificate">Care Certificate</SelectItem>
                        <SelectItem value="Level 4 / 5 Leadership">Level 4 / 5 Leadership</SelectItem>
                        <SelectItem value="Working towards qualification">Working towards qualification</SelectItem>
                        <SelectItem value="None yet / Keen to train">None yet / Keen to train</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="app-drive">Driving licence &amp; car?</Label>
                    <Select
                      value={formData.canDrive}
                      onValueChange={(val) => setFormData({ ...formData, canDrive: val })}
                    >
                      <SelectTrigger id="app-drive">
                        <SelectValue placeholder="Driving status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes - Full UK Licence &amp; Car</SelectItem>
                        <SelectItem value="licence-only">Yes - Licence only (no vehicle)</SelectItem>
                        <SelectItem value="no">No - Public transport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="app-exp">Prior care experience?</Label>
                    <Select
                      value={formData.hasExperience}
                      onValueChange={(val) => setFormData({ ...formData, hasExperience: val })}
                    >
                      <SelectTrigger id="app-exp">
                        <SelectValue placeholder="Experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">2+ years senior / care experience</SelectItem>
                        <SelectItem value="1-year">1 year care experience</SelectItem>
                        <SelectItem value="no">New to care (values-first)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="app-notes">
                    Brief note about your background, availability, or motivation
                  </Label>
                  <Textarea
                    id="app-notes"
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Experienced in medication audits and autism support, living in Oldham, available full-time..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Equal opportunity employer. DBS check and references completed prior to starting.</span>
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto px-7">
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending Application...' : 'Submit Application'}</span>
                  </Button>
                </div>

                <Separator />

                <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground gap-3">
                  <div>Office: {CONTACT_INFO.address}</div>
                  <div>Direct Phone: <a href={`tel:${CONTACT_INFO.mobile}`} className="text-primary font-bold tabular-nums hover:underline">{CONTACT_INFO.mobileFormatted}</a></div>
                  <div>Email: <a href={`mailto:${CONTACT_INFO.email}`} className="text-primary font-bold hover:underline">{CONTACT_INFO.email}</a></div>
                </div>
              </form>
            )}
          </Card>
        </div>

      </div>
      <OurPartnersSection easyRead={easyRead} variant="white" />
    </div>
  );
};
