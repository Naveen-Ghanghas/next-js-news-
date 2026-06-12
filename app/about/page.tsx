import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Bolt, ShieldCheck, Timer, Users } from 'lucide-react';

import { PageHeader } from '@/components/PageHeader';
import { SectionTitle } from '@/components/SectionTitle';
import { TeamCard } from '@/components/TeamCard';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${SITE_CONFIG.name}, our mission, and the people behind our newsroom.`
};

const VALUES = [
  {
    title: 'Integrity',
    description: 'We separate facts from noise and publish with editorial independence.',
    icon: ShieldCheck
  },
  {
    title: 'Accuracy',
    description: 'Every major claim is verified through source checks and editorial review.',
    icon: Bolt
  },
  {
    title: 'Speed',
    description: 'We move fast on breaking stories without compromising on context.',
    icon: Timer
  },
  {
    title: 'Audience First',
    description: 'Our reporting is designed to be useful, clear, and decision-oriented.',
    icon: Users
  }
];

const TEAM = [
  {
    name: 'Aarav Mehta',
    role: 'Editor-in-Chief',
    bio: 'Leads editorial strategy across policy, technology, and media coverage.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Riya Kapoor',
    role: 'Business Editor',
    bio: 'Focuses on markets, startup ecosystems, and founder-led transformations.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Kabir Verma',
    role: 'Technology Editor',
    bio: 'Covers AI, products, and engineering trends shaping modern companies.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Neha Iyer',
    role: 'Culture & Entertainment Lead',
    bio: 'Tracks streaming, cinema economics, and creator-led media businesses.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80'
  }
];

export default function AboutPage() {
  return (
    <div className="space-y-16 py-4">
      <div className="animate-fade-up">
        <PageHeader
          eyebrow="Our Story"
          title="About Us"
          subtitle="Delivering trusted news and insights with clarity, speed, and editorial depth."
          align="center"
        />
      </div>

      <section className="animate-fade-up grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900/80 lg:grid-cols-[1fr_1.1fr] lg:p-8">
        <div className="relative min-h-[260px] overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80"
            alt="Newsroom collaboration"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>

        <div>
          <SectionTitle
            title="Company Story"
            subtitle="A modern newsroom built for readers who want signal, not noise."
          />
          <div className="prose prose-slate max-w-none text-sm leading-7 dark:prose-invert">
            <p>
              {SITE_CONFIG.name} started with one simple belief: readers deserve accurate journalism that explains what
              happened, why it matters, and what to watch next.
            </p>
            <p>
              Our mission is to make complex topics in technology, business, sports, and entertainment easier to understand
              without losing depth.
            </p>
            <p>
              Our vision is to become the most trusted digital-first publication for insight-led news, where speed meets
              responsibility and every story adds context.
            </p>
          </div>
        </div>
      </section>

      <section className="animate-fade-up">
        <SectionTitle title="Our Values" subtitle="Principles that guide every story we publish." align="center" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-secondary dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="animate-fade-up">
        <SectionTitle title="Meet The Team" subtitle="Journalists and analysts behind the reporting." align="center" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TEAM.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </section>

      <section className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md dark:border-slate-800 dark:bg-slate-900/80">
        <h2 className="text-3xl font-semibold tracking-tight text-brand-secondary dark:text-white">Join Our Journey</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          If you have a story tip, editorial feedback, or partnership idea, we would love to hear from you.
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
