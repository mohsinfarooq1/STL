import { CONTACT_INFO } from '../data/careData';

export interface FormFieldEntry {
  label: string;
  value: string;
}

export interface FormSubmissionPayload {
  subject: string;
  senderName: string;
  senderEmail: string;
  fields: FormFieldEntry[];
}

export interface FormSubmissionResult {
  mode: 'direct' | 'mailto';
  mailtoUrl: string;
  plainTextSummary: string;
}

const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();

export function buildMailtoFallback(payload: FormSubmissionPayload): {
  mailtoUrl: string;
  plainTextSummary: string;
} {
  const lines = payload.fields
    .filter((f) => f.value.trim().length > 0)
    .map((f) => `${f.label}: ${f.value.trim()}`);

  const plainTextSummary = `${lines.join('\n')}\n\nSubmitted via supporttolead.co.uk`;
  const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    payload.subject
  )}&body=${encodeURIComponent(plainTextSummary)}`;

  return { mailtoUrl, plainTextSummary };
}

export async function submitSiteForm(
  payload: FormSubmissionPayload
): Promise<FormSubmissionResult> {
  const { mailtoUrl, plainTextSummary } = buildMailtoFallback(payload);

  if (WEB3FORMS_ACCESS_KEY) {
    const formData = new FormData();
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('subject', payload.subject);
    formData.append('from_name', 'Support to Lead Website');
    formData.append('name', payload.senderName.trim());
    formData.append('email', payload.senderEmail.trim());
    formData.append('replyto', payload.senderEmail.trim());

    for (const field of payload.fields) {
      if (field.value.trim()) {
        formData.append(field.label, field.value.trim());
      }
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.success) {
      throw new Error(data?.message || 'Unable to send form automatically right now.');
    }

    return {
      mode: 'direct',
      mailtoUrl,
      plainTextSummary,
    };
  }

  // Fallback when no Web3Forms access key is configured yet:
  // open the visitor's email client pre-addressed to admin@supporttolead.co.uk
  window.location.href = mailtoUrl;

  return {
    mode: 'mailto',
    mailtoUrl,
    plainTextSummary,
  };
}
