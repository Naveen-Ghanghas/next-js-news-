import Image from 'next/image';

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export function TeamCard({ name, role, bio, image }: TeamCardProps) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto h-24 w-24 overflow-hidden rounded-full ring-2 ring-brand-primary/20 transition-all duration-300 group-hover:ring-brand-primary/50">
        <Image src={image} alt={name} width={96} height={96} className="h-full w-full object-cover" />
      </div>
      <div className="mt-4 text-center">
        <h3 className="text-lg font-semibold text-brand-secondary dark:text-white">{name}</h3>
        <p className="text-sm font-medium text-brand-primary">{role}</p>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{bio}</p>
      </div>
    </article>
  );
}
