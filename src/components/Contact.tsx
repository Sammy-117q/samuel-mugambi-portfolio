import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import Section from '@/components/Section';
import { profile } from '@/data/portfolio';
import emailjs from '@emailjs/browser';
import { useInView } from '@/hooks/useInView';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: { name: string; email: string; subject: string; message: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 20) errors.message = 'Message should be at least 20 characters.';
  if (values.message.length > 5000) errors.message = 'Message is too long (max 5000 characters).';
  return errors;
}

const inputClass =
  'w-full border border-ink-700 bg-ink-900/60 px-4 py-3 text-[14px] text-bone-100 placeholder:text-bone-500 outline-none transition-colors focus:border-amber-signal/70';

export default function Contact() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const set = (field: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(e: FormEvent) {
  e.preventDefault();

  const fieldErrors = validate(values);

  if (Object.keys(fieldErrors).length > 0) {
    setErrors(fieldErrors);
    return;
  }

  setStatus('sending');

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: values.name.trim(),
        from_email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    setStatus('success');
    setValues({ name: '', email: '', subject: '', message: '' });
  } catch (cause) {
    console.error('Contact form submission failed:', cause);
    setStatus('error');
  }
}

  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title="Have something to build, fix or discuss?"
      intro={
        <p>
          I am open to junior and mid-level backend and full-stack roles, remote projects and
          international contracts, and collaborations on real products — with companies and
          clients across different countries and time zones. The form below reaches me directly
          — or use any of the links alongside it.
        </p>
      }
    >
      <div
        ref={ref}
        className={`animate-rise ${inView ? 'is-visible' : ''} grid gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20`}
      >
        <div className="space-y-10">
          <div>
            <h3 className="rule-label mb-3">Email</h3>
            <a
              href="mailto:samuelmugambi262@gmail.com"
              className="link-underline text-[15px] text-bone-100 hover:text-bone-50"
            >
              samuelmugambi262@gmail.com
            </a>
          </div>
          <div>
            <h3 className="rule-label mb-3">Profiles</h3>
            <div className="space-y-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex w-fit items-center gap-2 text-[15px] text-bone-100 hover:text-bone-50"
              >
                <span className="link-underline">GitHub — Sammy-117q</span>
                <ArrowUpRight size={14} strokeWidth={1.5} className="text-bone-500 transition-colors group-hover:text-amber-signal" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex w-fit items-center gap-2 text-[15px] text-bone-100 hover:text-bone-50"
              >
                <span className="link-underline">LinkedIn — Samuel Mugambi</span>
                <ArrowUpRight size={14} strokeWidth={1.5} className="text-bone-500 transition-colors group-hover:text-amber-signal" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="rule-label mb-3">Location</h3>
            <p className="text-[15px] text-bone-300">
              {profile.location}, open to remote work and international collaborations.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="rule-label mb-2 block">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={values.name}
                onChange={set('name')}
                autoComplete="name"
                maxLength={120}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={inputClass}
                placeholder="Your name"
              />
              {errors.name ? (
                <p id="contact-name-error" className="mt-1.5 text-[12.5px] text-red-signal">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-email" className="rule-label mb-2 block">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={set('email')}
                autoComplete="email"
                maxLength={254}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={inputClass}
                placeholder="you@example.com"
              />
              {errors.email ? (
                <p id="contact-email-error" className="mt-1.5 text-[12.5px] text-red-signal">
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="rule-label mb-2 block">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={values.subject}
              onChange={set('subject')}
              maxLength={200}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className={inputClass}
              placeholder="Role, project or question"
            />
            {errors.subject ? (
              <p id="contact-subject-error" className="mt-1.5 text-[12.5px] text-red-signal">
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-message" className="rule-label mb-2 block">
              Message
            </label>
            <textarea
              id="contact-message"
              value={values.message}
              onChange={set('message')}
              rows={6}
              maxLength={5000}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputClass} resize-y`}
              placeholder="A little about what you have in mind…"
            />
            {errors.message ? (
              <p id="contact-message-error" className="mt-1.5 text-[12.5px] text-red-signal">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 bg-bone-50 px-6 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-950 transition-colors hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Sending
                </>
              ) : (
                'Send message'
              )}
            </button>

            {status === 'success' ? (
              <p role="status" className="flex items-center gap-2 text-[13.5px] text-green-signal">
                <Check size={15} />
                Message sent — thank you. I will get back to you soon.
              </p>
            ) : null}
            {status === 'error' ? (
              <p role="alert" className="text-[13.5px] text-red-signal">
                Something went wrong sending your message. Please try again, or email me directly.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  );
}
