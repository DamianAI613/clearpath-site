import type { Metadata } from 'next'
import { SITE } from '../lib/content'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How ClearPath Automation collects, uses and protects personal information.',
}

/* Plain-language privacy policy. Facts here are tied to how the site actually
 * works: the contact form emails the inquiry to SITE.email via Resend, the
 * Attribution component keeps the landing source in sessionStorage only, and
 * the only third-party script is the Google Ads tag in components/Analytics.tsx,
 * which measures ad-driven contact form submissions. Update this page if any of
 * that changes. */

const EFFECTIVE = 'December 16, 2026'

type Section = { h: string; body: React.ReactNode }

const SECTIONS: Section[] = [
  {
    h: 'What I collect',
    body: (
      <ul className="cp-bullets">
        <li>
          <strong>What you send me.</strong> When you use the contact form or email me, I receive your
          name, email address, company name if you give it, and what you write about your project. The
          form also notes the link or card you arrived from, if any.
        </li>
        <li>
          <strong>Client project information.</strong> When you hire me, I may receive business data,
          documents or system access needed to do the work.
        </li>
        <li>
          <strong>Basic technical data.</strong> The site&apos;s hosting provider processes standard
          request data, such as IP address and browser type, to serve and secure the site. The site
          also loads Google&apos;s advertising tag, which sets cookies and records when a visit that
          began with one of my Google ads ends in a contact form submission. I use it to see whether
          the ads bring in real inquiries. There is no other analytics on the site.
        </li>
      </ul>
    ),
  },
  {
    h: 'How I use it',
    body: (
      <>
        <p className="cp-body">
          To reply to you, scope and deliver the work, send invoices, and keep records of past
          projects. I don&apos;t sell, rent or trade personal information. The Google Ads tag is used
          only to count which of my own ads lead to an inquiry; I don&apos;t build advertising
          audiences from visitors and I don&apos;t retarget you elsewhere.
        </p>
      </>
    ),
  },
  {
    h: 'Who I share it with',
    body: (
      <p className="cp-body">
        Only the service providers I need to run the business, such as website hosting, email
        delivery, payment processing and Google Ads conversion measurement, and only for those
        purposes. Questions typed into the
        demo tools on this site are processed by third-party AI and public research services to
        produce an answer, so please don&apos;t enter personal or patient information there. I will
        also disclose information where the law requires it.
      </p>
    ),
  },
  {
    h: 'Client data',
    body: (
      <p className="cp-body">
        Information and system access you give me for a project are used only for that project. They
        are kept confidential, stored in access-controlled accounts, and returned or deleted when the
        work ends unless we agree otherwise in writing. Where a project involves protected health
        information, the agreements the law requires are put in place before I handle any.
      </p>
    ),
  },
  {
    h: 'How long I keep it',
    body: (
      <p className="cp-body">
        I keep inquiries and project records only as long as needed for the work, my records, and
        legal or tax obligations, then delete them.
      </p>
    ),
  },
  {
    h: 'Your choices',
    body: (
      <p className="cp-body">
        You can ask me to show you, correct or delete the personal information I hold about you by
        emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. I respond within 30 days.
      </p>
    ),
  },
  {
    h: 'Children',
    body: (
      <p className="cp-body">
        This site and my services are for businesses and are not directed at children under 13. I
        don&apos;t knowingly collect their information.
      </p>
    ),
  },
  {
    h: 'Changes',
    body: (
      <p className="cp-body">
        If this policy changes, the new version will be posted here with a new effective date.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <section style={{ padding: '72px 24px 80px' }}>
      <div className="cp-narrow" style={{ maxWidth: 760 }}>
        <p className="cp-eyebrow">Legal</p>
        <h1 className="cp-h2" style={{ fontSize: '2.4rem' }}>Privacy Policy</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--cp-faint)', fontFamily: 'var(--cp-mono)', margin: '0 0 28px' }}>
          Effective {EFFECTIVE}
        </p>
        <p className="cp-body">
          {SITE.legal} is a software consultancy run by Damian Wroblewski in {SITE.location}. This
          policy explains what personal information I collect through {SITE.domain} and in the
          course of client work, and how I use and protect it.
        </p>

        {SECTIONS.map(s => (
          <div key={s.h} style={{ marginTop: 34 }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--cp-head)', margin: '0 0 12px' }}>{s.h}</h2>
            {s.body}
          </div>
        ))}

        <div style={{ marginTop: 34 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--cp-head)', margin: '0 0 12px' }}>Contact</h2>
          <p className="cp-body">
            Damian Wroblewski, {SITE.legal}, {SITE.location}
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
