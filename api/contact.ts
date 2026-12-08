import type { VercelRequest, VercelResponse } from '@vercel/node'
import nodemailer from 'nodemailer'

interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseBody(body: unknown): Partial<ContactPayload> {
  if (!body) return {}
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body)
      return typeof parsed === 'object' && parsed !== null
        ? (parsed as Partial<ContactPayload>)
        : {}
    } catch {
      return {}
    }
  }
  if (typeof body === 'object') {
    return body as Partial<ContactPayload>
  }
  return {}
}

function validatePayload(payload: Partial<ContactPayload>): {
  data?: ContactPayload
  error?: string
} {
  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const website = typeof payload.website === 'string' ? payload.website.trim() : ''

  if (website.length > 0) {
    return { data: { name, email, subject, message, website } }
  }
  if (name.length < 2 || name.length > 120) {
    return { error: 'Please provide your name (2–120 characters).' }
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { error: 'Please provide a valid email address.' }
  }
  if (subject.length < 3 || subject.length > 160) {
    return { error: 'Please provide a subject (3–160 characters).' }
  }
  if (message.length < 10 || message.length > 5000) {
    return { error: 'Please provide a message (10–5000 characters).' }
  }

  return { data: { name, email, subject, message } }
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ error: 'Method not allowed.' })
    return
  }

  const parsed = parseBody(req.body)
  const { data, error } = validatePayload(parsed)

  if (error || !data) {
    res.status(400).json({ error: error ?? 'Invalid request payload.' })
    return
  }

  // Silently accept honeypot submissions without sending email
  if (data.website) {
    res.status(200).json({ ok: true, message: 'Message received.' })
    return
  }

  const smtpUser = process.env.SMTP_USER?.trim()
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '')
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com'
  const smtpPort = Number(process.env.SMTP_PORT || '465')
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser

  if (!smtpUser || !smtpPass || !contactToEmail) {
    res.status(503).json({
      error:
        'SMTP is not configured on the server yet. Please set SMTP_USER and SMTP_PASS.',
    })
    return
  }

  const safeName = sanitizeHeaderValue(data.name)
  const safeEmail = sanitizeHeaderValue(data.email)
  const safeSubject = sanitizeHeaderValue(data.subject)

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  try {
    await transporter.sendMail({
      from: `"Diya Raj Portfolio" <${smtpUser}>`,
      to: contactToEmail,
      replyTo: `"${safeName.replace(/"/g, '')}" <${safeEmail}>`,
      subject: `[Portfolio Contact] ${safeSubject}`,
      text: [
        `New message from your portfolio contact form`,
        ``,
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        `Subject: ${safeSubject}`,
        ``,
        `Message:`,
        data.message,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
          <h2 style="margin: 0 0 16px; color: #4f46e5;">New Portfolio Contact Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(safeEmail)}">${escapeHtml(safeEmail)}</a></p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
          <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e2e8f0;" />
          <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
          <div style="white-space: pre-wrap; background: #f8fafc; padding: 12px 14px; border-radius: 8px; border: 1px solid #e2e8f0;">${escapeHtml(data.message)}</div>
        </div>
      `,
    })

    let autoReplySent = false
    try {
      await transporter.sendMail({
        from: `"Diya Raj" <${smtpUser}>`,
        to: safeEmail,
        replyTo: contactToEmail,
        subject: `Thank you for reaching out — Re: ${safeSubject}`,
        text: [
          `Hi ${safeName},`,
          ``,
          `Thank you for reaching out through my portfolio!`,
          `I have received your message regarding "${safeSubject}" and appreciate you getting in touch—whether it's about an opportunity, collaboration, or a general inquiry.`,
          ``,
          `I will review your message and respond as soon as possible.`,
          ``,
          `Your message:`,
          data.message,
          ``,
          `Best regards,`,
          `Diya Raj`,
          `${contactToEmail}`,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
            <p style="margin: 0 0 12px;">Hi ${escapeHtml(safeName)},</p>
            <p style="margin: 0 0 12px;">
              Thank you for reaching out through my portfolio! I have received your message regarding
              <strong>${escapeHtml(safeSubject)}</strong> and appreciate you getting in touch—whether it's about an opportunity, collaboration, or a general inquiry.
            </p>
            <p style="margin: 0 0 16px;">
              I will review your message and respond as soon as possible.
            </p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e2e8f0;" />
            <p style="margin: 0 0 6px; font-size: 13px; color: #475569;"><strong>Your message:</strong></p>
            <div style="white-space: pre-wrap; background: #f8fafc; padding: 12px 14px; border-radius: 8px; border: 1px solid #e2e8f0; color: #334155;">${escapeHtml(data.message)}</div>
            <p style="margin: 18px 0 0;">
              Best regards,<br />
              <strong>Diya Raj</strong><br />
              <a href="mailto:${escapeHtml(contactToEmail)}" style="color: #4f46e5;">${escapeHtml(contactToEmail)}</a>
            </p>
          </div>
        `,
      })
      autoReplySent = true
    } catch (replyErr) {
      // Do not fail the submission if the visitor's auto-reply could not be delivered
      console.error('Failed to send auto-reply email:', replyErr)
    }

    res.status(200).json({
      ok: true,
      autoReplySent,
      message: autoReplySent
        ? 'Message sent successfully! A confirmation email has also been sent to your inbox.'
        : 'Message sent successfully.',
    })
  } catch (err) {
    console.error('Failed to send contact email:', err)
    res.status(500).json({
      error: 'Unable to send your message right now. Please try again or email directly.',
    })
  }
}
