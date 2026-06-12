'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';

import { SITE_CONFIG } from '@/lib/constants';
import type { CategoryListingItem } from '@/lib/types';
import { cn } from '@/lib/utils';

import { LiveDateTime } from './live-date-time';
import { ThemeToggle } from './theme-toggle';

type HeaderProps = {
  categories: CategoryListingItem[];
};

export function Header({ categories }: HeaderProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = [
    { href: '/', label: 'Home' },
    ...categories.map((category) => ({ href: `/category/${category.slug}`, label: category.label })),
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white text-slate-900 shadow-[0_14px_36px_-26px_rgba(15,23,42,0.55)] backdrop-blur-xl dark:bg-[#0F172A] dark:text-white dark:shadow-[0_20px_50px_-30px_rgba(2,6,23,0.95)]">
      <div className="border-b-2 border-slate-200 bg-white text-center text-sm dark:border-slate-700 dark:bg-[#0F172A]">
        <div className="container mx-auto flex h-10 items-center justify-between px-4">
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-300 sm:block">
            Breaking stories and deep analysis
          </p>
          <LiveDateTime className="text-slate-600 dark:text-slate-200" />
        </div>
      </div>

      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-sm font-extrabold text-white">
            JV
          </span>
          <span className="text-xl font-extrabold tracking-tight text-brand-secondary dark:text-white">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {menuItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'border-b-2 py-5 text-sm font-semibold uppercase tracking-[0.08em] transition-all duration-300',
                  active
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-slate-700 hover:text-[#F59E0B] dark:text-white dark:hover:text-[#F59E0B]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition-all duration-300 hover:border-[#F59E0B] hover:text-[#F59E0B] dark:border-slate-600 dark:text-slate-100"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Link>
          <ThemeToggle className="border-slate-300 bg-transparent text-slate-700 hover:border-[#F59E0B] hover:text-[#F59E0B] dark:border-slate-600 dark:text-slate-100" />
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-100 lg:hidden"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav className="bg-white px-4 py-3 dark:bg-[#1E293B] lg:hidden">
          <div className="grid gap-1">
            {menuItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-all duration-300',
                    active
                      ? 'bg-[#2563EB]/15 text-[#2563EB]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#F59E0B] dark:text-slate-100 dark:hover:bg-slate-700/60 dark:hover:text-[#F59E0B]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
