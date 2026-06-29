import { cn } from '../../utils/cn';

interface AvatarProps {
  initials: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  className?: string;
}

const sizes = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

export function Avatar({
  initials,
  size = 'md',
  color = '#6366f1',
  className,
}: AvatarProps) {
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-bold flex-shrink-0',
        sizes[size],
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${color}, ${color}99)`,
        color: 'white',
      }}
    >
      {initials}
    </div>
  );
}
