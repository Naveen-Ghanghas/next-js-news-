'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);

    const root = document.documentElement;
    const saved = localStorage.getItem('theme');
    const darkFromStorage = saved === 'dark';
    const darkFromClass = root.classList.contains('dark');
    const initialDark = darkFromStorage || (!saved && darkFromClass);

    setIsDark(initialDark);
    root.classList.remove('light', 'dark');
    root.classList.add(initialDark ? 'dark' : 'light');
  }, []);

  const nextTheme = isDark ? 'light' : 'dark';

  const handleToggleTheme = () => {
    if (!mounted) {
      return;
    }

    const nextIsDark = !isDark;
    const next = nextIsDark ? 'dark' : 'light';

    setIsDark(nextIsDark);

    // Keep UI and DOM class in sync immediately.
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(next);
    localStorage.setItem('theme', next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={handleToggleTheme}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
        className
      )}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      {mounted ? (isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />) : <Moon className="h-4 w-4" />}
    </button>
  );
}
