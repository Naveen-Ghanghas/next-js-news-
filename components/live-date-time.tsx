'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric'
});

const TIME_FORMATTER = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true
});

interface LiveDateTimeProps {
  className?: string;
}

export function LiveDateTime({ className }: LiveDateTimeProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());

    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="text-right">
      <p className={cn('text-sm font-semibold text-slate-700 dark:text-slate-100', className)}>
        {now ? `${DATE_FORMATTER.format(now)} • ${TIME_FORMATTER.format(now)}` : 'Loading time...'}
      </p>
    </div>
  );
}
