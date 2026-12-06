import React, { useState } from 'react';
import { QA_STATS } from '../data/careData';
import {
  CheckCircle2,
  Send
} from 'lucide-react';
import { easyReadListeningVoice } from '../assets/images';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui/table';
import { FeedbackSlideshow } from './FeedbackSlideshow';

interface FeedbackPageProps {
  easyRead: boolean;
}

export const FeedbackPage: React.FC<FeedbackPageProps> = ({ easyRead }) => {
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    role: 'Family Member',
    feedback: '',
    rating: 5
  });
  const [isSent, setIsSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackForm.feedback.trim()) {
      setFormError('Please enter your comments or feedback before submitting.');
      return;
    }
    setFormError(null);
    setIsSent(true);
  };

  return (
    <div className="py-12 md:py-16 bg-editorial-linen min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
            Feedback
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-normal pt-1">
            Real feedback from the people we support, families, and our dedicated team from the Annual Quality Assurance Survey.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner */}
        {easyRead && (
          <Card className="bg-amber-50 border-amber-300 p-6 sm:p-8">
            <CardContent className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-36 sm:w-44 aspect-square rounded-xl overflow-hidden border border-amber-200 shrink-0 bg-card">
                <img
                  src={easyReadListeningVoice}
                  alt="Easy Read listening and feedback illustration"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = './assets/images/easy_read_listening_voice_1793108163430.jpg';
                  }}
                />
              </div>
              <div className="space-y-2 text-foreground">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block">
                  Easy Read
                </span>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  What People Say About Us
                </h2>
                <ul className="space-y-1.5 text-sm sm:text-base font-medium">
                  <li>• People told us they feel happy and safe with our staff.</li>
                  <li>• 10 out of 10 people say our workers are kind and helpful.</li>
                  <li>• We listen to you if you want to change anything.</li>
                  <li>• You can always tell us your feelings!</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 4 Key QA Metrics + Structured Summary Table */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {QA_STATS.map((stat, idx) => (
              <Card key={idx} className="p-6 text-center items-center gap-1.5">
                <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums text-primary">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-foreground">
                  {stat.metric}
                </div>
                <div className="text-[11px] text-muted-foreground">
                  {stat.subtext}
                </div>
                <div className="text-[11px] font-semibold text-emerald-700 pt-1">
                  {stat.source}
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-6 gap-4">
            <CardHeader>
              <CardTitle className="text-lg">Annual Quality Assurance Breakdown</CardTitle>
              <CardDescription className="text-xs">
                Verified feedback metrics gathered from people we support, families, and support workers.
              </CardDescription>
            </CardHeader>
            <CardContent className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Survey Measure</TableHead>
                    <TableHead>Respondent Detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {QA_STATS.map((stat, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-semibold text-foreground">{stat.metric}</TableCell>
                      <TableCell className="text-muted-foreground">{stat.subtext}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

      </div>

      {/* Same Scrolling Feedback Section as Homepage */}
      <div className="my-12">
        <FeedbackSlideshow
          key="feedback-page-marquee"
          easyRead={easyRead}
          className="border-t"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Share Feedback Form Card */}
        <Card className="p-6 sm:p-8 max-w-2xl mx-auto gap-5">
          <CardHeader className="text-center">
            <CardTitle className="text-xl sm:text-2xl">
              Share Your Feedback With Us
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              We continually review and learn from your feedback to keep our care responsive and person-centred.
            </CardDescription>
          </CardHeader>

          <Separator />

          <CardContent>
            {isSent ? (
              <div className="py-6 text-center space-y-2.5 bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                <h4 className="font-display text-base font-semibold text-emerald-900">
                  Thank you for your feedback!
                </h4>
                <p className="text-xs text-emerald-800">
                  Your comments have been received by our management team in Oldham and will be reviewed with our Clinical Lead.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} noValidate className="space-y-4">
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
                    <Label htmlFor="feedback-name">Your Name (Optional)</Label>
                    <Input
                      id="feedback-name"
                      type="text"
                      value={feedbackForm.name}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                      placeholder="e.g. Family member or individual"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="feedback-role">I am a...</Label>
                    <Select
                      value={feedbackForm.role}
                      onValueChange={(val) => setFeedbackForm({ ...feedbackForm, role: val })}
                    >
                      <SelectTrigger id="feedback-role">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Person We Support">Person We Support</SelectItem>
                        <SelectItem value="Family Member">Family Member</SelectItem>
                        <SelectItem value="Support Worker">Support Worker</SelectItem>
                        <SelectItem value="Social Worker / Commissioner">Social Worker / Commissioner</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="feedback-message">Your Comments or Experience *</Label>
                  <Textarea
                    id="feedback-message"
                    required
                    rows={3}
                    value={feedbackForm.feedback}
                    onChange={(e) => {
                      setFeedbackForm({ ...feedbackForm, feedback: e.target.value });
                      if (formError) setFormError(null);
                    }}
                    placeholder="How has your experience with Support to Lead been? What went well or could be improved?"
                  />
                </div>

                <Button type="submit" className="w-full">
                  <Send className="w-4 h-4" />
                  <span>Submit Feedback</span>
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  );
};
