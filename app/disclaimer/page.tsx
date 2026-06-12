import type { Metadata } from 'next';

import { PolicyLayout, type PolicySection } from '@/components/policy-layout';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: `Important legal and informational disclaimers for ${SITE_CONFIG.name} readers.`
};

const sections: PolicySection[] = [
  {
    title: 'General information only',
    paragraphs: [
      'Content on JanVarta is published for informational and educational purposes. It should not be considered legal, medical, investment, or professional advice.'
    ]
  },
  {
    title: 'No guarantees',
    paragraphs: [
      'While we strive for accuracy and timely updates, we do not guarantee completeness, reliability, or suitability of information for every use case.',
      'Readers should verify critical details independently before making decisions.'
    ]
  },
  {
    title: 'Views and opinions',
    paragraphs: [
      'Opinions expressed in analysis pieces belong to the respective authors and do not always represent the views of all contributors or partners.'
    ]
  },
  {
    title: 'External references',
    paragraphs: [
      'Articles may link to third-party sources and websites. We are not responsible for external content, changes, or policies on those platforms.'
    ]
  },
  {
    title: 'Limitation of responsibility',
    paragraphs: [
      'To the extent permitted by law, JanVarta and its team are not liable for losses arising from reliance on website content, service interruptions, or external links.'
    ]
  }
];

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Disclaimer"
      description="Please read this disclaimer to understand the intended use and limits of information published on our website."
      lastUpdated="June 6, 2026"
      sections={sections}
    />
  );
}
