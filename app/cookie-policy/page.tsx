import type { Metadata } from 'next';

import { PolicyLayout, type PolicySection } from '@/components/policy-layout';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `Understand how ${SITE_CONFIG.name} uses cookies and similar technologies.`
};

const sections: PolicySection[] = [
  {
    title: 'What cookies are',
    paragraphs: [
      'Cookies are small text files stored on your device that help websites function, remember preferences, and measure performance.'
    ]
  },
  {
    title: 'How we use cookies',
    paragraphs: ['We use cookies and similar technologies to improve user experience and maintain reliable site performance.'],
    bullets: [
      'Essential cookies for basic functionality and security.',
      'Preference cookies to remember choices such as interface settings.',
      'Analytics cookies to understand traffic patterns and content performance.'
    ]
  },
  {
    title: 'Third-party cookies',
    paragraphs: [
      'Some integrations, such as analytics providers or embedded media, may set their own cookies. Their use is governed by their respective privacy policies.'
    ]
  },
  {
    title: 'Managing cookie preferences',
    paragraphs: [
      'Most browsers let you review, block, or delete cookies. Disabling certain cookies may affect functionality and personalization.',
      'You can also clear stored cookies from browser settings at any time.'
    ]
  },
  {
    title: 'Policy updates',
    paragraphs: [
      'We may update this Cookie Policy when tools, regulations, or product behavior changes. Material updates will be reflected on this page.'
    ]
  }
];

export default function CookiePolicyPage() {
  return (
    <PolicyLayout
      title="Cookie Policy"
      description="This page explains the role of cookies on JanVarta and how you can control them."
      lastUpdated="June 6, 2026"
      sections={sections}
    />
  );
}
