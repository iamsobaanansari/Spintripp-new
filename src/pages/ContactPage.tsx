import { FormEvent, useState } from 'react';
import { Phone, Mail, Globe, MapPin, Clock, MessageCircle, CheckCircle2, Building2 } from 'lucide-react';
import { SITE_CONFIG, IMAGES, getWhatsAppUrl } from '../data/siteConfig';
import { PACKAGES } from '../data/packages';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface FormState {
  name: string;
  phone: string;
  email: string;
  interest: string;
  travelMonth: string;
  travellers: string;
  notes: string;
}

const BUSINESS_HOURS = [
  { day: 'Monday', hours: '9:30 AM – 8:00 PM' },
  { day: 'Tuesday', hours: '9:30 AM – 8:00 PM' },
  { day: 'Wednesday', hours: '9:30 AM – 8:00 PM' },
  { day: 'Thursday', hours: '9:30 AM – 8:00 PM' },
  { day: 'Friday', hours: '9:30 AM – 8:00 PM' },
  { day: 'Saturday', hours: '9:30 AM – 8:00 PM' },
  { day: 'Sunday', hours: '9:30 AM – 8:00 PM' },
];

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    interest: 'Chardham Yatra Package (12 Days)',
    travelMonth: 'May 2027',
    travellers: '4',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = form.phone.replace(/[^\d+]/g, '');
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : 'https://spintripp.in/contact',
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        emailed?: boolean;
        referenceId?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok || !data?.emailed) {
        setError(
          data?.error ||
            'Unable to email your enquiry right now. Please email info@spintripp.in or message us directly on WhatsApp.'
        );
        return;
      }

      setReferenceId(data.referenceId ?? null);
      setSubmitted(true);
    } catch {
      setError(
        'Network error submitting enquiry. Please email info@spintripp.in or send your details on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Namaste Spintripp! My name is ${form.name || 'a pilgrim'}. I am enquiring about ${form.interest} for ${form.travellers} traveller(s) in ${form.travelMonth}. Phone: ${form.phone}.${form.email ? ` Email: ${form.email}.` : ''} ${form.notes ? `Notes: ${form.notes}` : ''}`;

  const mapEmbedQuery = encodeURIComponent(SITE_CONFIG.address);

  return (
    <>
      <SeoHead
        title="Contact Spintripp — Janakpuri New Delhi Office, Phone & Yatra Enquiry"
        description="Contact Spintripp at D1B Block, D1-A Block, Janakpuri, New Delhi, 110046. Call or WhatsApp 09953223647 (Mon–Sun, 9:30 AM – 8:00 PM) for Chardham Yatra packages."
        image={IMAGES.haridwar}
        breadcrumbs={breadcrumbs}
      />

      <section aria-labelledby="contact-spintripp-title" className="bg-[#F1E7F5] pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-2">
              Janakpuri, New Delhi · Open 7 Days · Last updated:{' '}
              <time dateTime={SITE_CONFIG.siteUpdatedIso}>{SITE_CONFIG.siteUpdatedDisplay}</time>
            </p>
            <h1
              id="contact-spintripp-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241529] leading-tight"
            >
              How Can You Contact Spintripp in New Delhi?
            </h1>
            <p className="speakable-summary mt-4 text-base text-[#6B5F73] leading-relaxed">
              You can reach Spintripp at D1B Block, D1-A Block, Janakpuri, New Delhi, 110046, or
              call and WhatsApp{' '}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-[#580869] hover:underline tabular-nums"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>{' '}
              from Monday to Sunday, 9:30 AM to 8:00 PM.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="office-contact-details" className="py-14 md:py-20 bg-[#FAF6FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Clear NAP Block + Business Hours Table + Embedded Google Map */}
            <div className="lg:col-span-5 space-y-6">
              <article className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(42,3,56,0.06)] space-y-5">
                <h2
                  id="office-contact-details"
                  className="font-display text-2xl font-semibold text-[#241529]"
                >
                  Office Address &amp; Contact
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#6B5F73]">Business Name</span>
                      <p className="font-semibold text-[#241529] text-base">{SITE_CONFIG.legalName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#6B5F73]">Office Address</span>
                      <address className="not-italic text-[#241529] leading-relaxed font-medium">
                        {SITE_CONFIG.address}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#6B5F73]">Phone / Click-to-Call</span>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="font-semibold text-[#241529] hover:text-[#580869] tabular-nums text-base"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#6B5F73]">Email Desk</span>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="font-semibold text-[#580869] hover:text-[#2A0338] underline underline-offset-4 text-base"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-[#C9A227] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#6B5F73]">WhatsApp Desk</span>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#580869] hover:text-[#2A0338] underline underline-offset-4 tabular-nums"
                      >
                        WhatsApp {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-[#580869] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-[#6B5F73]">Website</span>
                      <a
                        href={SITE_CONFIG.siteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#241529] hover:text-[#580869]"
                      >
                        {SITE_CONFIG.websiteDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {/* Business Hours Table */}
              <article className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
                <div className="px-6 py-4 border-b border-[#241529]/10 flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-[#580869] shrink-0" aria-hidden="true" />
                  <h2
                    id="business-hours"
                    className="font-display text-xl font-semibold text-[#241529]"
                  >
                    Business Hours
                  </h2>
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-[#241529]/8">
                    {BUSINESS_HOURS.map((row) => (
                      <tr key={row.day} className="hover:bg-[#FAF6FB]/60">
                        <td className="py-2.5 px-6 font-medium text-[#241529]">{row.day}</td>
                        <td className="py-2.5 px-6 text-right text-[#6B5F73] tabular-nums">
                          {row.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>

              {/* Embedded Google Map Pin for Janakpuri, New Delhi */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
                <iframe
                  title="Spintripp Office Map — D1B Block, D1-A Block, Janakpuri, New Delhi, 110046"
                  src={`https://maps.google.com/maps?q=${mapEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Column: WebMCP / Agent-Readable Validated Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-9 shadow-[0_8px_30px_rgba(42,3,56,0.06)]">
              {submitted ? (
                <div className="py-8 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-[#580869] mx-auto" aria-hidden="true" />
                  <h2
                    id="enquiry-confirmed"
                    className="font-display text-3xl font-semibold text-[#241529]"
                  >
                    Thank You, {form.name}
                  </h2>
                  <p className="text-base text-[#6B5F73] max-w-lg mx-auto leading-relaxed">
                    Your enquiry for <strong className="text-[#241529]">{form.interest}</strong>{' '}
                    ({form.travelMonth}, {form.travellers} traveller
                    {Number(form.travellers) > 1 ? 's' : ''}) has been sent to{' '}
                    <span className="font-medium text-[#580869]">{SITE_CONFIG.email}</span>. We will
                    contact you on <span className="tabular-nums">{form.phone}</span> during office
                    hours ({SITE_CONFIG.hours}).
                    {referenceId ? ` Reference: ${referenceId}.` : ''}
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={getWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] text-[#2A0338] text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Immediately on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setReferenceId(null);
                      }}
                      className="text-sm font-semibold text-[#580869] hover:underline cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  name="yatra-enquiry"
                  aria-labelledby="send-yatra-enquiry"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#9A7A16] mb-1">
                      Custom Itinerary &amp; Tariff Request
                    </p>
                    <h2
                      id="send-yatra-enquiry"
                      className="font-display text-2xl sm:text-3xl font-semibold text-[#241529]"
                    >
                      Send Your Yatra Enquiry
                    </h2>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-[#FDF2F2] border border-[#9B1C1C]/20 text-sm text-[#9B1C1C] space-y-2"
                    >
                      <p>{error}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                        <a
                          href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Tour Enquiry: ${form.interest}`)}&body=${encodeURIComponent(whatsappSummary)}`}
                          className="underline hover:text-[#580869]"
                        >
                          Email {SITE_CONFIG.email} directly
                        </a>
                        <a
                          href={getWhatsAppUrl(whatsappSummary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#580869]"
                        >
                          Open in WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enquiry-name" className="block text-xs font-semibold text-[#241529] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="e.g., Suresh Kulkarni"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-[#241529] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="09953223647"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#580869]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[#241529] mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-package" className="block text-xs font-semibold text-[#241529] mb-1.5">
                        Package or Destination of Interest
                      </label>
                      <select
                        id="enquiry-package"
                        name="packageInterest"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
                      >
                        {PACKAGES.map((pkg) => (
                          <option key={pkg.slug} value={`${pkg.title} (${pkg.duration})`}>
                            {pkg.title} ({pkg.duration} · {pkg.startingPrice})
                          </option>
                        ))}
                        <option value="Kashmir / Himachal / Kerala Holiday Package">
                          Kashmir / Himachal / Kerala Holiday Package
                        </option>
                        <option value="Custom Himalayan Pilgrimage & Air Ticketing">
                          Custom Himalayan Pilgrimage &amp; Air Ticketing
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enquiry-month" className="block text-xs font-semibold text-[#241529] mb-1.5">
                        Preferred Travel Dates / Month
                      </label>
                      <input
                        id="enquiry-month"
                        name="travelMonth"
                        type="text"
                        placeholder="e.g., Mid May 2027"
                        value={form.travelMonth}
                        onChange={(e) => setForm({ ...form, travelMonth: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-travellers" className="block text-xs font-semibold text-[#241529] mb-1.5">
                        Number of Pilgrims
                      </label>
                      <select
                        id="enquiry-travellers"
                        name="travellers"
                        value={form.travellers}
                        onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
                      >
                        <option value="1">1 Pilgrim</option>
                        <option value="2">2 Pilgrims</option>
                        <option value="4">3–4 Pilgrims (Family)</option>
                        <option value="6">5–6 Pilgrims (Innova Group)</option>
                        <option value="10">7–12 Pilgrims (Tempo Traveller)</option>
                        <option value="15+">12+ Pilgrims (Large Group)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-notes" className="block text-xs font-semibold text-[#241529] mb-1.5">
                      Special Requirements (Senior Citizens, Pickup City, Helicopter, Air Tickets, Jain Meals)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      name="notes"
                      rows={4}
                      placeholder="Share pickup preference (Delhi / Haridwar), flight ticket needs, elder care, or preferred hotel comfort..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-[#FAF6FB] border border-[#580869]/15 text-sm text-[#241529] focus:outline-none focus:ring-2 focus:ring-[#580869]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-7 py-3.5 rounded-xl bg-[#C9A227] hover:bg-[#B58F1B] disabled:opacity-60 text-[#2A0338] text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                    >
                      {submitting ? 'Sending Enquiry...' : 'Request Itinerary & Tariff'}
                    </button>
                    <a
                      href={getWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#580869] hover:text-[#2A0338]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Or message directly on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
