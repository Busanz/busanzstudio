'use client';

import {
  useState,
  type ChangeEvent,
  type SubmitEvent,
  type ReactNode,
} from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import {
  contactSchema,
  getFieldErrors,
  type FieldErrors,
} from '@/utils/contactSchema';
import Link from 'next/link';
import { socialLinks } from '@/data/about-me-section-data';

type Status = 'idle' | 'sending' | 'success' | 'error';

const initialValues = { name: '', email: '', message: '', website: '' };

const inputClasses = (hasError: boolean) =>
  `w-full rounded-md border bg-transparent px-4 py-3 font-light text-foreground placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
    hasError ? 'border-red-400' : 'border-foreground/30'
  }`;

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

const Field = ({ id, label, error, children }: FieldProps) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-sm text-foreground">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="text-sm text-red-400">
        {error}
      </p>
    )}
  </div>
);

const ContactSection = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const result = contactSchema.safeParse(values);
    if (!result.success) {
      setErrors(getFieldErrors(result.error));
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setValues(initialValues);
        setStatus('success');
        return;
      }

      if (data?.fieldErrors) setErrors(data.fieldErrors);
      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      data-section="contact"
      className="flex flex-col items-center px-3 md:px-6 py-12 md:py-30 w-full justify-center"
    >
      <div className="flex flex-col md:flex-row w-full gap-10 lg:gap-30 justify-center">
        <div className="flex flex-col w-full max-w-120">
          <SectionHeader
            title="Let's start the conversation..!"
            description="Open to web development roles and new projects. Send me a message, or connect with me on GitHub and LinkedIn"
          />
          <div className="-mt-6">
            <ul className="flex gap-3" aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-accent px-3 py-1 text-accent cursor-pointer font-light"
                  >
                    <Icon />
                    {label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          className="relative flex flex-col w-full max-w-150 gap-6 mb-10"
        >
          <Field id="name" label="Name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={inputClasses(!!errors.name)}
            />
          </Field>

          <Field id="email" label="Email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClasses(!!errors.email)}
            />
          </Field>

          <Field id="message" label="Message" error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="How can I help?"
              value={values.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={inputClasses(!!errors.message)}
            />
          </Field>

          <div aria-hidden="true" className="absolute -left-2499.75">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="cursor-pointer rounded-full border border-accent px-4 py-1 md:px-7 md:py-2 text-lg text-accent transition-colors hover:bg-accent/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={
                status === 'error' ? 'text-red-400' : 'text-foreground'
              }
            >
              {status === 'success' &&
                'Thanks, your message was sent. I will get back to you soon.'}
              {status === 'error' &&
                'Something went wrong. Please check the form and try again.'}
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

ContactSection.displayName = 'ContactSection';

export default ContactSection;
