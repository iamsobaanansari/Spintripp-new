import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');
const dataDir = path.join(rootDir, 'data');
const enquiriesLogPath = path.join(dataDir, 'enquiries.jsonl');

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';

// Basic in-memory rate limiting per IP for /api/enquiry
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 10;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + rateLimitWindowMs });
    return true;
  }
  if (entry.count >= rateLimitMax) {
    return false;
  }
  entry.count += 1;
  return true;
}

function stripHeaderControls(value: unknown, maxLen: number): string {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanMultilineText(value: unknown, maxLen: number): string {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface EnquiryRecord {
  id: string;
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  travelMonth: string;
  travellers: string;
  notes: string;
  sourceUrl: string;
}

async function sendEnquiryEmail(record: EnquiryRecord): Promise<{ sent: boolean; provider?: string; reason?: string }> {
  const toEmail = stripHeaderControls(process.env.ENQUIRY_TO_EMAIL || 'info@spintripp.in', 160);
  const subject = stripHeaderControls(
    `[SpinTripp Enquiry] ${record.interest} — ${record.name}`,
    180
  );

  const plainBody = [
    'New tour enquiry received via spintripp.in',
    '',
    `Reference ID: ${record.id}`,
    `Submitted At: ${record.submittedAt}`,
    `Full Name: ${record.name}`,
    `Phone / WhatsApp: ${record.phone}`,
    `Email: ${record.email || 'Not provided'}`,
    `Package / Destination: ${record.interest}`,
    `Preferred Month / Dates: ${record.travelMonth || 'Not specified'}`,
    `Travellers: ${record.travellers || 'Not specified'}`,
    '',
    'Special Requirements / Notes:',
    record.notes || 'None provided',
    '',
    `Page URL: ${record.sourceUrl}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #241529; max-width: 600px; margin: 0 auto; border: 1px solid #e5d6ea; border-radius: 12px; overflow: hidden;">
      <div style="background: #580869; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Tour Enquiry — SpinTripp</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #e8cb6e;">Ref: ${escapeHtml(record.id)} · ${escapeHtml(record.submittedAt)}</p>
      </div>
      <div style="padding: 20px 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #6B5F73; width: 170px;"><strong>Full Name</strong></td><td style="padding: 6px 0;">${escapeHtml(record.name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B5F73;"><strong>Phone / WhatsApp</strong></td><td style="padding: 6px 0;">${escapeHtml(record.phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B5F73;"><strong>Email</strong></td><td style="padding: 6px 0;">${escapeHtml(record.email || 'Not provided')}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B5F73;"><strong>Package / Interest</strong></td><td style="padding: 6px 0; color: #580869; font-weight: 600;">${escapeHtml(record.interest)}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B5F73;"><strong>Travel Month</strong></td><td style="padding: 6px 0;">${escapeHtml(record.travelMonth || 'Not specified')}</td></tr>
          <tr><td style="padding: 6px 0; color: #6B5F73;"><strong>Travellers</strong></td><td style="padding: 6px 0;">${escapeHtml(record.travellers || 'Not specified')}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 12px 14px; background: #FAF6FB; border-radius: 8px;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: 600; color: #580869;">Special Requirements / Notes</p>
          <p style="margin: 0; font-size: 14px; white-space: pre-wrap;">${escapeHtml(record.notes || 'None provided')}</p>
        </div>
      </div>
    </div>
  `;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const fromEmail = stripHeaderControls(
      process.env.SMTP_FROM || 'SpinTripp Website <info@spintripp.in>',
      160
    );
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email || undefined,
        subject,
        text: plainBody,
        html: htmlBody,
      }),
    });
    if (!resp.ok) {
      const detail = await resp.text().catch(() => '');
      return { sent: false, provider: 'resend', reason: `Email API error (${resp.status}): ${detail.slice(0, 140)}` };
    }
    return { sent: true, provider: 'resend' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
    const fromEmail = stripHeaderControls(
      process.env.SMTP_FROM || `SpinTripp Enquiries <${smtpUser}>`,
      160
    );
    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: record.email || undefined,
      subject,
      text: plainBody,
      html: htmlBody,
    });
    return { sent: true, provider: 'smtp' };
  }

  return {
    sent: false,
    reason: 'Email delivery credentials (RESEND_API_KEY or SMTP_HOST/SMTP_USER/SMTP_PASS) are not configured on the server.',
  };
}

