import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_CONFIG } from '../data/clinic';

interface AppointmentFormProps {
  preselectedTreatment?: string;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  email: string;
  preferredTreatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  preferredTreatment?: string;
  preferredDate?: string;
  preferredTime?: string;
  consent?: string;
}

const TIME_SLOTS = [
  'Morning (09:30 AM – 01:00 PM)',
  'Afternoon (01:00 PM – 04:30 PM)',
  'Evening (04:30 PM – 08:00 PM)',
];

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ preselectedTreatment }) => {
  const shouldReduceMotion = useReducedMotion();
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const lastSubmissionRef = useRef<number>(0);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobileNumber: '',
    email: '',
    preferredTreatment: preselectedTreatment || CLINIC_CONFIG.appointmentOptions[0],
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    message: '',
    consent: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [submittedPayload, setSubmittedPayload] = useState<FormState | null>(null);

  useEffect(() => {
    if (
      preselectedTreatment &&
      (CLINIC_CONFIG.appointmentOptions as readonly string[]).includes(preselectedTreatment)
    ) {
      setForm((prev) => ({ ...prev, preferredTreatment: preselectedTreatment }));
    }
  }, [preselectedTreatment]);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = data.mobileNumber.replace(/[\s\-()]/g, '');
    const phoneRegex = /^(\+?\d{10,14})$/;
    if (!digitsOnly || !phoneRegex.test(digitsOnly)) {
      next.mobileNumber = 'Please enter a valid 10-digit mobile number (with optional +91).';
    }

    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        next.email = 'Please enter a valid email address or leave it blank.';
      }
    }

    if (!data.preferredTreatment) {
      next.preferredTreatment = 'Please choose a treatment category.';
    }

    if (!data.preferredDate) {
      next.preferredDate = 'Please select a preferred consultation date.';
    } else if (data.preferredDate < todayIso) {
      next.preferredDate = 'Please choose today or an upcoming date.';
    }

    if (!data.preferredTime) {
      next.preferredTime = 'Please select a preferred time window.';
    }

    if (!data.consent) {
      next.consent = 'Please confirm consent so our reception team can contact you.';
    }

    return next;
  };

  const buildWhatsAppLink = (data: FormState) => {
    const summary = [
      `Hello ${CLINIC_CONFIG.fullName},`,
      `I would like to request an appointment enquiry:`,
      `• Name: ${data.fullName.trim()}`,
      `• Mobile: ${data.mobileNumber.trim()}`,
      data.email.trim() ? `• Email: ${data.email.trim()}` : null,
      `• Treatment: ${data.preferredTreatment}`,
      `• Preferred Date: ${data.preferredDate}`,
      `• Preferred Time: ${data.preferredTime}`,
      data.message.trim() ? `• Note: ${data.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      summary
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot check
    if (form.honeypot.trim() !== '') {
      return;
    }

    // Duplicate rapid-submission guard (15 seconds cooldown)
    const now = Date.now();
    if (now - lastSubmissionRef.current < 15000 && status === 'submitted') {
      setStatus('error');
      setStatusMessage(
        'Your enquiry was already prepared moments ago. Please wait a moment before sending another request.'
      );
      return;
    }

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    const configuredEndpoint = import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined;

    try {
      if (configuredEndpoint) {
        const res = await fetch(configuredEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: form.fullName.trim(),
            mobileNumber: form.mobileNumber.trim(),
            email: form.email.trim() || undefined,
            preferredTreatment: form.preferredTreatment,
            preferredDate: form.preferredDate,
            preferredTime: form.preferredTime,
            message: form.message.trim() || undefined,
          }),
        });
        if (!res.ok) {
          throw new Error('Unable to reach booking service.');
        }
      } else {
        // Simulate brief request processing when running in static demo mode without backend
        await new Promise((resolve) => setTimeout(resolve, 650));
      }

      lastSubmissionRef.current = Date.now();
      setSubmittedPayload({ ...form });
      setStatus('submitted');
      setStatusMessage(
        configuredEndpoint
          ? 'Your appointment request has been received. Please note this is an enquiry only — our clinic team will contact you to confirm an exact appointment time.'
          : 'Your appointment enquiry details are validated and ready. Because no live booking backend is connected in this demo, please click "Send Enquiry via WhatsApp" below or call our clinic directly so our team can confirm your slot.'
      );
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not submit the online form right now. Please send your enquiry directly via WhatsApp or call our reception desk.'
      );
    }
  };

  const resetForm = () => {
    setForm({
      fullName: '',
      mobileNumber: '',
      email: '',
      preferredTreatment: preselectedTreatment || CLINIC_CONFIG.appointmentOptions[0],
      preferredDate: '',
      preferredTime: TIME_SLOTS[0],
      message: '',
      consent: false,
      honeypot: '',
    });
    setErrors({});
    setStatus('idle');
    setStatusMessage('');
    setSubmittedPayload(null);
  };

  return (
    <section id="appointment-booking" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Guidance Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold tracking-[0.18em] text-[#174F43] uppercase">
              Book Appointment
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#202D2A] sm:text-4xl">
              Let&apos;s Take Care of Your Smile.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#737F79]">
              Request a consultation at your preferred date and time. Our front desk reviews every
              enquiry personally to confirm availability and answer any first-visit questions.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#174F43]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#202D2A]">Enquiry Confirmation</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#737F79]">
                    Submitting this form sends an appointment request. Your slot is confirmed once
                    clinic staff calls or messages you back.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#DCE6E0] bg-[#F8FAF9] p-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#174F43]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-[#202D2A]">Privacy &amp; Respect</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#737F79]">
                    We only ask for essential contact and scheduling preferences here. Sensitive
                    dental history is discussed privately with your dentist in person.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[#DCE6E0] bg-[#EEF5F1]/70 p-5">
              <p className="text-xs font-semibold tracking-wider text-[#174F43] uppercase">
                Prefer Immediate Assistance?
              </p>
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={`https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${CLINIC_CONFIG.fullName}, I would like to book a dental consultation.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#174F43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#123F35]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Clinic</span>
                </a>
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE6E0] bg-white px-4 py-2.5 text-xs font-semibold text-[#202D2A] hover:border-[#83B7A1]"
                >
                  <Phone className="h-4 w-4 text-[#174F43]" aria-hidden="true" />
                  <span>Call Reception</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#DCE6E0] bg-[#F8FAF9] p-6 shadow-soft sm:p-8">
              {status === 'submitted' && submittedPayload ? (
                <div className="py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF5F1] text-[#174F43]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-[#202D2A]">
                    Appointment Enquiry Received
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#737F79]">{statusMessage}</p>

                  <div className="mt-6 rounded-xl border border-[#DCE6E0] bg-white p-4 text-sm">
                    <dl className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#737F79]">Patient Name</dt>
                        <dd className="font-semibold text-[#202D2A]">
                          {submittedPayload.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#737F79]">Mobile Number</dt>
                        <dd className="font-semibold text-[#202D2A]">
                          {submittedPayload.mobileNumber}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#737F79]">Preferred Treatment</dt>
                        <dd className="font-semibold text-[#202D2A]">
                          {submittedPayload.preferredTreatment}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#737F79]">Preferred Date &amp; Time</dt>
                        <dd className="font-semibold text-[#202D2A]">
                          {submittedPayload.preferredDate} • {submittedPayload.preferredTime}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppLink(submittedPayload)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#174F43] px-5 py-3 text-sm font-semibold text-white hover:bg-[#123F35]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Enquiry via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#DCE6E0] bg-white px-5 py-3 text-sm font-semibold text-[#202D2A] hover:bg-[#EEF5F1]/60 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-field">Website</label>
                    <input
                      id="website-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    />
                  </div>

                  {status === 'error' && statusMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800 sm:text-sm"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                      >
                        Full Name <span className="text-[#174F43]">*</span>
                      </label>
                      <input
                        id="full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Aarav Patel"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] placeholder:text-[#737F79]/60 focus:border-[#174F43] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobile-number"
                        className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                      >
                        Mobile Number <span className="text-[#174F43]">*</span>
                      </label>
                      <input
                        id="mobile-number"
                        name="mobileNumber"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={form.mobileNumber}
                        onChange={(e) => {
                          setForm({ ...form, mobileNumber: e.target.value });
                          if (errors.mobileNumber)
                            setErrors({ ...errors, mobileNumber: undefined });
                        }}
                        aria-invalid={Boolean(errors.mobileNumber)}
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] placeholder:text-[#737F79]/60 focus:border-[#174F43] focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs text-red-700">{errors.mobileNumber}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email-address"
                        className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                      >
                        Email Address <span className="text-xs font-normal text-[#737F79]">(Optional)</span>
                      </label>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] placeholder:text-[#737F79]/60 focus:border-[#174F43] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-treatment"
                        className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                      >
                        Preferred Treatment <span className="text-[#174F43]">*</span>
                      </label>
                      <select
                        id="preferred-treatment"
                        name="preferredTreatment"
                        required
                        value={form.preferredTreatment}
                        onChange={(e) =>
                          setForm({ ...form, preferredTreatment: e.target.value })
                        }
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] focus:border-[#174F43] focus:outline-none"
                      >
                        {CLINIC_CONFIG.appointmentOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                      >
                        Preferred Date <span className="text-[#174F43]">*</span>
                      </label>
                      <input
                        id="preferred-date"
                        name="preferredDate"
                        type="date"
                        required
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => {
                          setForm({ ...form, preferredDate: e.target.value });
                          if (errors.preferredDate)
                            setErrors({ ...errors, preferredDate: undefined });
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] focus:border-[#174F43] focus:outline-none"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                      >
                        Preferred Time <span className="text-[#174F43]">*</span>
                      </label>
                      <select
                        id="preferred-time"
                        name="preferredTime"
                        required
                        value={form.preferredTime}
                        onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                        className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] focus:border-[#174F43] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="additional-message"
                      className="block text-xs font-semibold text-[#202D2A] sm:text-sm"
                    >
                      Additional Message{' '}
                      <span className="text-xs font-normal text-[#737F79]">(Optional)</span>
                    </label>
                    <textarea
                      id="additional-message"
                      name="message"
                      rows={3}
                      maxLength={400}
                      placeholder="Share preferred callback timing or general questions (please avoid sharing sensitive medical records here)."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#DCE6E0] bg-white px-3.5 py-2.5 text-sm text-[#202D2A] placeholder:text-[#737F79]/60 focus:border-[#174F43] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => {
                          setForm({ ...form, consent: e.target.checked });
                          if (errors.consent) setErrors({ ...errors, consent: undefined });
                        }}
                        className="mt-0.5 h-4 w-4 rounded border-[#DCE6E0] text-[#174F43] accent-[#174F43]"
                      />
                      <span className="text-xs leading-relaxed text-[#737F79]">
                        I consent to {CLINIC_CONFIG.fullName} contacting me regarding this
                        appointment enquiry by phone or WhatsApp. I understand this submission is a
                        request and not a confirmed appointment. <span className="text-[#174F43]">*</span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-xs text-red-700">{errors.consent}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#174F43] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#123F35] disabled:opacity-60 cursor-pointer"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <span>Request an Appointment</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
