import { Info, ShieldAlert } from 'lucide-react';

interface DisclaimerBannerProps {
  title?: string;
  message: string;
  tone?: 'neutral' | 'caution';
  className?: string;
}

export function DisclaimerBanner({
  title,
  message,
  tone = 'neutral',
  className = '',
}: DisclaimerBannerProps) {
  const isCaution = tone === 'caution';

  return (
    <div
      role="note"
      className={`rounded-lg border px-4 py-3.5 text-sm leading-relaxed flex items-start gap-3 ${
        isCaution
          ? 'bg-amber-50/70 border-amber-200/90 text-amber-950'
          : 'bg-slate-50 border-slate-200 text-slate-700'
      } ${className}`}
    >
      {isCaution ? (
        <ShieldAlert
          className="h-4 w-4 text-amber-700 shrink-0 mt-0.5"
          aria-hidden="true"
        />
      ) : (
        <Info className="h-4 w-4 text-navy-800 shrink-0 mt-0.5" aria-hidden="true" />
      )}
      <div className="min-w-0">
        {title && (
          <p className="font-semibold text-slate-900 mb-0.5 text-sm">{title}</p>
        )}
        <p className="text-sm text-slate-700">{message}</p>
      </div>
    </div>
  );
}
