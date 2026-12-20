import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Child Safety Policy — Mikanya Logistics',
  description:
    'Mikanya Logistics has a zero-tolerance policy against child abuse and exploitation. Learn how we protect children and how to report a concern.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'commitment',
    title: 'Our commitment',
    body: (
      <>
        <p>
          Mikanya Logistics Ltd is committed to protecting children from abuse, exploitation, neglect and harm. We
          have a <strong>zero-tolerance policy</strong> towards any activity that endangers a child, and we take
          every report seriously.
        </p>
        <p>
          This policy applies to our clients, providers, associates and anyone who uses our website, request form or
          communication channels.
        </p>
      </>
    ),
  },
  {
    id: 'prohibited',
    title: 'What is strictly prohibited',
    body: (
      <>
        <p>The following is never permitted on or through Mikanya, and will result in immediate action:</p>
        <ul>
          <li>
            using our platform to arrange, facilitate or conceal the abuse, exploitation, trafficking or sexual
            exploitation of a child;
          </li>
          <li>employing or engaging a child in work that is unlawful, unsafe or exploitative;</li>
          <li>using our services to groom, contact or gain improper access to a child;</li>
          <li>sharing or requesting sexual, abusive or exploitative content involving children; and</li>
          <li>any other conduct that places a child at risk of harm.</li>
        </ul>
        <p>
          Violations may lead to immediate suspension or termination of an account or provider relationship and
          referral to law enforcement.
        </p>
      </>
    ),
  },
  {
    id: 'safeguarding',
    title: 'Safeguarding for child-related services',
    body: (
      <>
        <p>
          Services such as day nanny, tutoring or home care can involve children. For these services we take extra
          care:
        </p>
        <ul>
          <li>
            providers are vetted before being introduced, including identity verification, references and an
            interview with a Mikanya associate;
          </li>
          <li>we record and review complaints promptly; and</li>
          <li>
            parents and guardians remain responsible for supervising their children and choosing the level of
            oversight they are comfortable with.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'users-and-data',
    title: 'Age of users and children’s data',
    body: (
      <>
        <p>
          Our website and services are intended for adults aged 18 and over. We do not knowingly allow children to
          submit requests or register as providers. If we learn that a child has provided personal information
          without a parent or guardian&apos;s consent, we will take steps to delete it promptly.
        </p>
        <p>
          See our <a href="/privacy">Privacy Policy</a> for how we handle personal information.
        </p>
      </>
    ),
  },
  {
    id: 'reporting',
    title: 'How to report a child safety concern',
    body: (
      <>
        <p>
          <strong>If a child is in immediate danger, call the emergency services on 999 or 112, or Childline Kenya
          on 116 (toll free).</strong>
        </p>
        <p>To report a concern about a client, provider, associate or request on Mikanya:</p>
        <ul>
          <li>
            Email <a href="mailto:mika@mikanyalogistics.com">mika@mikanyalogistics.com</a> with &ldquo;Child
            Safety&rdquo; in the subject line;
          </li>
          <li>
            Call or WhatsApp <a href="tel:+254714579360">+254 714 579 360</a>; or
          </li>
          <li>
            Use the <a href="/contact">contact page</a> to reach an associate.
          </li>
        </ul>
        <p>
          Please include as much detail as you can — what happened, when, and who was involved — but never put a
          child at risk to gather information.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-do',
    title: 'What we do when a concern is raised',
    body: (
      <>
        <ul>
          <li>We respond promptly and handle every report confidentially and sensitively;</li>
          <li>we may suspend the people involved while we review the matter;</li>
          <li>
            where required or appropriate, we report to the relevant authorities, including the Directorate of
            Criminal Investigations, the Department of Children&apos;s Services and other competent bodies;
          </li>
          <li>we cooperate fully with investigations and keep records as required by law; and</li>
          <li>
            we will not retaliate against anyone who raises a concern in good faith.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'compliance-contact',
    title: 'Compliance and contact',
    body: (
      <>
        <p>
          This policy is guided by Kenya&apos;s Children Act, 2022, the Sexual Offences Act, 2006, the Computer
          Misuse and Cybercrimes Act, 2018, and applicable platform-safety standards. We review it regularly and
          may update it; the &ldquo;last updated&rdquo; date above shows the current version.
        </p>
        <div className="legal-callout">
          <strong>Child safety contact</strong> — Mikanya Logistics Ltd, Nairobi, Kenya.
          Email <a href="mailto:mika@mikanyalogistics.com">mika@mikanyalogistics.com</a> or call/WhatsApp{' '}
          <a href="tel:+254714579360">+254 714 579 360</a>.
        </div>
      </>
    ),
  },
];

export default function ChildSafety() {
  return (
    <LegalPage
      eyebrow="Safety · Child protection"
      title="Child Safety Policy"
      intro="Every child deserves to be safe. Mikanya Logistics works to prevent abuse and exploitation, supports parents and guardians, and acts quickly on any concern raised about a child's safety."
      updated="20 December 2026"
      sections={SECTIONS}
    />
  );
}
