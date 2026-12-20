import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Support — Mikanya Logistics',
  description:
    'Get help with a service request, booking, payment or provider account. Reach a Mikanya associate by phone, WhatsApp or email.',
};

const CHANNELS = [
  {
    kind: 'WhatsApp',
    value: '0714 579 360',
    sub: 'Replies within 15 minutes during hours',
    href: 'https://wa.me/254714579360',
    accent: true,
  },
  {
    kind: 'Call us',
    value: '0714 579 360',
    sub: 'Mon–Sat · 07:00–20:00 EAT',
    href: 'tel:+254714579360',
    accent: false,
  },
  {
    kind: 'Email',
    value: 'mika@mikanyalogistics.com',
    sub: 'Reply within one working day',
    href: 'mailto:mika@mikanyalogistics.com',
    accent: false,
  },
] as const;

const FAQS = [
  {
    q: 'How do I request a service?',
    a: 'Use the Request a service form on this site. Tell us what you need, where and when. An associate reviews it and calls you back within 15 minutes during business hours to confirm the provider and price.',
  },
  {
    q: 'How do I change or cancel a request?',
    a: 'Contact your assigned associate by WhatsApp or phone as soon as possible. If a provider is already on the way or has bought materials, reasonable cancellation costs may apply — we will explain these before charging.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Providers accept M-Pesa, card, bank transfer or cash on completion, depending on the service. You will always be told the cost before work starts.',
  },
  {
    q: 'I have a problem with a completed job.',
    a: 'Tell your associate promptly — ideally within 7 days of completion. We will review what happened and arrange a fix, return visit or replacement provider where reasonable.',
  },
  {
    q: 'How do I join as a provider?',
    a: 'Apply through the Join as a provider page. We verify ID, references and work samples before introducing you to clients, and a Mikanya associate will contact you within 48 hours.',
  },
  {
    q: 'Where can I read your policies?',
    a: 'Our Terms of Service, Privacy Policy and Child Safety Policy are linked below. You can also email us to ask for a copy or make a data request.',
  },
] as const;

const POLICIES = [
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/child-safety', label: 'Child Safety Policy' },
] as const;

export default function Support() {
  return (
    <main className="page-enter">
      <section className="container" style={{ paddingTop: 8 }}>
        <div
          className="card"
          style={{
            padding: 'clamp(32px, 6vw, 72px)',
            background: 'linear-gradient(135deg, #2a3a52 0%, #1b2233 100%)',
            borderRadius: 32,
            color: 'white',
          }}
        >
          <div style={{ maxWidth: 760 }}>
            <span className="eyebrow-pill" style={{ background: 'rgba(255,255,255,0.92)' }}>
              <span className="dot" />
              Support
            </span>
            <h1 className="display display-2 on-image" style={{ marginTop: 24 }}>
              How can we help?
            </h1>
            <p
              className="on-image"
              style={{ fontSize: 17, lineHeight: 1.65, marginTop: 20, marginBottom: 0, opacity: 0.94, maxWidth: 600 }}
            >
              Whether it&apos;s a new request, an existing booking or a question about your account, a real Mikanya
              associate is here to help.
            </p>
            <div className="row" style={{ gap: 10, marginTop: 28, flexWrap: 'wrap' }}>
              <a href="https://wa.me/254714579360" className="btn btn-amber">
                Chat on WhatsApp
                <span className="arrow-icon" />
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Send a message
              </Link>
            </div>
          </div>
        </div>

        {/* Contact channels */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
            marginTop: 24,
          }}
        >
          {CHANNELS.map((c) => (
            <a key={c.kind} href={c.href} style={{ display: 'block' }}>
              <div
                className="card"
                style={{
                  padding: 24,
                  height: '100%',
                  background: c.accent ? 'linear-gradient(180deg, #ffffff 0%, #fef9ed 100%)' : 'white',
                }}
              >
                <div className="step-num">{c.kind.toUpperCase()}</div>
                <div style={{ fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em', marginTop: 8 }}>{c.value}</div>
                <div className="muted" style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}>{c.sub}</div>
              </div>
            </a>
          ))}
        </div>

        {/* FAQ */}
        <section style={{ marginTop: 72 }}>
          <div className="grid-section-header">
            <h2 className="section-h">Common questions.</h2>
            <p className="muted" style={{ fontSize: 15, lineHeight: 1.6, margin: 0 }}>
              Quick answers to the things clients and providers ask most. Can&apos;t find yours? Message us any time.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 16,
              marginTop: 36,
            }}
          >
            {FAQS.map((f) => (
              <div key={f.q} className="card" style={{ padding: 26 }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', margin: 0 }}>{f.q}</h3>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.65, marginTop: 10, marginBottom: 0 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Policies + office */}
        <section style={{ marginTop: 72 }}>
          <div
            className="card"
            style={{
              padding: 'clamp(24px, 4vw, 40px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 32,
            }}
          >
            <div>
              <span className="eyebrow-pill">
                <span className="dot" />
                Legal &amp; policies
              </span>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.6, marginTop: 14, marginBottom: 14 }}>
                The rules and commitments that apply when you use Mikanya.
              </p>
              <div className="col" style={{ gap: 8 }}>
                {POLICIES.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    style={{ fontSize: 14, fontWeight: 500, color: 'var(--zinc-900)', textDecoration: 'underline', textUnderlineOffset: 2 }}
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <span className="eyebrow-pill">
                <span className="dot" />
                Office
              </span>
              <p className="muted" style={{ fontSize: 14, lineHeight: 1.7, marginTop: 14, marginBottom: 0 }}>
                <strong style={{ color: 'var(--zinc-900)' }}>Mikanya Logistics Ltd</strong>
                <br />
                Westlands, Nairobi · Kenya
                <br />
                Visits by appointment only
                <br />
                Mon–Sat · 07:00–20:00 EAT
                <br />
                <Link href="/contact" style={{ color: 'var(--zinc-900)', textDecoration: 'underline', textUnderlineOffset: 2 }}>
                  Contact an associate
                </Link>
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
