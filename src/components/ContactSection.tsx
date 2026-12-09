import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { contactConfig, profileConfig } from '../data/portfolioData'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { SectionHeading } from './SectionHeading'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.'
  }
  return errors
}

/**
 * Contact section with accessible client-side validation and Vercel SMTP submission.
 */
export function ContactSection() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [fallbackSubmission, setFallbackSubmission] = useState<FormValues | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedMessage, setCopiedMessage] = useState(false)

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status !== 'idle') {
      setStatus('idle')
      setStatusMessage('')
      setFallbackSubmission(null)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const trimmedValues: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }

    setStatus('submitting')
    setStatusMessage('')
    setFallbackSubmission(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...trimmedValues,
          website,
        }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        message?: string
        error?: string
      }

      if (!response.ok) {
        throw new Error(
          data.error || 'Could not send your message. Please try again.',
        )
      }

      setStatus('success')
      setStatusMessage(
        data.message ||
          `Thanks ${trimmedValues.name}! Your message has been sent directly to ${profileConfig.socials.email}.`,
      )
      setValues(initialValues)
      setWebsite('')
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach the mail server right now.'
      setStatus('error')
      setStatusMessage(message)
      setFallbackSubmission(trimmedValues)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.socials.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  const handleCopyPreparedMessage = async () => {
    if (!fallbackSubmission) return
    const text = `Name: ${fallbackSubmission.name}\nEmail: ${fallbackSubmission.email}\nSubject: ${fallbackSubmission.subject}\n\n${fallbackSubmission.message}`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedMessage(true)
      window.setTimeout(() => setCopiedMessage(false), 2200)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  const mailtoHref = fallbackSubmission
    ? `mailto:${profileConfig.socials.email}?subject=${encodeURIComponent(
        fallbackSubmission.subject,
      )}&body=${encodeURIComponent(
        `Hi Diya,\n\n${fallbackSubmission.message}\n\nFrom: ${fallbackSubmission.name} (${fallbackSubmission.email})`,
      )}`
    : `mailto:${profileConfig.socials.email}`

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Get In Touch"
        title={contactConfig.heading}
        subtitle={contactConfig.subheading}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 lg:col-span-5"
        >
          <div className="glass-card rounded-3xl p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {contactConfig.availabilityNote}
            </div>

            <div className="mt-6 space-y-4">
              {/* Email */}
              <div className="rounded-2xl border border-emerald-950/90 bg-[#060A07]/75 p-4 transition-colors hover:border-emerald-500/35">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${profileConfig.socials.email}`}
                        className="block truncate text-sm font-medium text-slate-100 hover:text-emerald-300"
                      >
                        {profileConfig.socials.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email to clipboard"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-950/90 bg-[#0A120C] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-emerald-800 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn */}
              <a
                href={profileConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-emerald-950/90 bg-[#060A07]/75 p-4 transition-all hover:border-green-500/40 hover:bg-[#0A130D]/80"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-green-500/30 bg-green-500/15 text-green-300">
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    LinkedIn
                  </p>
                  <p className="truncate text-sm font-medium text-slate-100">
                    {profileConfig.socials.linkedinHandle}
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={profileConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-emerald-950/90 bg-[#060A07]/75 p-4 transition-all hover:border-emerald-500/40 hover:bg-[#0A130D]/80"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/15 text-teal-300">
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    GitHub
                  </p>
                  <p className="truncate text-sm font-medium text-slate-100">
                    {profileConfig.socials.githubHandle}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Validated Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot field for basic spam filtering */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Alex Sharma"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-2 w-full rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-emerald-400/70 focus:outline-none"
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="alex@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-2 w-full rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-emerald-400/70 focus:outline-none"
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-slate-300"
              >
                Subject / Opportunity
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Entry-Level Software Developer Role"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="mt-2 w-full rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-emerald-400/70 focus:outline-none"
              />
              {errors.subject ? (
                <p
                  id="contact-subject-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Hi Diya, I'd love to connect regarding..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="mt-2 w-full resize-y rounded-xl border border-emerald-950/90 bg-[#060A07]/85 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-emerald-400/70 focus:outline-none"
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-slate-400">
                Messages are delivered directly to my inbox.
              </p>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(34,197,94,0.6)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Delivery Status Feedback */}
          {status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5 text-sm text-slate-200"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-white">Message sent successfully</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {statusMessage}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {status === 'error' && fallbackSubmission ? (
            <div
              role="alert"
              aria-live="polite"
              className="mt-6 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-5 text-sm text-slate-200"
            >
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-rose-300"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-white">
                    Could not deliver message automatically
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {statusMessage} You can still send your message directly using the options below:
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-3.5 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          Copied Message
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}
