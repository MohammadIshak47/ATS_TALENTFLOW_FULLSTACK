import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, action, actionLabel, onAction }: EmptyStateProps) {
  const label = action || actionLabel;
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4 opacity-50">{icon}</div>
      <h3 className="text-base font-semibold mb-2 text-slate-200">{title}</h3>
      <p className="text-sm text-slate-400 mb-5 max-w-md">{description}</p>
      {label && onAction && <Button onClick={onAction}>{label}</Button>}
    </div>
  );
}
