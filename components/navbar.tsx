'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';

import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

import { LiveDateTime } from './live-date-time';
import { ThemeToggle } from './theme-toggle';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
        <div className="container mx-auto flex h-12 items-center justify-between gap-2 px-4">
          <p className="hidden text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-300 sm:block">
            The art of publishing
          </p>
          <LiveDateTime />
        </div>
      </div>

      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-sm font-bold text-white transition group-hover:scale-105">
            JV
          </span>
          <span className="text-xl font-bold tracking-tight text-brand-secondary dark:text-white">{SITE_CONFIG.name}</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-brand-primary hover:text-brand-primary md:inline-flex dark:border-slate-700 dark:text-slate-300"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 md:hidden dark:border-slate-700 dark:text-slate-300"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto hidden h-14 items-center px-4 md:flex">
          <nav className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'border-b-2 border-transparent py-4 text-sm font-bold uppercase tracking-[0.06em] transition',
                    active
                      ? 'border-brand-primary text-brand-primary'
                      : 'text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {isOpen ? (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="grid gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition',
                    active
                      ? 'bg-brand-primary/10 text-brand-primary'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  )}
                  onClick={() => setIsOpen(false)}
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
