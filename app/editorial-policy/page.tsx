import type { Metadata } from 'next';

import { PolicyLayout, type PolicySection } from '@/components/policy-layout';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: `How ${SITE_CONFIG.name} produces accurate, fair, and independent journalism.`
};

const sections: PolicySection[] = [
  {
    title: 'Editorial independence',
    paragraphs: [
      'Editorial decisions are made independently by our newsroom team. Commercial relationships do not dictate story selection, framing, or conclusions.'
    ]
  },
  {
    title: 'Standards of reporting',
    paragraphs: ['Our reporting process emphasizes verification, fairness, and context before publication.'],
    bullets: [
      'Fact-checking through primary sources when possible.',
      'Clear attribution for data, quotes, and external research.',
      'Balanced framing that represents relevant viewpoints.'
    ]
  },
  {
    title: 'Corrections and updates',
    paragraphs: [
      'If we discover a factual error, we correct it promptly and transparently. Significant updates are reflected within the article.',
      'Readers can report potential errors via the Contact page.'
    ]
  },
  {
    title: 'Sponsored and partner content',
    paragraphs: [
      'Sponsored content is clearly labeled. Advertising or partner campaigns are separated from editorial reporting.',
      'Native partnerships are reviewed to ensure audience trust and transparency.'
    ]
  },
  {
    title: 'AI and automation usage',
    paragraphs: [
      'We may use AI-assisted workflows for drafting support, research synthesis, or production tasks, but human editorial review governs final publication.',
      'We do not publish unverified machine-generated claims as confirmed facts.'
    ]
  }
];

export default function EditorialPolicyPage() {
  return (
    <PolicyLayout
      title="Editorial Policy"
      description="Our commitment to accuracy, transparency, editorial independence, and responsible publishing."
      lastUpdated="June 6, 2026"
      sections={sections}
    />
  );
}
