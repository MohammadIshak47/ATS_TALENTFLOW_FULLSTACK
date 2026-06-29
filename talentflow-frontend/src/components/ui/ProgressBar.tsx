import { cn } from '../../utils/cn';

interface ProgressBarProps {
  value: number;
  color?: string;
  className?: string;
}

export function ProgressBar({ value, color = '#6366f1', className }: ProgressBarProps) {
  return (
    <div
      className={cn(
        'h-1.5 bg-bg-3 rounded-full overflow-hidden',
        className
      )}
    >
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          background: color,
        }}
      />
    </div>
  );
}
