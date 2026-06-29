import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  color?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky' | 'slate';
  className?: string;
}

const colors = {
  indigo: 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20',
  emerald: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/20',
  amber: 'bg-amber-500/15 text-amber-300 border border-amber-500/20',
  rose: 'bg-rose-500/15 text-rose-300 border border-rose-500/20',
  sky: 'bg-sky-500/15 text-sky-300 border border-sky-500/20',
  slate: 'bg-slate-500/15 text-slate-300 border border-slate-500/20',
};

export function Badge({ children, color = 'indigo', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
        colors[color],
        className
      )}
    >
      {children}
    </span>
  );
}
