import type { Metadata } from 'next';

import { PolicyLayout, type PolicySection } from '@/components/policy-layout';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: `Terms governing access and use of ${SITE_CONFIG.name}.`
};

const sections: PolicySection[] = [
  {
    title: 'Acceptance of terms',
    paragraphs: [
      `By accessing or using ${SITE_CONFIG.name}, you agree to these Terms of Use and applicable laws. If you do not agree, please do not use the website.`
    ]
  },
  {
    title: 'Permitted use',
    paragraphs: ['You may browse and share content for personal, non-commercial use with proper attribution and source links.'],
    bullets: [
      'Do not copy full articles for republication without written permission.',
      'Do not attempt to disrupt, scrape, or abuse platform infrastructure.',
      'Do not post unlawful, harmful, or misleading content through forms or interactions.'
    ]
  },
  {
    title: 'Intellectual property',
    paragraphs: [
      'Unless otherwise stated, all articles, branding, design, and media are owned by or licensed to JanVarta and protected by intellectual property laws.',
      'Any unauthorized use may result in legal action.'
    ]
  },
  {
    title: 'External links and third-party services',
    paragraphs: [
      'Our website may include links to third-party websites, tools, or embedded services. We are not responsible for third-party practices, content, or policies.',
      'Use third-party resources at your own discretion and review their terms.'
    ]
  },
  {
    title: 'Liability limitations',
    paragraphs: [
      'Content is provided for informational purposes and does not constitute legal, financial, or professional advice.',
      'To the maximum extent permitted by law, JanVarta is not liable for indirect, incidental, or consequential damages arising from use of the website.'
    ]
  },
  {
    title: 'Changes to these terms',
    paragraphs: [
      'We may revise these terms periodically. Updated terms become effective upon posting, and continued site use indicates acceptance of changes.'
    ]
  }
];

export default function TermsOfUsePage() {
  return (
    <PolicyLayout
      title="Terms of Use"
      description="These terms define your rights and responsibilities when using our website and content."
      lastUpdated="June 6, 2026"
      sections={sections}
    />
  );
}
