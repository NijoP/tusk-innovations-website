import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PageHead } from '@/components/Blocks';
import { COMPANY } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'What this website collects, why, and who handles it. No analytics, no advertising or tracking cookies, no third-party scripts.',
  alternates: { canonical: '/privacy' },
};

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="h3" style={{ marginTop: '2em' }}>
      {children}
    </h2>
  );
}

export default function PrivacyPage() {
  const email = (
    <a href={`mailto:${COMPANY.email}`} style={{ overflowWrap: 'anywhere' }}>
      {COMPANY.email}
    </a>
  );

  return (
    <>
      <PageHead refTag="Doc / Privacy" sheet="Policy" title="Privacy.">
        <p>We collect what you send us through the enquiry form, and we use it to reply. This page explains the details.</p>
      </PageHead>

      <section className="sec sec--tight sec--rule">
        <div className="wrap">
          <div className="prose">
            <p className="mono muted">Last updated: December 2026</p>

            <Heading>Who we are</Heading>
            <p>
              This website is run by {COMPANY.legalName} (CIN{' '}
              <span style={{ overflowWrap: 'anywhere' }}>{COMPANY.cin}</span>), which decides how the personal data
              described here is used. Our registered office is {COMPANY.addressLines.join(', ')}.
            </p>

            <Heading>What this site does not do</Heading>
            <p>
              There are no analytics, no advertising or tracking cookies, and no third-party scripts. Fonts are served
              from this site, so your browser does not contact a font provider.
            </p>

            <Heading>The enquiry form</Heading>
            <p>
              The form collects your name, your email address, the subject you choose and your message. Company and phone
              number are optional. We use these details solely to reply to you.
            </p>
            <p>
              When you press send, the enquiry is passed to our inbox by an email delivery provider, Resend. If delivery
              is unavailable, the form offers to open your message in your own mail app instead. It is then sent only if
              you choose to send it.
            </p>
            <p>
              To limit abuse, the form briefly holds your IP address in server memory to count repeated submissions.
            </p>

            <Heading>Server logs</Heading>
            <p>
              The site is hosted by Vercel. Like most hosts, it keeps standard server logs, which include your IP address
              and your browser’s user agent.
            </p>

            <Heading>Electronics Agent Kit</Heading>
            <p>
              Electronics Agent Kit is separate from this website. It is local-first software: your design files stay on
              your machine. If you connect an outside AI service to it, what you send to that service is covered by that
              service’s own terms.
            </p>

            <Heading>Links to other sites</Heading>
            <p>We link to sites we do not run, such as GitHub and Kerala Startup Mission. Their own policies apply there.</p>

            <Heading>Your data, your request</Heading>
            <p>
              You can ask to see the personal data we hold about you, to have it corrected or to have it deleted. Write
              to {email}. We may need to confirm that the request comes from you.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
