import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy — Mikanya Logistics',
  description:
    'How Mikanya Logistics collects, uses, shares and protects your personal information when you request a service or join our provider network.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          Mikanya Logistics Ltd (&ldquo;Mikanya&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) is a
          managed services marketplace based in Nairobi, Kenya. We connect clients with vetted, independent service
          providers and coordinate the booking from request to completion.
        </p>
        <p>
          For the purposes of the Kenya Data Protection Act, 2019, Mikanya Logistics Ltd is the data controller
          responsible for the personal information described in this policy.
        </p>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <p>We collect only the information we need to review, match and manage your request:</p>
        <ul>
          <li>
            <strong>Request details</strong> — the service you need, your location or address, a description of the
            job, preferred date and time, budget, payment preference, and any photos or files you choose to share.
          </li>
          <li>
            <strong>Contact details</strong> — your name, phone number and email address.
          </li>
          <li>
            <strong>Provider applications</strong> — your name, contact details, national ID or passport details,
            references, qualifications, work samples and payment details.
          </li>
          <li>
            <strong>Communications</strong> — messages and call records exchanged with our associates by phone,
            WhatsApp, SMS or email.
          </li>
          <li>
            <strong>Technical information</strong> — basic data such as IP address, browser type and pages visited,
            collected by our hosting provider in standard server logs to keep the site secure and working.
          </li>
        </ul>
        <p>
          We do not collect card details on this website. Where card or mobile-money payments are made, they are
          handled by the relevant payment provider.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    title: 'How we use your information',
    body: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>respond to your request and match you with a suitable provider;</li>
          <li>coordinate, confirm and follow up on the service until it is completed;</li>
          <li>provide customer support and resolve complaints;</li>
          <li>vet providers, verify identities and check references;</li>
          <li>process payments and keep accurate accounting records;</li>
          <li>detect and prevent fraud, abuse or misuse of the platform; and</li>
          <li>comply with our legal and regulatory obligations.</li>
        </ul>
        <p>
          We only send marketing messages where you have opted in, and you can opt out at any time. We do not use
          your information for automated decision-making that would significantly affect you.
        </p>
      </>
    ),
  },
  {
    id: 'legal-basis',
    title: 'Our lawful basis',
    body: (
      <>
        <p>Under the Data Protection Act, 2019, we rely on:</p>
        <ul>
          <li>
            <strong>Consent</strong> — when you submit a request or apply to join the network, and for optional
            communications;
          </li>
          <li>
            <strong>Contract</strong> — to take steps to arrange and manage the service you asked for;
          </li>
          <li>
            <strong>Legal obligation</strong> — for tax, accounting and lawful requests from authorities;
          </li>
          <li>
            <strong>Legitimate interests</strong> — to keep the platform safe, prevent fraud and improve our
            service, balanced against your rights.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We never sell your personal information. We share it only as needed:</p>
        <ul>
          <li>
            <strong>Your assigned provider</strong> — only the details needed to complete the job, such as your
            name, phone number, location and request description.
          </li>
          <li>
            <strong>Service providers who support us</strong> — for example, our email delivery and hosting
            providers, who process data on our instructions.
          </li>
          <li>
            <strong>Authorities</strong> — where required by law, or to protect the safety of any person, including
            in child-safety matters (see our{' '}
            <a href="/child-safety">Child Safety page</a>).
          </li>
          <li>
            <strong>Professional advisers</strong> — where necessary for legal or accounting purposes.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <>
        <p>
          We keep request records for as long as needed to provide the service, follow up on quality, resolve any
          dispute and meet our legal and accounting obligations. When information is no longer needed for those
          purposes, we delete it or anonymise it securely.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'How we protect it',
    body: (
      <>
        <p>
          We use reasonable technical and organisational safeguards to protect personal information — including
          restricting access to authorised associates and keeping provider records in controlled systems. No method
          of transmission over the internet is completely secure, but if a data breach occurs we will notify the
          Office of the Data Protection Commissioner and affected individuals where required by law.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Subject to Kenyan law, you have the right to:</p>
        <ul>
          <li>ask what personal information we hold about you and receive a copy;</li>
          <li>have inaccurate or incomplete information corrected;</li>
          <li>ask us to delete information we no longer have a lawful reason to keep;</li>
          <li>object to or restrict certain processing;</li>
          <li>withdraw consent at any time; and</li>
          <li>lodge a complaint with the Office of the Data Protection Commissioner (ODPC) in Kenya.</li>
        </ul>
        <p>
          To exercise any of these rights, email{' '}
          <a href="mailto:mika@mikanyalogistics.com">mika@mikanyalogistics.com</a> or call/WhatsApp{' '}
          <a href="tel:+254714579360">+254 714 579 360</a>. We may need to verify your identity before acting on a
          request.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: "Children's privacy",
    body: (
      <>
        <p>
          Our services are intended for adults aged 18 and over. We do not knowingly collect personal information
          from children. If a parent or guardian shares a child&apos;s details as part of a booking — for example a
          day nanny or home-care service — that information is provided by the adult and used only to deliver the
          requested service. If you believe a child has sent us personal information without a guardian&apos;s
          consent, contact us and we will delete it. Read our <a href="/child-safety">Child Safety page</a> for
          more.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and third-party links',
    body: (
      <>
        <p>
          This website does not use advertising or tracking cookies. We use only what is strictly necessary to
          operate the site (for example, page fonts served by Google Fonts). Our site links to third-party services
          such as WhatsApp, Instagram and Facebook; your use of those services is governed by their own privacy
          policies.
        </p>
      </>
    ),
  },
  {
    id: 'changes-contact',
    title: 'Changes and contact',
    body: (
      <>
        <p>
          We may update this policy from time to time. The &ldquo;last updated&rdquo; date at the top shows when it
          was last revised, and material changes will be posted on this page.
        </p>
        <div className="legal-callout">
          <strong>Questions about your data?</strong> Contact Mikanya Logistics Ltd at{' '}
          <a href="mailto:mika@mikanyalogistics.com">mika@mikanyalogistics.com</a>, call or WhatsApp{' '}
          <a href="tel:+254714579360">+254 714 579 360</a>, or write to us in Nairobi, Kenya. You can also contact
          the ODPC at <a href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer">odpc.go.ke</a>.
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      intro="Your trust matters to us. This policy explains what personal information Mikanya Logistics collects, why we need it, who we share it with, and the choices you have."
      updated="20 December 2026"
      sections={SECTIONS}
    />
  );
}
