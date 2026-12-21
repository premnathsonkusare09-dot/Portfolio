import { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof FormValues;

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name should be at least 2 characters.';
      return undefined;
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
      return undefined;
    case 'subject':
      if (!trimmed) return 'Please enter a subject.';
      return undefined;
    case 'message':
      if (!trimmed) return 'Please enter a message.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters.';
      return undefined;
  }
}

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [statusNotice, setStatusNotice] = useState<string>('');

  const headingId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateField(field, value);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      subject: validateField('subject', values.subject),
      message: validateField('message', values.message),
    };

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    const firstInvalidField: FieldName | undefined = (
      ['name', 'email', 'subject', 'message'] as FieldName[]
    ).find((key) => Boolean(nextErrors[key]));

    if (firstInvalidField) {
      setStatusNotice('Please resolve the highlighted fields before opening your email draft.');
      const refMap = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      };
      refMap[firstInvalidField].current?.focus();
      return;
    }

    const mailSubject = encodeURIComponent(values.subject.trim());
    const mailBody = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    setStatusNotice(
      `Opening your default email client to compose a message to ${PROFILE.email}. If your browser does not open an email app, please email ${PROFILE.email} directly.`,
    );

    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title={PROFILE.contactHeading}
          subtitle={PROFILE.contactDescription}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {PROFILE.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--accent-cyan)]">
                {PROFILE.title}
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-[var(--text-primary)]">{PROFILE.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="break-all text-[var(--text-primary)] underline-offset-4 transition hover:text-[var(--accent-cyan)] hover:underline"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>

              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-6">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition hover:opacity-90"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/50 px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Mailto-Backed Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6">
              <h3 id={headingId} className="text-lg font-bold text-[var(--text-primary)]">
                Compose an Email Draft
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                This static portfolio uses a direct <code className="font-mono text-xs text-[var(--accent-cyan)]">mailto:</code> handoff to your email client—no data is stored on a third-party server.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} aria-labelledby={headingId} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Your Name <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={touched.name && Boolean(errors.name) ? 'true' : undefined}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-base text-[var(--text-primary)] transition focus:border-[var(--accent-cyan)]"
                  />
                  {touched.name && errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Your Email <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={touched.email && Boolean(errors.email) ? 'true' : undefined}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-base text-[var(--text-primary)] transition focus:border-[var(--accent-cyan)]"
                  />
                  {touched.email && errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Subject <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                </label>
                <input
                  ref={subjectRef}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={touched.subject && Boolean(errors.subject) ? 'true' : undefined}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-base text-[var(--text-primary)] transition focus:border-[var(--accent-cyan)]"
                />
                {touched.subject && errors.subject ? (
                  <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message <span aria-hidden="true" className="text-[var(--accent-cyan)]">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={touched.message && Boolean(errors.message) ? 'true' : undefined}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="min-h-[120px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-base text-[var(--text-primary)] transition focus:border-[var(--accent-cyan)]"
                />
                {touched.message && errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:opacity-90"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-xs font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--accent-cyan)] hover:underline"
                >
                  Or email {PROFILE.email} directly
                </a>
              </div>

              <div role="status" aria-live="polite" className="min-h-[1.25rem]">
                {statusNotice ? (
                  <p className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                    {statusNotice}
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
