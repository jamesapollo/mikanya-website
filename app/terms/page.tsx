import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Service — Mikanya Logistics',
  description:
    'The terms that apply when you use the Mikanya Logistics website, request a service or work with us as a provider.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Agreement to these terms',
    body: (
      <>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Mikanya Logistics website at
          mikanyalogistics.com and the services we arrange. By using the site or submitting a service request, you
          agree to these Terms and to our <a href="/privacy">Privacy Policy</a> and{' '}
          <a href="/child-safety">Child Safety Policy</a>.
        </p>
        <p>
          If you do not agree with these Terms, please do not use the site or submit a request. You must be at least
          18 years old to use our services.
        </p>
      </>
    ),
  },
  {
    id: 'our-role',
    title: 'What Mikanya does',
    body: (
      <>
        <p>
          Mikanya Logistics is a managed marketplace. When you submit a request, a Mikanya associate reviews it,
          matches you with a suitable provider from our vetted network, and stays involved until the job is
          completed.
        </p>
        <p>
          Providers are independent contractors, not employees of Mikanya. We vet providers before referring them,
          but the provider is responsible for performing the work they agree to carry out. Our associates are
          Mikanya employees who manage requests and follow-up.
        </p>
      </>
    ),
  },
  {
    id: 'requests-bookings',
    title: 'Requests and bookings',
    body: (
      <>
        <ul>
          <li>
            You agree to give accurate, complete information about the service, location and timing you need.
          </li>
          <li>
            Submitting the request form is a request, not a confirmed booking. A booking is confirmed once an
            associate contacts you, confirms provider availability and you accept the quoted price and scope.
          </li>
          <li>
            Urgent or emergency requests are subject to provider availability and traffic or other conditions
            beyond our control.
          </li>
          <li>
            If the scope of work changes after a quote, the provider or associate will tell you the revised cost
            before additional work begins.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'pricing-payment',
    title: 'Pricing, payment and cancellations',
    body: (
      <>
        <p>
          You will be told the cost of the service before work begins. Unless agreed otherwise, payment may be made
          by M-Pesa, card, bank transfer or cash on completion. Providers keep what they earn minus a transparent
          Mikanya commission; we do not add hidden mark-ups.
        </p>
        <p>
          You may cancel or reschedule by contacting your associate. Please give as much notice as possible so the
          provider&apos;s time is not lost. If a provider has already been dispatched or has incurred costs for
          materials, reasonable cancellation charges may apply, and we will explain these before charging.
        </p>
      </>
    ),
  },
  {
    id: 'your-responsibilities',
    title: 'Your responsibilities',
    body: (
      <>
        <p>When using our services, you agree to:</p>
        <ul>
          <li>provide a safe, lawful working environment and accurate access instructions;</li>
          <li>treat providers and Mikanya associates with respect and without harassment or abuse;</li>
          <li>
            supervise any children, vulnerable adults, pets and valuables on the premises — providers are not
            childcare or security services unless that is the specific service booked;
          </li>
          <li>not use the platform for any unlawful, fraudulent or harmful purpose; and</li>
          <li>
            not scrape, misuse or interfere with the website, or impersonate any person or organisation.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'provider-terms',
    title: 'For providers',
    body: (
      <>
        <p>
          Providers who apply to join the network must provide accurate identity, qualification and reference
          information and agree to our provider standards. We may verify information, decline an application or
          remove a provider from the network where standards are not met.
        </p>
        <p>
          Providers must complete agreed work professionally, honour quoted prices, respect client property and
          privacy, and never use a client relationship for unlawful purposes. Any child-safety concern is handled
          under our <a href="/child-safety">Child Safety Policy</a>.
        </p>
      </>
    ),
  },
  {
    id: 'quality-liability',
    title: 'Service quality and liability',
    body: (
      <>
        <p>
          We take our matchmaking and follow-up role seriously. If you are not satisfied with a job, tell your
          associate promptly (ideally within 7 days of completion) so we can inspect the issue and arrange a fix,
          return visit or replacement provider where reasonable.
        </p>
        <p>
          To the fullest extent permitted by Kenyan law, Mikanya is not liable for indirect or consequential loss,
          and our total liability for any claim is limited to the amount you paid for the relevant service. Nothing
          in these Terms excludes liability that cannot lawfully be excluded, including liability for fraud, gross
          negligence or death or personal injury caused by our negligence.
        </p>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    body: (
      <>
        <p>
          The Mikanya name, logo, website design, text and graphics belong to Mikanya Logistics Ltd or its
          licensors. You may not copy, reproduce or use them without our written permission, except for personal,
          non-commercial use of the site.
        </p>
      </>
    ),
  },
  {
    id: 'termination',
    title: 'Suspension and termination',
    body: (
      <>
        <p>
          We may suspend or end access to our services or the provider network if we reasonably believe someone has
          breached these Terms, put others at risk, or engaged in unlawful or abusive conduct. Where practical, we
          will explain why.
        </p>
      </>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing law and disputes',
    body: (
      <>
        <p>
          These Terms are governed by the laws of Kenya. If a dispute arises, please contact us first so we can try
          to resolve it in good faith. If it cannot be resolved, the courts of Kenya have exclusive jurisdiction.
        </p>
        <p>
          We may update these Terms from time to time. The &ldquo;last updated&rdquo; date at the top shows the
          current version, and continued use of our services after changes means you accept the updated Terms.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <>
        <div className="legal-callout">
          <strong>Questions about these Terms?</strong> Reach Mikanya Logistics Ltd at{' '}
          <a href="mailto:mika@mikanyalogistics.com">mika@mikanyalogistics.com</a>, call or WhatsApp{' '}
          <a href="tel:+254714579360">+254 714 579 360</a>, or visit our <a href="/contact">contact page</a>.
        </div>
      </>
    ),
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of Service"
      intro="These terms explain how our managed marketplace works, what you can expect from Mikanya and what we ask of you when you request a service."
      updated="20 December 2026"
      sections={SECTIONS}
    />
  );
}
