import { StatusType } from '@/data/features';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  live: {
    label: 'Live',
    className: 'bg-status-live/10 text-status-live border-status-live/20',
  },
  beta: {
    label: 'Beta',
    className: 'bg-status-beta/10 text-status-beta border-status-beta/20',
  },
  'coming-soon': {
    label: 'Coming Soon',
    className: 'bg-status-coming/10 text-status-coming border-status-coming/20',
  },
};

const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
};

export default StatusBadge;
