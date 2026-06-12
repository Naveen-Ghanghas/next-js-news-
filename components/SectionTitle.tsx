interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({ title, subtitle, align = 'left' }: SectionTitleProps) {
  return (
    <div className={align === 'center' ? 'mx-auto mb-6 max-w-2xl text-center' : 'mb-6'}>
      <h2 className="text-2xl font-semibold tracking-tight text-brand-secondary dark:text-white sm:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
    </div>
  );
}
