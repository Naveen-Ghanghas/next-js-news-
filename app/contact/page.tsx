import type { Metadata } from 'next';
import Link from 'next/link';
import { Instagram, Linkedin, Mail, MapPin, PhoneCall, Twitter, Youtube } from 'lucide-react';

import { ContactForm } from '@/components/ContactForm';
import { InfoCard } from '@/components/InfoCard';
import { PageHeader } from '@/components/PageHeader';
import { SectionTitle } from '@/components/SectionTitle';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${SITE_CONFIG.name} for editorial support, partnerships, and feedback.`
};

const CONTACT_INFO = [
  {
    title: 'Email',
    value: 'editorial@janvarta.com',
    href: 'mailto:editorial@janvarta.com',
    icon: Mail
  },
  {
    title: 'Phone',
    value: '+1 (212) 555-0199',
    href: 'tel:+12125550199',
    icon: PhoneCall
  },
  {
    title: 'Address',
    value: '350 Fifth Avenue, New York, NY 10118',
    href: 'https://maps.google.com/?q=350%20Fifth%20Avenue%20New%20York%20NY%2010118',
    icon: MapPin
  }
];

const SOCIAL_LINKS = [
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube }
];

export default function ContactPage() {
  return (
    <div className="space-y-16 py-4">
      <div className="animate-fade-up">
        <PageHeader
          eyebrow="Get In Touch"
          title="Contact Us"
          subtitle="We'd love to hear from you. Reach out for story tips, corrections, collaborations, or partnerships."
          align="center"
        />
      </div>

      <section className="animate-fade-up">
        <SectionTitle title="Contact Information" subtitle="Reach our newsroom through any of the channels below." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CONTACT_INFO.map((item) => (
            <InfoCard key={item.title} icon={item.icon} title={item.title} value={item.value} href={item.href} />
          ))}
        </div>
      </section>

      <section className="animate-fade-up grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <ContactForm />

        <div className="space-y-6">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900/80">
            <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">Our Location</h3>
            </div>
            <iframe
              title="Location Map"
              src="https://maps.google.com/maps?q=Times%20Square%20New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md dark:border-slate-800 dark:bg-slate-900/80">
            <h3 className="text-lg font-semibold text-brand-secondary dark:text-white">Follow Us</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Stay updated with breaking coverage and editorial highlights.
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-200"
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      </section>

      <section className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md dark:border-slate-800 dark:bg-slate-900/80">
        <h2 className="text-3xl font-semibold tracking-tight text-brand-secondary dark:text-white">Need a faster response?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Email our editorial team directly and include your subject line so we can route your request quickly.
        </p>
        <div className="mt-6">
          <Link
            href="mailto:editorial@janvarta.com"
            className="inline-flex rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
          >
            Email editorial@janvarta.com
          </Link>
        </div>
      </section>
    </div>
  );
}