function persistEnquiryRecord(record: EnquiryRecord): void {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.appendFileSync(enquiriesLogPath, `${JSON.stringify(record)}\n`, 'utf8');
}

function resolveStaticHtml(urlPath: string): string | null {
  const normalized = urlPath.split('?')[0].replace(/\/+$/, '') || '/';
  if (normalized === '/') {
    const indexFile = path.join(distDir, 'index.html');
    return fs.existsSync(indexFile) ? indexFile : null;
  }
  const cleanRel = normalized.replace(/^\/+/, '');
  if (cleanRel.includes('..')) {
    return null;
  }
  const htmlCandidate = path.join(distDir, `${cleanRel}.html`);
  if (fs.existsSync(htmlCandidate)) {
    return htmlCandidate;
  }
  const dirIndexCandidate = path.join(distDir, cleanRel, 'index.html');
  if (fs.existsSync(dirIndexCandidate)) {
    return dirIndexCandidate;
  }
  return null;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const configured = Boolean(
      process.env.RESEND_API_KEY?.trim() ||
        (process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim())
    );
    res.json({ ok: true, mailerConfigured: configured });
  });

  app.post('/api/enquiry', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes or call/WhatsApp 09953223647 directly.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    // Optional honeypot field
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Invalid submission.' });
      return;
    }

    const name = stripHeaderControls(body.name, 120);
    const phone = stripHeaderControls(body.phone, 40);
    const email = stripHeaderControls(body.email, 160);
    const interest = stripHeaderControls(body.interest || 'Chardham Yatra Enquiry', 160);
    const travelMonth = stripHeaderControls(body.travelMonth, 80);
    const travellers = stripHeaderControls(body.travellers, 40);
    const notes = cleanMultilineText(body.notes, 1500);
    const sourceUrl = stripHeaderControls(body.sourceUrl || 'https://spintripp.in/contact', 250);

    const phoneDigits = phone.replace(/[^\d]/g, '');
    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      res.status(400).json({ ok: false, error: 'Please enter a valid 10-digit phone or WhatsApp number.' });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address or leave it blank.' });
      return;
    }

    const record: EnquiryRecord = {
      id: `SPT-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      name,
      phone,
      email,
      interest,
      travelMonth,
      travellers,
      notes,
      sourceUrl,
    };

    try {
      persistEnquiryRecord(record);
    } catch (storageErr) {
      console.error('Failed to persist enquiry log:', storageErr);
    }

    try {
      const delivery = await sendEnquiryEmail(record);
      if (!delivery.sent) {
        res.status(503).json({
          ok: false,
          saved: true,
          referenceId: record.id,
          error:
            'Your enquiry could not be emailed automatically because mail credentials are not yet set on this server. Please email info@spintripp.in or WhatsApp 09953223647.',
        });
        return;
      }

      res.json({
        ok: true,
        emailed: true,
        referenceId: record.id,
      });
    } catch (mailErr) {
      console.error('Enquiry email delivery failed:', mailErr);
      res.status(502).json({
        ok: false,
        saved: true,
        referenceId: record.id,
        error:
          'We saved your details, but email delivery failed temporarily. Please email info@spintripp.in or message us on WhatsApp 09953223647.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { extensions: ['html'] }));
    app.get('*', (req: Request, res: Response) => {
      const matched = resolveStaticHtml(req.path);
      if (matched) {
        res.sendFile(matched);
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`SpinTripp server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SpinTripp server:', err);
  process.exit(1);
});
