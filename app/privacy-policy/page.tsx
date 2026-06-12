import type { Metadata } from 'next';

import { PolicyLayout, type PolicySection } from '@/components/policy-layout';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Read how ${SITE_CONFIG.name} collects, uses, and protects your data.`
};

const sections: PolicySection[] = [
  {
    title: 'Information we collect',
    paragraphs: [
      'We collect information you provide directly, such as your name, email address, and any details you submit through forms.',
      'We also collect usage data such as pages viewed, device type, browser details, and approximate location to improve site performance and content relevance.'
    ],
    bullets: [
      'Contact and inquiry form submissions.',
      'Newsletter subscription details.',
      'Technical and analytics events that help us understand site usage.'
    ]
  },
  {
    title: 'How we use information',
    paragraphs: [
      'We use information to respond to requests, operate the website, improve content quality, prevent abuse, and communicate updates when you opt in.',
      'We do not sell personal data. We may use trusted service providers for analytics, email delivery, and infrastructure under contractual safeguards.'
    ]
  },
  {
    title: 'Cookies and similar technologies',
    paragraphs: [
      'Cookies help us remember preferences, maintain session functionality, and measure performance. You can control cookies through browser settings.',
      'Some third-party tools may set cookies for analytics or embedded content behavior.'
    ]
  },
  {
    title: 'Data retention and security',
    paragraphs: [
      'We retain personal information only as long as necessary for legitimate operational, legal, and security reasons.',
      'We apply reasonable technical and organizational measures to protect data from unauthorized access, loss, or misuse.'
    ]
  },
  {
    title: 'Your choices and rights',
    paragraphs: [
      'You may request access, correction, or deletion of your personal information where applicable by law.',
      'To exercise rights or ask privacy questions, contact us via the Contact page.'
    ]
  }
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      description="This policy explains what data we collect, why we collect it, and the choices you have regarding your information."
      lastUpdated="June 6, 2026"
      sections={sections}
    />
  );
}
