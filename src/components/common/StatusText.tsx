import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import type { ApplicationStatus } from '../../types/scholarship';

interface StatusTextProps {
  status: ApplicationStatus;
  className?: string;
}

export function StatusText({ status, className = '' }: StatusTextProps) {
  if (status === 'Open') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 whitespace-nowrap shrink-0 ${className}`}
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-teal-700 shrink-0" aria-hidden="true" />
        <span>Open</span>
      </span>
    );
  }

  if (status === 'Upcoming') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 whitespace-nowrap shrink-0 ${className}`}
      >
        <Clock className="h-3.5 w-3.5 text-amber-700 shrink-0" aria-hidden="true" />
        <span>Upcoming</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0 ${className}`}
    >
      <XCircle className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
      <span>Closed</span>
    </span>
  );
}
